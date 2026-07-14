using Application.Interfaces;
using Domain.Entities;
using Domain.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class GetDirectorByIdUseCase
	{
		private readonly IGenericRepository<Director> _repository;

		public GetDirectorByIdUseCase(IGenericRepository<Director> repository)
		{
			_repository = repository;
		}

		public async Task<Director> ExecuteAsync(int id)
		{
			var director = await _repository.GetByIdAsync(id);
			if (director == null)
			{
				throw new NotFoundException($"Director with ID {id} not found.");
			}
			return director;
		}
	}
}
