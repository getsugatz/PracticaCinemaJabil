using Application.Interfaces;
using Domain.Entities;
using Domain.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class UpdateDirectorUseCase
	{
		private readonly IGenericRepository<Director> _repository;

		public UpdateDirectorUseCase(IGenericRepository<Director> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(Director director)
		{
			await _repository.UpdateAsync(director);
		}
	}
}
