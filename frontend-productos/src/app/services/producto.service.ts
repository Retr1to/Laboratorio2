import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private soapUrl = 'http://localhost:5000/ProductoService.svc';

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
      'SOAPAction': `http://tempuri.org/IProductoService/${action}`
    });
  }

  obtenerTodosLosProductos(): Observable<Producto[]> {
    const body = '<ObtenerTodosLosProductos xmlns="http://tempuri.org/" />';
    const soapEnvelope = this.createSoapEnvelope('ObtenerTodosLosProductos', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ObtenerTodosLosProductos'),
      responseType: 'text'
    }).pipe(
      map(response => this.parseProductosResponse(response))
    );
  }

  obtenerProductoPorId(id: number): Observable<Producto> {
    const body = `<ObtenerProductoPorId xmlns="http://tempuri.org/">
      <id>${id}</id>
    </ObtenerProductoPorId>`;
    const soapEnvelope = this.createSoapEnvelope('ObtenerProductoPorId', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ObtenerProductoPorId'),
      responseType: 'text'
    }).pipe(
      map(response => this.parseProductoResponse(response))
    );
  }

  crearProducto(producto: Producto): Observable<void> {
    const body = `<CrearProducto xmlns="http://tempuri.org/">
      <producto>
        <Id>0</Id>
        <TipoDeProductoId>${producto.tipoDeProductoId}</TipoDeProductoId>
        <Descripcion>${this.escapeXml(producto.descripcion)}</Descripcion>
        <Valor>${producto.valor}</Valor>
        <costo>${producto.costo}</costo>
      </producto>
    </CrearProducto>`;
    const soapEnvelope = this.createSoapEnvelope('CrearProducto', body);

    console.log('SOAP Request:', soapEnvelope); // Debug

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('CrearProducto'),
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

  actualizarProducto(producto: Producto): Observable<void> {
    const body = `<ActualizarProducto xmlns="http://tempuri.org/">
      <producto>
        <Id>${producto.id}</Id>
        <TipoDeProductoId>${producto.tipoDeProductoId}</TipoDeProductoId>
        <Descripcion>${this.escapeXml(producto.descripcion)}</Descripcion>
        <Valor>${producto.valor}</Valor>
        <costo>${producto.costo}</costo>
      </producto>
    </ActualizarProducto>`;
    const soapEnvelope = this.createSoapEnvelope('ActualizarProducto', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('ActualizarProducto'),
      responseType: 'text'
    }).pipe(map(() => {}));
  }

  eliminarProducto(id: number): Observable<void> {
    const body = `<EliminarProducto xmlns="http://tempuri.org/">
      <id>${id}</id>
    </EliminarProducto>`;
    const soapEnvelope = this.createSoapEnvelope('EliminarProducto', body);

    return this.http.post(this.soapUrl, soapEnvelope, {
      headers: this.getSoapHeaders('EliminarProducto'),
      responseType: 'text'
    }).pipe(map(() => {}));
  }

  private parseProductosResponse(xml: string): Producto[] {
    if (typeof window === 'undefined') {
      // SSR environment - return empty array
      return [];
    }
    
    console.log('XML Response:', xml); // Debug
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, 'text/xml');
    const productos: Producto[] = [];
    
    // Buscar con namespace y sin namespace
    let productoNodes = xmlDoc.getElementsByTagNameNS('*', 'Producto');
    if (productoNodes.length === 0) {
      productoNodes = xmlDoc.getElementsByTagName('Producto');
    }
    
    console.log('Nodos encontrados:', productoNodes.length); // Debug
    
    for (let i = 0; i < productoNodes.length; i++) {
      const node = productoNodes[i];
      const id = this.getElementValue(node, 'Id') || this.getElementValue(node, 'id');
      const tipoId = this.getElementValue(node, 'TipoDeProductoId') || this.getElementValue(node, 'tipo_de_producto_id');
      const desc = this.getElementValue(node, 'Descripcion') || this.getElementValue(node, 'descripcion');
      const val = this.getElementValue(node, 'Valor') || this.getElementValue(node, 'valor');
      const cost = this.getElementValue(node, 'costo') || this.getElementValue(node, 'Costo');
      
      productos.push({
        id: parseInt(id || '0'),
        tipoDeProductoId: parseInt(tipoId || '0'),
        descripcion: desc || '',
        valor: parseFloat(val || '0'),
        costo: parseFloat(cost || '0')
      });
    }
    return productos;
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

  private parseProductoResponse(xml: string): Producto {
    const productos = this.parseProductosResponse(xml);
    return productos[0] || {} as Producto;
  }
}
