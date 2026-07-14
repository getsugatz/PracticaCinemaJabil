using Application.Interfaces;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class CreateDirectorUseCase
	{
		// inyectamos la interfaz del repositorio y la instanciamos en el constructor
		private readonly IGenericRepository<Director> _repository;

		public CreateDirectorUseCase(IGenericRepository<Director> repository)
		{
			_repository = repository;
		}

		public async Task ExecuteAsync(Director director)
		{
			await _repository.AddAsync(director);
		}
	}

}
