--agregarle un alias a la tabla nombre en este caso
SELECT nombre AS"name", fecha_inicio FROM segeli.usuarios WHERE edad BETWEEN 20 AND 40 
--agregarle un alias a la tabla fecha_inicio en este caso
SELECT nombre , fecha_inicio AS"fecha inicio de clases" FROM segeli.usuarios WHERE edad BETWEEN 20 AND 40