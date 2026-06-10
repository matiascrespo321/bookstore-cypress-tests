# API

## TC-01 | Obtener catálogo de libros
Objetivo: Verificar la disponibilidad del catálogo. Constituye la línea base para el funcionamiento del e-commerce al devolver la matriz de productos.
Precondiciones

1. Base de datos con al menos un libro registrado.
2. Endpoint `/api/Book` operativo.
Pasos de ejecución
3. Enviar petición GET al endpoint `/api/Book`.
4. Leer el código de estado HTTP de la respuesta.
5. Analizar el cuerpo de la respuesta.
Resultado esperado
El código de estado es 200 OK. El cuerpo de la respuesta es un arreglo de objetos no vacío.
Resultado obtenido
El endpoint retornó código 200 y una matriz con los libros del catálogo.
Estado: PASA

## TC-02 | Obtener libro individual por ID válido
Objetivo: Validar que el sistema recupera la información específica de un producto existente para permitir la navegación de detalle.
Precondiciones

1. Base de datos con al menos un libro registrado.
2. Conocer el ID válido de un libro.
Pasos de ejecución
3. Enviar petición GET al endpoint `/api/Book/{id}` reemplazando `{id}` por el valor numérico válido.
4. Leer el código de estado HTTP.
5. Verificar el esquema de datos devuelto.
Resultado esperado
El código de estado HTTP es 200. El cuerpo de la respuesta contiene título, autor y precio del libro solicitado.
Resultado obtenido
La petición devolvió el código 200 y el esquema del objeto coincidió con los datos del libro.
Estado: PASA

## TC-03 | Obtener libro con ID inexistente
Objetivo: Comprobar el manejo de errores ante la solicitud de recursos que no figuran en el sistema para evitar exposiciones del servidor.
Precondiciones

1. Endpoint `/api/Book/{id}` operativo.
Pasos de ejecución
2. Enviar petición GET al endpoint `/api/Book/99999`.
3. Leer el código de estado HTTP de la respuesta.
Resultado esperado
El código de estado HTTP es 404 Not Found.
Resultado obtenido
El sistema rechazó la solicitud con código 404 y no devolvió datos residuales.
Estado: PASA

## TC-04 | Autenticación con credenciales válidas
Objetivo: Verificar que la validación de seguridad emite un token JWT para autorizar operaciones protegidas subsiguientes.
Precondiciones

1. Usuario registrado en la base de datos.
Pasos de ejecución
2. Estructurar carga útil (payload) con usuario y contraseña correctos.
3. Enviar petición POST al endpoint `/api/Login`.
4. Analizar la respuesta.
Resultado esperado
El código de estado HTTP es 200. Se incluye un token JWT válido en el cuerpo de la respuesta.
Resultado obtenido
La API generó código 200 y emitió el token de autorización.
Estado: PASA

## TC-05 | Autenticación con credenciales inválidas
Objetivo: Validar la restricción del perímetro de seguridad impidiendo el acceso con contraseñas erróneas.
Precondiciones

1. Usuario registrado en la base de datos.
Pasos de ejecución
2. Estructurar carga útil con usuario válido y contraseña incorrecta.
3. Enviar petición POST al endpoint `/api/Login`.
Resultado esperado
El código de estado HTTP es 401 Unauthorized. No se emite token JWT.
Resultado obtenido
La API denegó el acceso con código 401 y protegió los recursos del sistema.
Estado: PASA
