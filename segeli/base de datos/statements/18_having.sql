--limitante
/*cuenta cuantas edades has en la tabla si hay mas de 3 datos registrados ya que 
HAVING limita la busqueda*/
SELECT COUNT(edad) AS'conteo de edades' FROM segeli.usuarios HAVING COUNT(edad) > 3

SELECT COUNT(edad) FROM segeli.usuarios HAVING COUNT(edad) > 3  