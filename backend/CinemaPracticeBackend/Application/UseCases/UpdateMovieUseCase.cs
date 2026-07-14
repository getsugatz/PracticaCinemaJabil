using Application.Interfaces;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class UpdateMovieUseCase
	{
		private readonly IGenericRepository<Movie> _repository;

		public UpdateMovieUseCase(IGenericRepository<Movie> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(Movie movie)
		{
			await _repository.UpdateAsync(movie);
		}
	}
}
