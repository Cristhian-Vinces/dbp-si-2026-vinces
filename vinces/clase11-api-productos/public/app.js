
const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();

    lista.innerHTML = '';

    productos.forEach(p => {
        const li = document.createElement('li');

        const texto = document.createElement('span');
        texto.textContent =
            `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria}`;

        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.className = 'btn-eliminar';

        botonEliminar.addEventListener('click', async () => {
            const respuesta = await fetch(`/productos/${p.id}`, {
                method: 'DELETE'
            });

            if (respuesta.ok) {
                cargarProductos();
            } else {
                alert('No se pudo eliminar el producto');
            }
        });

        li.appendChild(texto);
        li.appendChild(botonEliminar);
        lista.appendChild(li);
    });
}


formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            categoria: document.getElementById('categoria').value
        })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        alert(resultado.error);
        return;
    }

    formulario.reset();
    cargarProductos();
});

cargarProductos();
