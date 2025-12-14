SELECT *,
CASE
	WHEN edad > 17 THEN 'es mayor de edad'
    ELSE 'Es menos de esdad'
END AS 'edad test'
FROM segeli.usuarios;

SELECT *,
CASE
	WHEN edad > 17 THEN true       --buleano 1
    ELSE false                     --buleano 0
END AS 'es mayor de edad'
FROM segeli.usuarios; 


SELECT *,
CASE
	WHEN edad > 18 THEN 'es mayor de edad'
    WHEN edad = 18 then 'acaba de cumplir la mayoria de edad'
    ELSE 'Es menos de esdad'
END AS 'edad test'
FROM segeli.usuarios;