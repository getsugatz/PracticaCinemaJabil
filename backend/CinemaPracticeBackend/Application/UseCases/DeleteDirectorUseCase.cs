using Application.Interfaces;
using Domain.Entities;
using Domain.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class DeleteDirectorUseCase
	{
		private readonly IGenericRepository<Director> _repository;

		public DeleteDirectorUseCase(IGenericRepository<Director> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(int id)
		{
			var director = await _repository.GetByIdAsync(id);

			if (director == null)
				throw new NotFoundException($"Movie with ID {id} not found.");

			await _repository.DeleteAsync(id);
		}
	}
}
