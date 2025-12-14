--filtra la tabla de email y me debuelve solo las filas que son nulas
SELECT * FROM segeli.usuarios WHERE email IS NULL ;

--filtra la tabla de email y me debuelve solo las filas que no son nulas
SELECT * FROM segeli.usuarios WHERE email IS NOT NULL;

SELECT * FROM segeli.usuarios WHERE email IS NOT NULL AND edad > 20;

--cuando una fila ejn email sea nula me devuelve no registra
SELECT *, IFNULL(email, "no registra") AS 'EMAIL' FROM segeli.usuarios