using Application.Interfaces;
using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.UseCases
{
	public class GetDirectorsUseCase
	{
		private readonly IGenericRepository<Director> _repository;

		public GetDirectorsUseCase(IGenericRepository<Director> repository)
		{
			_repository = repository;
		}

		public async Task<IEnumerable<Director>> ExecuteAsync()
		{
			return await _repository.GetAllAsync();
		}
	}
}
