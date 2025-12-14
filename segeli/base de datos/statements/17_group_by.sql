--AGRUPA LA MAXIMA EDAD
SELECT MAX(edad) FROM segeli.usuarios GROUP BY edad;

SELECT COUNT(edad), edad FROM segeli.usuarios GROUP BY edad  ORDER BY edad ASC;

SELECT COUNT(edad), edad FROM segeli.usuarios WHERE edad > 20 GROUP BY edad  ORDER BY edad ASC;