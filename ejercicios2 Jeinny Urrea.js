// ==========================================
// EJERCICIOS JAVASCRIPT - SERIE 2
// Nivel: Básico - Condicionales y Operadores
// ==========================================
// Instrucciones:
// - No cambies los nombres de las funciones
// - Reemplaza los comentarios con tu código
// - Ejecuta `npm test` para verificar tus soluciones
// ==========================================

// ██████  COMPARACIÓN Y CONDICIONALES ████████████████████████

// Test 1:
function esMayorDeEdad(edad) {
	if (edad>=18) {
		return true; 
		} else {
		return false; 
	}
}
	// Recibe un número representando la edad de una persona.
	// Devuelve true si la edad es mayor o igual a 18, false en caso contrario.
	// Tu código:


// Test 2:
function clasificarTriangulo(lado1, lado2, lado3) {
	if (lado1 + lado2 <= lado3 || lado1 + lado3 <=lado2 || lado2 + lado3 <= lado1)
	{
		return "No es un triangulo";
	}
	if (lado1 === lado2 && lado2 === lado3) {
		return "Equilatero";
	} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
		return "Isósceles";
	}else{
		return "Escaleno";
	}
}


	// Recibe tres números representando los lados de un triángulo.
	// Devuelve:
	// - "Equilátero" si los tres lados son iguales
	// - "Isósceles" si exactamente dos lados son iguales
	// - "Escaleno" si todos los lados son diferentes
	// - "No es triángulo" si no cumple la propiedad triangular
	// Tu código:


// Test 3:
function calcularDescuento(precio, esMiembro, esFinDeSemana) {
	let descuento = 0;
	if (esMiembro && esFinDeSemana){
		descuento = 0.30;
	}else if (esMiembro || esFinDeSemana){
		descuento = 0.15
	}
	return precio * (1 - descuento);
}

	// Recibe: precio (número), esMiembro (boolean), esFinDeSemana (boolean)
	// Reglas de descuento:
	// - Si es miembro Y es fin de semana: 30% de descuento
	// - Si es miembro O es fin de semana: 15% de descuento
	// - Si no cumple ninguna: sin descuento (0%)
	// Devuelve el precio final después de aplicar el descuento.
	// Tu código:


// Test 4:
function obtenerDiaSemana(numero) {
	switch (numero){
		case 1:
			return "Lunes";
		case 2:
			return "Martes";
		case 3: 
			return "Miércoles";
		case 4:
			return "Jueves";
		case 5:
			return "Viernes";
		case 6:
			return "Sábado";
		case 7:
			return "Domingo";
		default:
			return "Día inválido";
	}
}
	// Recibe un número del 1 al 7.
	// Devuelve el nombre del día correspondiente usando switch:
	// 1 = "Lunes", 2 = "Martes", ..., 7 = "Domingo"
	// Si el número no está en el rango, devuelve "Día inválido"
	// Tu código:


