using Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace Domain.Entities
{
	public class Movie : ISoftDeletable
	{
		[Key]
		[DatabaseGenerated(DatabaseGeneratedOption.Identity)]
		public int MovieID { get; set; }
		public string Name { get; set; } = string.Empty;
		public string Genre { get; set; } = string.Empty;
		public DateTime ReleaseDate { get; set; }
		public int RunningTime { get; set; }
		public int DirectorID { get; set; }
		public byte[]? RowVer { get; set; } = Array.Empty<byte>(); // Propieddad para la concurrencia
		public Director? Director { get; set; }
		public bool IsDeleted { get; set; } = false;
	}
}
