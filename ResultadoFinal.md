# Sistema de Gestion de Productos - Laboratorio 2

## Arquitectura SOA con .NET Core y Angular

Este proyecto implementa un sistema completo de gestion de productos utilizando arquitectura orientada a servicios (SOA) con servicios SOAP/WCF.

### Pantalla de Gestion de Tipos de Producto

![Interfaz de gestion de tipos de producto - Permite crear, editar, listar y eliminar tipos de producto a traves de servicios SOAP](image.png)

La interfaz permite:

- Crear nuevos tipos de producto
- Listar todos los tipos disponibles
- Editar tipos existentes
- Eliminar tipos de producto
- Comunicacion en tiempo real con servicios SOAP/WCF

### Pantalla de Gestion de Productos

![Interfaz de gestion de productos - CRUD completo de productos con relacion a tipos de producto mediante servicios SOAP](image-1.png)

Funcionalidades principales:

- CRUD completo de productos
- Asignacion de tipo de producto mediante relacion foranea
- Gestion de descripcion, valor y costo
- Auto-incremento de IDs generados por PostgreSQL
- Validacion de datos en tiempo real

## Tecnologias Utilizadas

### Backend

- **.NET 10.0** - Framework principal
- **CoreWCF** - Implementacion de servicios SOAP/WCF
- **Entity Framework Core** - ORM para PostgreSQL
- **Npgsql** - Provider de PostgreSQL para .NET

### Frontend

- **Angular 21.0.8** - Framework de frontend
- **TypeScript** - Lenguaje tipado
- **Standalone Components** - Arquitectura moderna de Angular
- **HttpClient** - Cliente SOAP personalizado

### Base de Datos

- **PostgreSQL** - Base de datos relacional
- Database: laboratorio2
- Tablas: producto, tipo_de_producto
- Auto-increment IDs con sequences

## Caracteristicas Tecnicas

- Servicios SOAP con BasicHttpBinding
- Endpoints: /ProductoService.svc y /TipoDeProductoService.svc
- Metadata habilitado para WSDL
- DataContract y DataMember para serializacion XML
- CORS configurado para desarrollo
- Namespace: http://tempuri.org/
- Auto-generacion de IDs por base de datos
