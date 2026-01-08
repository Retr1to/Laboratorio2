using CoreWCF;


[ServiceContract]
public interface IProductoService
{
    [OperationContract]
    List<Producto> ObtenerTodosLosProductos();

    [OperationContract]
    Producto ObtenerProductoPorId(int id);

    [OperationContract]
    void CrearProducto(Producto producto);

    [OperationContract]
    void ActualizarProducto(Producto producto);

    [OperationContract]
    void EliminarProducto(int id);

    [OperationContract]
    List<Producto> ObtenerProductosPorTipo(int tipoDeProductoId);
}
