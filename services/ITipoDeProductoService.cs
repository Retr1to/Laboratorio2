using CoreWCF;

[ServiceContract]
public interface ITipoDeProductoService
{
    [OperationContract]
    List<TipoDeProducto> ObtenerTodosLosTipos();

    [OperationContract]
    TipoDeProducto ObtenerTipoPorId(int id);

    [OperationContract]
    void CrearTipo(TipoDeProducto tipo);

    [OperationContract]
    void ActualizarTipo(TipoDeProducto tipo);

    [OperationContract]
    void EliminarTipo(int id);
}
