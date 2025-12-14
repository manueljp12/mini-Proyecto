SELECT * FROM segeli.usuarios LIMIT 2; /* limita los posibles resultados*/

SELECT * FROM segeli.usuarios WHERE NOT email = "manuelelmompri@gmail.com" or edad = 14 LIMIT 2;