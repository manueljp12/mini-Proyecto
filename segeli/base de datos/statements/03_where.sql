/* cuando quiero buscar algo concreto*/
SELECT * FROM segeli.usuarios WHERE edad > 20;/* cumple el criterio de que me traiga los usuarios con la edad mayor a 20*/

SELECT * FROM segeli.usuarios WHERE edad < 20; /* cumple el criterio de que me traiga los usuarios con la edad menor a 20*/

SELECT nombre FROM segeli.usuarios WHERE edad > 20; /*solo me trae los nombre de los usuarios culla edad sea mayor a 20*/

SELECT DISTINCT nombre FROM segeli.usuarios where edad < 20; /*me trae el nombre de los usuario que sean distintos y que cumplan con la condicion de ser menores a 20*/
