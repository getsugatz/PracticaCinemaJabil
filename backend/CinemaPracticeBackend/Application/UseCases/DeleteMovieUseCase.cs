using Application.Interfaces;
using Domain.Entities;
using Domain.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class DeleteMovieUseCase
	{
		private readonly IGenericRepository<Movie> _repository;
		public DeleteMovieUseCase(IGenericRepository<Movie> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(int id)
		{
			var movie = await _repository.GetByIdAsync(id);

			if (movie == null)
				throw new NotFoundException($"Movie with ID {id} not found.");
			
			await _repository.DeleteAsync(id);
		}
	}
}
