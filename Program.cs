using CoreWCF;
using CoreWCF.Configuration;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Entity Framework + PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        "Host=localhost;Port=5432;Database=laboratorio2;Username=postgres;Password=admin"
    ));

// Registrar servicios
builder.Services.AddScoped<IProductoService, ProductoService>();
builder.Services.AddScoped<ITipoDeProductoService, TipoDeProductoService>();
builder.Services.AddTransient<ProductoService>();
builder.Services.AddTransient<TipoDeProductoService>();

// CoreWCF
builder.Services.AddServiceModelServices();
builder.Services.AddServiceModelMetadata();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        p => p.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors("AllowAngular");

app.UseServiceModel(serviceBuilder =>
{
    serviceBuilder.AddService<ProductoService>(options =>
    {
        options.DebugBehavior.IncludeExceptionDetailInFaults = true;
    });
    serviceBuilder.AddServiceEndpoint<ProductoService, IProductoService>(
        new BasicHttpBinding(), "/ProductoService.svc");

    serviceBuilder.AddService<TipoDeProductoService>(options =>
    {
        options.DebugBehavior.IncludeExceptionDetailInFaults = true;
    });
    serviceBuilder.AddServiceEndpoint<TipoDeProductoService, ITipoDeProductoService>(
        new BasicHttpBinding(), "/TipoDeProductoService.svc");

    // Habilitar metadata
    var serviceMetadataBehavior = app.Services.GetRequiredService<CoreWCF.Description.ServiceMetadataBehavior>();
    serviceMetadataBehavior.HttpGetEnabled = true;
});

app.Run();
