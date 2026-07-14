using Application.Interfaces;
using Application.UseCases;
using Infraestucture.Context;
using Infraestucture.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// 1. EXTRAER la cadena de conexión desde el appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// 2. PASARLA a Entity Framework apuntando a SQL Server
builder.Services.AddDbContext<CinemaContext>(options =>
	options.UseSqlServer(connectionString));

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();


// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//Inyeccion del repositorio generico
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));

// Inyeccion de los casos de uso
builder.Services.AddScoped<CreateDirectorUseCase>();
builder.Services.AddScoped<UpdateDirectorUseCase>();
builder.Services.AddScoped<GetDirectorsUseCase>();
builder.Services.AddScoped<GetDirectorByIdUseCase>();
builder.Services.AddScoped<DeleteDirectorUseCase>();
builder.Services.AddScoped<CreateMovieUseCase>();
builder.Services.AddScoped<UpdateMovieUseCase>();
builder.Services.AddScoped<GetMoviesUseCase>();
builder.Services.AddScoped<GetMovieByIdUseCase>();
builder.Services.AddScoped<DeleteMovieUseCase>();

builder.Services.AddSwaggerGen(options =>
{
	options.SwaggerDoc("v1", new OpenApiInfo
	{
		Title = "Cinema API",
		Version = "v1",
		Description = "API para la gestion de Directores y Peliculas"
	});
});

builder.Services.AddCors(options =>
{
	options.AddPolicy("AllowAll", policy =>
	{
		policy.AllowAnyOrigin()
			  .AllowAnyMethod()
			  .AllowAnyHeader();
	});
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
	app.MapOpenApi();
}

if (app.Environment.IsDevelopment())
{
	app.UseSwagger();
	app.UseSwaggerUI(options =>
	{
		options.SwaggerEndpoint("/swagger/v1/swagger.json", "Cinema API");
		options.RoutePrefix = string.Empty;
	});
}

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();
