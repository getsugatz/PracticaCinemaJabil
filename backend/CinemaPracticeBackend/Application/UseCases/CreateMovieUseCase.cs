using Application.Interfaces;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class CreateMovieUseCase
	{
		// inyectamos la interfaz del repositorio y la instanciamos en el constructor
		private readonly IGenericRepository<Movie> _repository;

		public CreateMovieUseCase(IGenericRepository<Movie> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(Movie movie)
		{
			await _repository.AddAsync(movie);
		}
	}
}
