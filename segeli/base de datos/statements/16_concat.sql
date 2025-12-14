-- concatenar o convinar dos o mas datos
SELECT CONCAT("Nombre: ", nombre,"Apellido: ", apellidos) FROM segeli.usuarios 

SELECT CONCAT(nombre, apellidos) FROM segeli.usuarios WHERE edad BETWEEN 20 AND 40

SELECT CONCAT("Nombre: ", nombre," Apellido: ", apellidos) AS "nombre completo" FROM segeli.usuarios WHERE edad BETWEEN 20 AND 40