using Finance.Api;
using Finance.Application;
using Finance.Infrastructure;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Application services (use cases)
builder.Services.AddApplication();

// Custom dependency for injecting DbContext
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddControllers();

builder
    .Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = builder.Configuration["Jwt:Authority"];
        options.Audience = builder.Configuration["Jwt:Audience"];
        options.RequireHttpsMetadata = builder.Configuration.GetValue<bool>("Jwt:RequireHttpsMetadata");
        var metadata = builder.Configuration["Jwt:MetadataAddress"];
        if (!string.IsNullOrWhiteSpace(metadata)) options.MetadataAddress = metadata;
        options.MapInboundClaims = false;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true
        };
    });

// Maps application exceptions (not found, validation) to ProblemDetails responses
builder.Services.AddExceptionHandler<ApplicationExceptionHandler>();

// Allows for the use of UseExceptionHandler for unhandled exceptions
builder.Services.AddProblemDetails();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer<BearerSecuritySchemeTransformer>();
    options.AddOperationTransformer<BearerSecuritySchemeTransformer>();
});

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy
            .WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .WithExposedHeaders("Location")
    );
});

foreach (var service in builder.Services)
{
    if (service.ServiceType.FullName?.StartsWith("Finance.") == true)
    {
        Console.WriteLine(
            $"Service: {service.ServiceType.Name}, "
                + $"Implementation: {service.ImplementationType?.Name ?? "Factory"}, "
                + $"Lifetime: {service.Lifetime}"
        );
    }
}
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}
app.UseExceptionHandler();
if (!builder.Configuration.GetValue<bool>("BehindTunnel")) app.UseHttpsRedirection();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();

#pragma warning disable CS1591
public partial class Program { }
#pragma warning restore CS1591
