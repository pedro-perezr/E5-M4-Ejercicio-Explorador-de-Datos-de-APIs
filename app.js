// elementos del html
const btnXHR = document.getElementById('cargar-xhr');
const btnFetch = document.getElementById('cargar-fetch');
const resultado = document.getElementById('resultado');

// cargar usuarios con XHR
btnXHR.addEventListener('click', () => {
    const xhr = new XMLHttpRequest();

    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    xhr.onload = function () {
        if (this.status === 200) {
            const usuarios = JSON.parse(this.responseText);
            renderizarUsuarios(usuarios);
        }
    };

    xhr.onerror = function () {
        console.error('Error en la solicitud XHR');
    };

    xhr.send();
});

// cargar usuarios con Fetch
btnFetch.addEventListener('click', () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => {
            if (!response.ok) {
                throw new Error('Error en la respuesta');
            }
            return response.json();
        })
        .then((usuarios) => {
            renderizarUsuarios(usuarios);
        })
        .catch((error) => {
            console.error('Error con Fetch:', error);
        });
});

// mostrar usuarios en pantalla
const renderizarUsuarios = (usuarios) => {
    resultado.innerHTML = '';

    const lista = document.createElement('ul');

    usuarios.forEach((usuario) => {
        const item = document.createElement('li');

        item.innerHTML = `
            <h4>${usuario.name}</h4>
            <p>${usuario.email}</p>
        `;

        lista.appendChild(item);
    });

    resultado.appendChild(lista);
};
