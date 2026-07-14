USE CinemaPractice;
GO

-- Insertar datos en la tabla Directors
INSERT INTO Directors (Name, LastName, Nationality, Birthdate)
VALUES 
('Guillermo', 'del Toro', 'Mexico', '1964-10-09'),
('Christopher', 'Nolan', 'United Kingdom', '1970-07-30'),
('Greta', 'Gerwig', 'United States', '1983-08-04');
GO

-- Insertar datos en la tabla Movies
INSERT INTO Movies (Name, Genre, ReleaseDate, RunningTime, DirectorID)
VALUES 
('El Laberinto del Fauno', 'Fantasy', '2006-10-20', 118, 1),
('Inception', 'Sci-Fi', '2010-07-16', 148, 2),
('Oppenheimer', 'Biography/Drama', '2023-07-21', 180, 2),
('Barbie', 'Comedy/Fantasy', '2023-07-21', 114, 3),
('The Shape of Water', 'Fantasy/Drama', '2017-12-01', 123, 1);
GO