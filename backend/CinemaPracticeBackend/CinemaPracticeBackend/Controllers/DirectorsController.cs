using Application.UseCases;
using Domain.Entities;
using Domain.Exceptions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CinemaPracticeBackend.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class DirectorsController : ControllerBase
	{
		private readonly CreateDirectorUseCase _createDirectorUseCase;
		private readonly UpdateDirectorUseCase _updateDirectorUseCase;
		private readonly GetDirectorsUseCase _getDirectorsUseCase;
		private readonly GetDirectorByIdUseCase _getDirectorByIdUseCase;
		private readonly DeleteDirectorUseCase _deleteDirectorUseCase;

		// Inyectamos todos los casos de uso necesarios
		public DirectorsController(
			CreateDirectorUseCase createDirectorUseCase,
			UpdateDirectorUseCase updateDirectorUseCase,
			GetDirectorsUseCase getDirectorsUseCase,
			GetDirectorByIdUseCase getDirectorByIdUseCase,
			DeleteDirectorUseCase deleteDirectorUseCase)
		{
			_createDirectorUseCase = createDirectorUseCase;
			_updateDirectorUseCase = updateDirectorUseCase;
			_getDirectorsUseCase = getDirectorsUseCase;
			_getDirectorByIdUseCase = getDirectorByIdUseCase;
			_deleteDirectorUseCase = deleteDirectorUseCase;
		}

		// GET: api/directors
		[HttpGet]
		public async Task<IActionResult> GetAll()
		{
			var directors = await _getDirectorsUseCase.ExecuteAsync();
			return Ok(directors); // Retorna 200 OK con la lista
		}

		// GET: api/directors/5
		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(int id)
		{
			try
			{
				var director = await _getDirectorByIdUseCase.ExecuteAsync(id);
				return Ok(director); // Retorna 200 OK con el objeto encontrado
			}
			catch (NotFoundException ex)
			{
				return NotFound(new { message = ex.Message }); // Retorna 404
			}
		}

		// POST: api/directors
		[HttpPost]
		public async Task<IActionResult> Create([FromBody] Director director)
		{
			if (!ModelState.IsValid) return BadRequest(ModelState);

			await _createDirectorUseCase.ExecuteAsync(director);
			// Convención REST: Apunta al método GetById que acabamos de crear arriba
			return CreatedAtAction(nameof(GetById), new { id = director.DirectorID }, director);
		}

		// PUT: api/directors/5
		[HttpPut("{id}")]
		public async Task<IActionResult> Update(int id, [FromBody] Director director)
		{
			if (id != director.DirectorID) return BadRequest("ID mismatch.");

			try
			{
				await _updateDirectorUseCase.ExecuteAsync(director);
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

		// DELETE: api/directors/5
		[HttpDelete("{id}")]
		public async Task<IActionResult> Delete(int id)
		{
			try
			{
				await _deleteDirectorUseCase.ExecuteAsync(id);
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
