using Application.Interfaces;
using Domain.Exceptions;
using Domain.Interfaces;
using Infraestucture.Context;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace Infraestucture.Repositories
{
	public class GenericRepository<T> : IGenericRepository<T> where T : class
	{
		private readonly CinemaContext _context;
		private readonly DbSet<T> _dbSet;

		public GenericRepository(CinemaContext context)
		{
			_context = context;
			_dbSet = context.Set<T>();
		}

		public async Task<T?> GetByIdAsync(int id) =>
			await _dbSet.FindAsync(id);

		public async Task<IEnumerable<T>> GetAllAsync() =>
			await _dbSet.ToListAsync();

		public async Task AddAsync(T entity)
		{
			await _dbSet.AddAsync(entity);
			await _context.SaveChangesAsync();
		}

		public async Task UpdateAsync(T entity)
		{
			_dbSet.Update(entity);
			try
			{
				await _context.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				throw new ConcurrencyException("The record was modified by another user. Please refresh and try again.");
			}
		}

		public async Task DeleteAsync(int id)
		{
			var entity = await _dbSet.FindAsync(id);
			if (entity != null)
			{
				if (entity is ISoftDeletable softDeletableEntity)
				{

				softDeletableEntity.IsDeleted = true;
					_dbSet.Update(entity);
				}
				else
				{
					_dbSet.Remove(entity);
				}
				await _context.SaveChangesAsync();
			}

		}
	}

}
