using System;
using System.Collections.Generic;
using System.Reflection.Emit;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Domain.Entities;

namespace Infraestucture.Context
{
	public class CinemaContext : DbContext
	{
		public CinemaContext(DbContextOptions<CinemaContext> options) : base(options)
		{
		}

		public DbSet<Director> Directors { get; set; } = null!;
		public DbSet<Movie> Movies { get; set; } = null!;

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			base.OnModelCreating(modelBuilder);

			// Configuracion de la entidad Director
			modelBuilder.Entity<Director>(entity =>
			{
				entity.HasKey(d => d.DirectorID);

				// Configuracion de concurrencia
				entity.Property(d => d.RowVer)
					.IsRowVersion();

				entity.HasQueryFilter(m => !m.IsDeleted);
			});

			// Configuracion de la entidad Movie
			modelBuilder.Entity<Movie>(entity =>
			{
				entity.HasKey(m => m.MovieID); 

				entity.Property(m => m.RowVer)
					.IsRowVersion();

				// Configuracion de la relacion 1 a muchos
				entity.HasOne(m => m.Director)          
					.WithMany(d => d.Movies)            
					.HasForeignKey(m => m.DirectorID)   
					.OnDelete(DeleteBehavior.Cascade);
				
				entity.HasQueryFilter(m => !m.IsDeleted);
			});

		}
	}
}
