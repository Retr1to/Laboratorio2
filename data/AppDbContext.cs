using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }
    public DbSet<Producto> Productos { get; set; }
    public DbSet<TipoDeProducto> TiposDeProducto { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Configuración de TipoDeProducto
        modelBuilder.Entity<TipoDeProducto>().ToTable("tipo_de_producto");
        modelBuilder.Entity<TipoDeProducto>().Property(t => t.Id).HasColumnName("id").ValueGeneratedOnAdd();
        modelBuilder.Entity<TipoDeProducto>().Property(t => t.Tipo).HasColumnName("tipo").IsRequired();

        // Configuración de Producto
        modelBuilder.Entity<Producto>().ToTable("producto");
        modelBuilder.Entity<Producto>().Property(p => p.Id).HasColumnName("id").ValueGeneratedOnAdd();
        modelBuilder.Entity<Producto>().Property(p => p.TipoDeProductoId).HasColumnName("tipo_de_producto_id");
        modelBuilder.Entity<Producto>().Property(p => p.Descripcion).HasColumnName("descripcion").IsRequired();
        modelBuilder.Entity<Producto>().Property(p => p.Valor).HasColumnName("valor");
        modelBuilder.Entity<Producto>().Property(p => p.costo).HasColumnName("costo");

        // Relación entre Producto y TipoDeProducto
        modelBuilder.Entity<Producto>()
            .HasOne<TipoDeProducto>()
            .WithMany()
            .HasForeignKey(p => p.TipoDeProductoId);
    }
}
