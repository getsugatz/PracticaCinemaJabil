using Application.UseCases;
using Domain.Entities;
using Domain.Exceptions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CinemaPracticeBackend.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class MoviesController : ControllerBase
	{
		private readonly CreateMovieUseCase _createMovieUseCase;
		private readonly UpdateMovieUseCase _updateMovieUseCase;
		private readonly GetMoviesUseCase _getMoviesUseCase;
		private readonly GetMovieByIdUseCase _getMovieByIdUseCase;
		private readonly DeleteMovieUseCase _deleteMovieUseCase;

		// Inyectamos todos los casos de uso 
		public MoviesController(
			CreateMovieUseCase createMovieUseCase,
			UpdateMovieUseCase updateMovieUseCase,
			GetMoviesUseCase getMoviesUseCase,
			GetMovieByIdUseCase getMovieByIdUseCase,
			DeleteMovieUseCase deleteMovieUseCase)
		{
			_createMovieUseCase = createMovieUseCase;
			_updateMovieUseCase = updateMovieUseCase;
			_getMoviesUseCase = getMoviesUseCase;
			_getMovieByIdUseCase = getMovieByIdUseCase;
			_deleteMovieUseCase = deleteMovieUseCase;
		}

		// GET: api/Movies
		[HttpGet]
		public async Task<IActionResult> GetAll()
		{
			var Movies = await _getMoviesUseCase.ExecuteAsync();
			return Ok(Movies); // Retorna 200 OK con la lista
		}

		// GET: api/Movies/5
		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(int id)
		{
			try
			{
				var Movie = await _getMovieByIdUseCase.ExecuteAsync(id);
				return Ok(Movie); // Retorna 200 OK con el objeto encontrado
			}
			catch (NotFoundException ex)
			{
				return NotFound(new { message = ex.Message }); // Retorna 404
			}
		}

		// POST: api/Movies
		[HttpPost]
		public async Task<IActionResult> Create([FromBody] Movie Movie)
		{
			if (!ModelState.IsValid) return BadRequest(ModelState);

			await _createMovieUseCase.ExecuteAsync(Movie);
			// Convención REST: Apunta al método GetById que acabamos de crear arriba
			return CreatedAtAction(nameof(GetById), new { id = Movie.MovieID }, Movie);
		}

		// PUT: api/Movies/5
		[HttpPut("{id}")]
		public async Task<IActionResult> Update(int id, [FromBody] Movie Movie)
		{
			if (id != Movie.MovieID) return BadRequest("ID mismatch.");

			try
			{
				await _updateMovieUseCase.ExecuteAsync(Movie);
				return NoContent(); // 204 Success
			}
			catch (NotFoundException ex)
			{
				return NotFound(new { message = ex.Message });
			}
			catch (ConcurrencyException ex)
			{
				return Conflict(new { message = ex.Message }); // 409
			}
		}

		// DELETE: api/Movies/5
		[HttpDelete("{id}")]
		public async Task<IActionResult> Delete(int id)
		{
			try
			{
				await _deleteMovieUseCase.ExecuteAsync(id);
				return NoContent();
			}
			catch (NotFoundException ex)
			{
				return NotFound(new { message = ex.Message });
			}
			catch (Exception ex)
			{
				return StatusCode(500, new { message = "An error occurred.", details = ex.Message });
			}
		}
	}
}
