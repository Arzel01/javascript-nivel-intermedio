window.addEventListener('DOMContentLoaded', () => {

    /* Sección 1 */
    const num1 = document.getElementById('num1');
    const num2 = document.getElementById('num2');
    const btnSum = document.getElementById('btnSum');
    const btnRes = document.getElementById('btnRes');
    const btnMul = document.getElementById('btnMul');
    const btnDiv = document.getElementById('btnDiv');
    const result = document.getElementById('result');
    const errorMsg = document.getElementById('error');


    btnSum.addEventListener('click', () => manejarOperacion('sum'));
    btnRes.addEventListener('click', () => manejarOperacion('res'));
    btnMul.addEventListener('click', () => manejarOperacion('mul'));
    btnDiv.addEventListener('click', () => manejarOperacion('div'));

    function validarNumeros(num1, num2, operacion) {
        let valor1 = parseFloat(num1.value);
        let valor2 = parseFloat(num2.value);
        if (isNaN(valor1) || isNaN(valor2)) {
            errorMsg.textContent = 'Por favor ingrese números válidos en ambos campos.';
            result.textContent = '';
            return false;
        }

        if (operacion == 'div' && valor2 === 0) {
            errorMsg.textContent = 'Error: No se puede dividir por cero.';
            result.textContent = '';
            return false;
        }

        return true;
    };

    function operacion(a, b, operador) {
        switch (operador) {
            case 'sum':
                return a + b;
            case 'res':
                return a - b;
            case 'mul':
                return a * b;
            case 'div':
                return a / b;
            default:
                return null;
        }
    };

    function manejarOperacion(operador) {
        let valor1 = parseFloat(num1.value);
        let valor2 = parseFloat(num2.value);
        let error = validarNumeros(num1, num2, operador);
        if (!error) return;

        let resultado = operacion(valor1, valor2, operador);
        result.textContent = `Resultado: ${resultado}`;
        errorMsg.textContent = '';
    }

    /* Sección 2 */

    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const registroMsg = document.getElementById('registroMsg');
    const btnRegistro = document.getElementById('btnRegistro');

    btnRegistro.addEventListener('click', (e) => {
        e.preventDefault();

        registroMsg.textContent = '';
        registroMsg.style.color = 'red';

        if (nombre.value.trim() === '' || email.value.trim() === '' || password.value.trim() === '') {
            registroMsg.textContent = 'Todos los campos son obligatorios.';
            return;
        }

        if (nombre.value.length < 3) {
            registroMsg.textContent = 'El nombre debe tener al menos 3 caracteres.';
            return;
        }

        if (password.value.length < 6) {
            registroMsg.textContent = 'La contraseña debe tener al menos 6 caracteres.';
            return;
        }

        if (!validarCorreo(email.value)) {
            registroMsg.textContent = 'Por favor ingrese un correo electrónico válido.';
            return;
        }

        // Si todo está bien
        registroMsg.textContent = '¡Registro exitoso!';
        registroMsg.style.color = 'green';
    });

    function validarCorreo(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email));
    }

    /* Sección 3 */
    const fecha1 = document.querySelector('#fecha1');
    const fecha2 = document.querySelector('#fecha2');
    const btnDiferencia = document.querySelector('#btnDiferencia');
    const resultadoFecha = document.querySelector('#resultadoFecha');
    const errorFecha = document.querySelector('#errorFecha');

    btnDiferencia.addEventListener('click', () => calcularDiferenciaFechas());

    function calcularDiferenciaFechas() {
        let date1 = fecha1.value;
        let date2 = fecha2.value;

        if (!date1 || !date2) {
            errorFecha.textContent = 'Por favor ingrese ambas fechas.';
            resultadoFecha.textContent = '';
            return;
        }

        let dias = calcularDiferenciaDias(date1, date2);
        resultadoFecha.textContent = `La diferencia es de ${dias} días.`;
        errorFecha.textContent = '';
    }

    function calcularDiferenciaDias(date1, date2) {
        let f1 = new Date(date1);
        let f2 = new Date(date2);
        let resta = Math.abs(f2 - f1); /* Devuelve el resultado en ms */
        let dias = Math.ceil(resta / (1000 * 60 * 60 * 24));
        return dias;
    }



});