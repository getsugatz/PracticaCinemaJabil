using Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace Domain.Entities
{
	public class Director : ISoftDeletable
	{
		[Key]
		[DatabaseGenerated(DatabaseGeneratedOption.Identity)]
		public int DirectorID { get; set; }
		public string Name { get; set; } = string.Empty;
		public string LastName { get; set; } = string.Empty;
		public string Nationality { get; set; } = string.Empty;
		public DateTime Birthdate { get; set; }
		public byte[]? RowVer { get; set; } = Array.Empty<byte>(); // Propieddad para la concurrencia
		public ICollection<Movie> Movies { get; set; } = new List<Movie>();
		public bool IsDeleted { get; set; } = false;
	}
}
