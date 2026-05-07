document.getElementById('registroForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const password = document.getElementById('password').value;

    if (nombre.length < 3) {
        alert('El nombre debe tener al menos 3 caracteres.');
        return;
    }

    if (correo === '') {
        alert('El correo no puede estar vacío.');
        return;
    }

    if (!correo.includes('@') || !correo.includes('.')) {
        alert('El correo debe contener "@" y "."');
        return;
    }

    if (password.length < 8) {
        alert('La contraseña debe tener al menos 8 caracteres.');
        return;
    }

    alert('Registro exitoso.');
});
