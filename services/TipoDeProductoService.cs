using CoreWCF;

public class TipoDeProductoService : ITipoDeProductoService
{
    private readonly AppDbContext _context;

    public TipoDeProductoService(AppDbContext context)
    {
        _context = context;
    }

    public List<TipoDeProducto> ObtenerTodosLosTipos()
    {
        return _context.TiposDeProducto.ToList();
    }

    public TipoDeProducto ObtenerTipoPorId(int id)
    {
        return _context.TiposDeProducto.FirstOrDefault(t => t.Id == id);
    }

    public void CrearTipo(TipoDeProducto tipo)
    {
        Console.WriteLine($"CrearTipo - Recibido: Id={tipo?.Id}, Tipo={tipo?.Tipo}");

        if (tipo == null)
        {
            Console.WriteLine("ERROR: tipo es null");
            throw new ArgumentNullException(nameof(tipo));
        }

        if (string.IsNullOrEmpty(tipo.Tipo))
        {
            Console.WriteLine($"ERROR: tipo.Tipo es null o vacio");
            throw new ArgumentException("El campo Tipo es requerido", nameof(tipo));
        }

        // Asegurar que el ID sea 0 para que la base de datos lo genere automáticamente
        tipo.Id = 0;
        _context.TiposDeProducto.Add(tipo);
        _context.SaveChanges();
        Console.WriteLine($"Tipo creado exitosamente con Id={tipo.Id}");
    }

    public void ActualizarTipo(TipoDeProducto tipo)
    {
        var tipoExistente = _context.TiposDeProducto.FirstOrDefault(t => t.Id == tipo.Id);
        if (tipoExistente != null)
        {
            tipoExistente.Tipo = tipo.Tipo;
            _context.SaveChanges();
        }
    }

    public void EliminarTipo(int id)
    {
        var tipo = _context.TiposDeProducto.FirstOrDefault(t => t.Id == id);
        if (tipo != null)
        {
            _context.TiposDeProducto.Remove(tipo);
            _context.SaveChanges();
        }
    }
}
