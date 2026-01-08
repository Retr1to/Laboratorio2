using CoreWCF;

public class ProductoService : IProductoService
{
    private readonly AppDbContext _context;

    public ProductoService(AppDbContext context)
    {
        _context = context;
    }

    public List<Producto> ObtenerTodosLosProductos()
    {
        return _context.Productos.ToList();
    }

    public Producto ObtenerProductoPorId(int id)
    {
        return _context.Productos.FirstOrDefault(p => p.Id == id);
    }

    public void CrearProducto(Producto producto)
    {
        // Asegurar que el ID sea 0 para que la base de datos lo genere automáticamente
        producto.Id = 0;
        _context.Productos.Add(producto);
        _context.SaveChanges();
    }

    public void ActualizarProducto(Producto producto)
    {
        var productoExistente = _context.Productos.FirstOrDefault(p => p.Id == producto.Id);
        if (productoExistente != null)
        {
            productoExistente.TipoDeProductoId = producto.TipoDeProductoId;
            productoExistente.Descripcion = producto.Descripcion;
            productoExistente.Valor = producto.Valor;
            productoExistente.costo = producto.costo;
            _context.SaveChanges();
        }
    }

    public void EliminarProducto(int id)
    {
        var producto = _context.Productos.FirstOrDefault(p => p.Id == id);
        if (producto != null)
        {
            _context.Productos.Remove(producto);
            _context.SaveChanges();
        }
    }

    public List<Producto> ObtenerProductosPorTipo(int tipoDeProductoId)
    {
        return _context.Productos.Where(p => p.TipoDeProductoId == tipoDeProductoId).ToList();
    }
}
