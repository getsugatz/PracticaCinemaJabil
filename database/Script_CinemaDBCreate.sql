CREATE DATABASE CinemaPractice;
GO

USE CinemaPractice;
GO

--Crear la tabla de Directors
CREATE TABLE Directors (
    DirectorID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    Nationality NVARCHAR(100) NOT NULL,
    Birthdate DATE NOT NULL,
	IsDeleted BIT NOT NULL DEFAULT 0,
    RowVer ROWVERSION -- Campo para manejar concurrencia
);
GO

--Crear la tabla de Movies
CREATE TABLE Movies (
    MovieID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(200) NOT NULL,
    Genre NVARCHAR(100) NOT NULL,
    ReleaseDate DATE NOT NULL,
    RunningTime INT NOT NULL,
    DirectorID INT NOT NULL,
	IsDeleted BIT NOT NULL DEFAULT 0,
    RowVer ROWVERSION, -- Campo para manejar concurrencia
    
    -- Restricción para asegurar que el director exista en la tabla Directors
    CONSTRAINT FK_Movies_Directors FOREIGN KEY (DirectorID) 
    REFERENCES Directors(DirectorID)
);
GO

-- Indice para los joins entre director y movies
CREATE NONCLUSTERED INDEX IX_Movies_DirectorID 
ON Movies (DirectorID);
GO

--Indice para buscar por nombre de director
CREATE NONCLUSTERED INDEX IX_Directors_Name_LastName 
ON Directors (LastName, Name);
GO

-- Indice para filtrar por genero o fechas en las peliculas
CREATE NONCLUSTERED INDEX IX_Movies_Genre_ReleaseDate 
ON Movies (Genre, ReleaseDate);
GO