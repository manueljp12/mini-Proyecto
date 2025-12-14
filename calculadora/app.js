// Referencias al DOM
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operacionSelect = document.getElementById('operacion');
const calcularBtn = document.getElementById('calcularBtn');
const limpiarBtn = document.getElementById('limpiarBtn');
const resultadoEl = document.getElementById('resultado');
const form = document.getElementById('calcForm');

// Utilidades
function parseNumber(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : NaN;
}

function formatearResultado(num) {
  if (!Number.isFinite(num)) return String(num);
  return parseFloat(num.toFixed(6)).toString();
}

function mostrarResultado(texto, tipo = 'ok') {
  resultadoEl.textContent = texto;
  resultadoEl.classList.toggle('error', tipo === 'error');
}

// Marcar/Quitar invalid (faltaban)
function marcarInvalid(el) {
  el.classList.add('invalid');
}
function quitarInvalid(el) {
  el.classList.remove('invalid');
}

// Limpia UI
function limpiar() {
  num1Input.value = '';
  num2Input.value = '';
  operacionSelect.value = 'sumar';
  quitarInvalid(num1Input);
  quitarInvalid(num2Input);
  mostrarResultado('', 'ok');
  calcularBtn.disabled = false;
}

// Validación
function validar(aRaw, bRaw, operacion) {
  const errors = [];
  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);

  if (Number.isNaN(a)) errors.push({ field: 'a', msg: 'Ingresa un número válido en Número 1' });
  if (Number.isNaN(b)) errors.push({ field: 'b', msg: 'Ingresa un número válido en Número 2' });

  if (errors.length === 0 && operacion === 'dividir' && b === 0) {
    errors.push({ field: 'b', msg: 'Error: división por cero' });
  }

  return { valid: errors.length === 0, errors, a, b };
}

// Lógica cálculo
function calcularOperacion(operacion, a, b) {
  switch (operacion) {
    case 'sumar': return a + b;
    case 'restar': return a - b;
    case 'multiplicar': return a * b;
    case 'dividir':
      if (b === 0) throw new Error('division_by_zero');
      return a / b;
    default:
      throw new Error('operacion_desconocida');
  }
}

// Controlador principal
function ejecutarCalculo() {
  const aRaw = num1Input.value.trim();
  const bRaw = num2Input.value.trim();
  const operacion = operacionSelect.value;

  quitarInvalid(num1Input);
  quitarInvalid(num2Input);
  mostrarResultado('', 'ok');

  const { valid, errors, a, b } = validar(aRaw, bRaw, operacion);

  if (!valid) {
    const first = errors[0];
    if (first.field === 'a') marcarInvalid(num1Input);
    if (first.field === 'b') marcarInvalid(num2Input);
    mostrarResultado(first.msg, 'error');
    return;
  }

  try {
    const rawResult = calcularOperacion(operacion, a, b);
    const out = formatearResultado(rawResult);
    mostrarResultado(out, 'ok'); // <- mostrar el resultado
  } catch (err) {
    if (err.message === 'division_by_zero') {
      marcarInvalid(num2Input);
      mostrarResultado('Error: división por cero', 'error');
    } else {
      mostrarResultado('Error interno', 'error');
      console.error(err);
    }
  }
}

// Eventos botones
calcularBtn.addEventListener('click', ejecutarCalculo);
limpiarBtn.addEventListener('click', limpiar);

// Eventos en inputs:
// 1) Enter para calcular (keydown)
// 2) input para validación en tiempo real y habilitar/deshabilitar botón
[num1Input, num2Input].forEach(input => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      ejecutarCalculo();
    }
  });

  input.addEventListener('input', () => {
    const val = input.value.trim();
    if (val === '' || Number.isNaN(parseNumber(val))) {
      input.classList.add('invalid');
    } else {
      input.classList.remove('invalid');
    }

    const aOk = !Number.isNaN(parseNumber(num1Input.value.trim()));
    const bOk = !Number.isNaN(parseNumber(num2Input.value.trim()));
    calcularBtn.disabled = !(aOk && bOk);
  });
});

// Inicializar
limpiar();