// Test 5:
function esAnioBisiesto(anio) {
	if((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0){
		return true;
	}else{
		return false;
	}
}
	// Recibe un número representando un año.
	// Devuelve true si es bisiesto, false si no lo es.
	// Regla: Es bisiesto si es divisible por 4,
	// EXCEPTO si es divisible por 100 (a menos que también sea divisible por 400).
	// Ejemplos: 2000 → true, 1900 → false, 2024 → true, 2023 → false
	// Tu código:


// ██████  OPERADORES LÓGICOS Y MATEMÁTICOS ████████████████████████

// Test 6:
function validarContraseña(password) {
	//condicion 1: al menos 8 caracteres
	if (password.length < 8){
		return false;
	}
	//condicion 2:contiene al menos una mayuscula
	let tieneMayuscula = false;
	for (let i = 0; i < password.length; i++){
		const char = password[i];
		if (char >= 'A' && char <= 'Z'){
			tieneMayuscula = true;
			break;
		}
	}
	if (!tieneMayuscula){
		return false;
	}
	//condicion 3: contiene al menos 1 numero
	let tieneNumero = false;
	for (let i = 0; i < password.length; i++){
		const char = password[i];
		if (char >= '0' && char <= '9'){
			tieneNumero = true;
			break;
		}
	}
	if (!tieneNumero){
		return false;
	}
	//si todas las condiciones se cumplen
	return true;
}
		
	// Recibe un string con una contraseña.
	// Devuelve true si cumple TODAS estas condiciones:
	// - Tiene al menos 8 caracteres
	// - Contiene al menos una letra mayúscula
	// - Contiene al menos un número
	// De lo contrario, devuelve false.
	// Pista: Usa métodos de string como .length, .includes(), o expresiones regulares simples.
	// Tu código:


// Test 7:
function calcularIMC(peso, altura) {
	const imc = peso / (altura*altura);

	if (imc < 18.5){
		return "Bajo peso";
	}else if (imc >= 18.5 && imc < 25){
		return "Peso normal";
	}else if (imc >=25 && imc < 30){
		return "sobre peso";
	}else {imc >= 30
		return "obesidad";
	}
}
	// Recibe: peso (kg, número), altura (metros, número)
	// Calcula el IMC: peso / (altura * altura)
	// Devuelve un string con la clasificación:
	// - IMC < 18.5 → "Bajo peso"
	// - 18.5 <= IMC < 25 → "Peso normal"
	// - 25 <= IMC < 30 → "Sobrepeso"
	// - IMC >= 30 → "Obesidad"
	// Tu código:


// Test 8:
function esMultiplo(num1, num2) {
	if (num1 % num2 === 0 || num2 % num1 === 0){
		return true;
	}else{
		return false;
	}
}
	// Recibe dos números enteros.
	// Devuelve true si num1 es múltiplo de num2 o viceversa.
	// Ejemplo: esMultiplo(10, 5) → true, esMultiplo(7, 3) → false
	// Tu código:


// Test 9:
function obtenerEstacion(mes) {
	switch (mes){
		case 12: // Diciembre
		case 1: // Enero
		case 2: // Febrero
			return "invierno";
		case 3: // Marzo
		case 4: // Abril
		case 5: // Mayo
			return "primavera";
		case 6: // Junio
		case 7: // Julio
		case 8: // Agosto
			return "verano";
		case 9: // Septiembre
		case 10: // Octubre
		case 11: // Noviembre
			return "otoño";
		default: // Cualquier otro número de mes
			return "mes invalido";
	}
}
	// Recibe un número del 1 al 12 representando el mes.
	// Devuelve la estación del año (hemisferio norte) usando switch:
	// - Diciembre, Enero, Febrero → "Invierno"
	// - Marzo, Abril, Mayo → "Primavera"
	// - Junio, Julio, Agosto → "Verano"
	// - Septiembre, Octubre, Noviembre → "Otoño"
	// Si el mes no es válido, devuelve "Mes inválido"
	// Tu código:


// Test 10:
function calcularPropina(total, porcentaje) {
	const montoPropina = (total * porcentaje)/ 100;
	 //usamos toFixed(2) para redondear a 2 decimales y luego parseFloat para convertirlo de nuevo a número.
	 return
parseFloat (montoPropina.toFixed(2));
}
	// Recibe: total de la cuenta (número), porcentaje de propina (número, ej: 10 para 10%)
	// Devuelve el monto de la propina redondeado a 2 decimales.
	// Ejemplo: calcularPropina(100, 15) → 15.00
	// Pista: Usa toFixed(2) y luego convierte a número si es necesario.
	// Tu código:


// ██████  STRINGS Y VALIDACIONES ████████████████████████

// Test 11:
function esPalabraPalindroma(palabra) {
	const palabraMinusculas = palabra.toLowerCase()
	const palabraInvertida = palabraMinusculas.split('').reverse().join('');
	return palabraMinusculas === palabraInvertida;
}
	// Recibe un string.
	// Devuelve true si la palabra se lee igual de izquierda a derecha
	// y de derecha a izquierda (ignora mayúsculas/minúsculas).
	// Ejemplo: "reconocer" → true, "hola" → false, "Ana" → true
	// Tu código:


// Test 12:
function contarVocales(texto) {
	let contador = 0;
	const textoMinusculas = texto.toLowerCase();
	const vocales = ['a','e','i','o','u'];
	for (let i = 0;i < textoMinusculas.length; i++){
		const caracter = textoMinusculas[i];
		if (vocales.includes(caracter)){
			contador++;
		}
	}
	return contador;
}
	// Recibe un string.
	// Devuelve el número total de vocales (a, e, i, o, u) que contiene.
	// No distingue entre mayúsculas y minúsculas.
	// Ejemplo: contarVocales("Hola Mundo") → 4
	// Tu código:


// Test 13:
function formatearNombre(nombre, apellido, mayusculas) {
	if (mayusculas){
		return (nombre.toUpperCase() +""+ apellido.toUpperCase());
	} else {
		function capitalizar(texto){
			if (!texto) return "";
			return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
		}
		return (capitalizar(nombre) +""+ capitalizar(apellido));
	}
}

	// Recibe: nombre (string), apellido (string), mayusculas (boolean)
	// Devuelve el nombre completo formateado:
	// - Si mayusculas es true: "NOMBRE APELLIDO"
	// - Si mayusculas es false: "Nombre Apellido" (primera letra mayúscula, resto minúscula)
	// Ejemplo: formatearNombre("juan", "perez", true) → "JUAN PEREZ"
	// Ejemplo: formatearNombre("juan", "perez", false) → "Juan Perez"
	// Tu código:


// ██████  BUCLES BÁSICOS ████████████████████████

// Test 14:
function sumarHasta(limite) {
	let suma = 0;
	for (let i = 1; i <= limite; i++){
		suma += i;
	}
	return suma;
}
	// Recibe un número entero positivo.
	// Devuelve la suma de todos los números desde 1 hasta ese límite (inclusive).
	// Ejemplo: sumarHasta(5) → 1+2+3+4+5 = 15
	// Usa un bucle for o while.
	// Tu código:


// Test 15:
function obtenerParesHasta(limite) {
	const pares = [];
	for (let i = 0; i<= limite; i += 2){
		pares.push(i);
	}
	return pares;
}
	// Recibe un número entero positivo.
	// Devuelve un array con todos los números pares desde 0 hasta el límite (inclusive).
	// Ejemplo: obtenerParesHasta(10) → [0, 2, 4, 6, 8, 10]
	// Usa un bucle for o while.
	// Tu código:


// Test 16:
function factorial(n) {
	if (n<0){
		return "Número debe ser no negativo";
	}
	if (n === 0){
		return 1;
	}
	let resultado = 1;
	for (let i = 1;i <= n; i++){
		resultado *=i;
	}
	return resultado;
}

	
	// Recibe un número entero no negativo.
	// Devuelve el factorial de ese número (n! = n × (n-1) × ... × 1).
	// Ejemplo: factorial(5) → 5×4×3×2×1 = 120
	// Nota: factorial(0) = 1 por definición.
	// Usa un bucle for o while.
	// Tu código:


// Test 17:
function buscarNumero(array, objetivo) {
	for (let i=0; i < array.length; i++){
		if (array[i === objetivo]){
			return true;
		}
	}
	return false;
}
	// Recibe: array (de números), objetivo (número a buscar)
	// Devuelve true si el objetivo está en el array, false en caso contrario.
	// Usa un bucle for para recorrer el array (no uses .includes()).
	// Tu código:


// Test 18:
function obtenerPrimerosN(array, n) {
	const resultado = [];
	if (n <= 0){
		return resultado;
	}
	const limite = Math.min(n, array.length);
	for (let i = 0; i < limite; i++){
		resultado.push(array[i]);
	}
	return resultado;
}
	// Recibe: array (cualquier tipo), n (número entero positivo)
	// Devuelve un nuevo array con los primeros n elementos del array original.
	// Si n es mayor que la longitud del array, devuelve el array completo.
	// Si n es 0 o negativo, devuelve un array vacío.
	// NO uses .slice(), hazlo con un bucle.
	// Ejemplo: obtenerPrimerosN([1,2,3,4,5], 3) → [1,2,3]
	// Tu código:


// ██████  NO MODIFICAR DESDE AQUÍ ███████████

module.exports = {
	esMayorDeEdad,
	clasificarTriangulo,
	calcularDescuento,
	obtenerDiaSemana,
	esAnioBisiesto,
	validarContraseña,
	calcularIMC,
	esMultiplo,
	obtenerEstacion,
	calcularPropina,
	esPalabraPalindroma,
	contarVocales,
	formatearNombre,
	sumarHasta,
	obtenerParesHasta,
	factorial,
	buscarNumero,
	obtenerPrimerosN,
};
