using Application.Interfaces;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class GetMoviesUseCase
	{
		private readonly IGenericRepository<Movie> _repository;

		public GetMoviesUseCase(IGenericRepository<Movie> repository)
		{
			_repository = repository;
		}

		public async Task<IEnumerable<Movie>> ExecuteAsync()
		{
			return await _repository.GetAllAsync();
		}
	}
}
