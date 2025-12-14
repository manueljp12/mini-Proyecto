-- me trae las filas que no tienes un dato em especifico/*trae los usuarios que no tenegan el valor o dato ingresado*/
SELECT * FROM segeli.usuarios WHERE NOT email = "manuelelmompri@gmail.com"; 

/*nos trae datos que no sea el ingresado luego del not pero que cumpla con la condicion del and*/
SELECT * FROM segeli.usuarios WHERE NOT email = "manuelelmompri@gmail.com" and edad = 14; 

/*trae usuarios que cumplando la condicion del not o que cumplan la condicion del or */
SELECT * FROM segeli.usuarios WHERE NOT email = "manuelelmompri@gmail.com" or edad = 14; 
