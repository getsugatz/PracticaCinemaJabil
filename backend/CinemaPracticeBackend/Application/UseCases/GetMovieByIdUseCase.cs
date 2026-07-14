using Application.Interfaces;
using Domain.Entities;
using Domain.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class GetMovieByIdUseCase
	{
		private readonly IGenericRepository<Movie> _repository;

		public GetMovieByIdUseCase(IGenericRepository<Movie> repository)
		{
			_repository = repository;
		}

		public async Task<Movie> ExecuteAsync(int id)
		{
			var movie = await _repository.GetByIdAsync(id);
			if (movie == null)
			{
				throw new NotFoundException($"Movie with ID {id} not found.");
			}
			return movie;
		}
	}
}
