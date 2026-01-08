import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TipoDeProducto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class TipoProductoService {
  private soapUrl = 'http://localhost:5000/TipoDeProductoService.svc';

  constructor(private http: HttpClient) {}

  private createSoapEnvelope(action: string, body: string): string {
    return `<?xml version="1.0" encoding="utf-8"?>
      <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          ${body}
        </soap:Body>
      </soap:Envelope>`;
  }

  private getSoapHeaders(action: string): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': `http://tempuri.org/ITipoDeProductoService/${action}`
    });
  }

  obtenerTodosLosTipos(): Observable<TipoDeProducto[]> {
    const body = '<ObtenerTodosLosTipos xmlns="http://tempuri.org/" />';
    const soapEnvelope = this.createSoapEnvelope('ObtenerTodosLosTipos', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ObtenerTodosLosTipos'),
      responseType: 'text'
    }).pipe(
      map(response => this.parseTiposResponse(response))
    );
  }

  obtenerTipoPorId(id: number): Observable<TipoDeProducto> {
    const body = `<ObtenerTipoPorId xmlns="http://tempuri.org/">
      <id>${id}</id>
    </ObtenerTipoPorId>`;
    const soapEnvelope = this.createSoapEnvelope('ObtenerTipoPorId', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ObtenerTipoPorId'),
      responseType: 'text'
    }).pipe(
      map(response => this.parseTipoResponse(response))
    );
  }

  crearTipo(tipo: TipoDeProducto): Observable<void> {
    console.log('Valor de tipo.tipo:', tipo.tipo); // Debug
    const body = `<CrearTipo xmlns="http://tempuri.org/">
      <tipo>
        <Id>0</Id>
        <Tipo>${this.escapeXml(tipo.tipo)}</Tipo>
      </tipo>
    </CrearTipo>`;
    const soapEnvelope = this.createSoapEnvelope('CrearTipo', body);

    console.log('SOAP Request:', soapEnvelope); // Debug

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('CrearTipo'),
      responseType: 'text'
    }).pipe(map(() => {}));
  }

  private escapeXml(text: string): string {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  actualizarTipo(tipo: TipoDeProducto): Observable<void> {
    const body = `<ActualizarTipo xmlns="http://tempuri.org/">
      <tipo>
        <Id>${tipo.id}</Id>
        <Tipo>${this.escapeXml(tipo.tipo)}</Tipo>
      </tipo>
    </ActualizarTipo>`;
    const soapEnvelope = this.createSoapEnvelope('ActualizarTipo', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ActualizarTipo'),
      responseType: 'text'
    }).pipe(map(() => {}));
  }

  eliminarTipo(id: number): Observable<void> {
    const body = `<EliminarTipo xmlns="http://tempuri.org/">
      <id>${id}</id>
    </EliminarTipo>`;
    const soapEnvelope = this.createSoapEnvelope('EliminarTipo', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('EliminarTipo'),
      responseType: 'text'
    }).pipe(map(() => {}));
  }

  private parseTiposResponse(xml: string): TipoDeProducto[] {
    if (typeof window === 'undefined') {
      // SSR environment - return empty array
      return [];
    }
    
    console.log('XML Response:', xml); // Debug
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, 'text/xml');
    const tipos: TipoDeProducto[] = [];
    
    // Buscar con namespace y sin namespace
    let tipoNodes = xmlDoc.getElementsByTagNameNS('*', 'TipoDeProducto');
    if (tipoNodes.length === 0) {
      tipoNodes = xmlDoc.getElementsByTagName('TipoDeProducto');
    }
    
    console.log('Nodos encontrados:', tipoNodes.length); // Debug
    
    for (let i = 0; i < tipoNodes.length; i++) {
      const node = tipoNodes[i];
      const id = this.getElementValue(node, 'Id') || this.getElementValue(node, 'id');
      const tipo = this.getElementValue(node, 'Tipo') || this.getElementValue(node, 'tipo');
      
      tipos.push({
        id: parseInt(id || '0'),
        tipo: tipo || ''
      });
    }
    return tipos;
  }
  
  private getElementValue(parent: Element, tagName: string): string | null {
    // Intentar con namespace
    let elements = parent.getElementsByTagNameNS('*', tagName);
    if (elements.length === 0) {
      // Intentar sin namespace
      elements = parent.getElementsByTagName(tagName);
    }
    return elements[0]?.textContent || null;
  }

  private parseTipoResponse(xml: string): TipoDeProducto {
    const tipos = this.parseTiposResponse(xml);
    return tipos[0] || {} as TipoDeProducto;
  }
}
