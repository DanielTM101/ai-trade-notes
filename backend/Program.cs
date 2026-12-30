using Asp.Versioning;
using backend.Data;
using backend.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddApiVersioning(options => options.ReportApiVersions = true)
    .AddMvc();

var connectionString = builder.Configuration.GetConnectionString("TradeNotes")
    ?? "Data Source=trade-notes.db";

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));

// Mock by default; "UseOpenAi" = true switches to the real model
var useOpenAi = builder.Configuration.GetValue<bool>("UseOpenAi");
var openAiKey = builder.Configuration["OpenAI:ApiKey"];

if (useOpenAi && !string.IsNullOrWhiteSpace(openAiKey))
    builder.Services.AddScoped<ISummarizerService, OpenAiSummarizerService>();
else
    builder.Services.AddScoped<ISummarizerService, SmartMockSummarizerService>();

builder.Services.AddCors(options =>
    options.AddPolicy("AllowReactApp", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()));

// Auth0 issues the tokens; the API checks signature, issuer, audience and expiry
var authority = builder.Configuration["OAuth:Authority"]
    ?? $"https://{builder.Configuration["Auth0:Domain"]}/";
var audience = builder.Configuration["OAuth:Audience"]
    ?? builder.Configuration["Auth0:Audience"];

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = authority;
        options.Audience = audience;
    });
builder.Services.AddAuthorization();

var app = builder.Build();

if (app.Environment.IsDevelopment())
    app.MapOpenApi();

app.UseCors("AllowReactApp");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();