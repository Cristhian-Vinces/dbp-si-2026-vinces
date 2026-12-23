
const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// Hace la petición y avisa al usuario si algo falla (red o respuesta 4xx/5xx)
async function pedir(url, opciones) {
    try {
        const respuesta = await fetch(url, opciones);
        const datos = await respuesta.json();

        if (!respuesta.ok) {
            alert(datos.error || `Error ${respuesta.status}`);
            return null;
        }
        return datos;
    } catch (error) {
        alert('No se pudo conectar con el servidor');
        return null;
    }
}

function crearBoton(texto, clase, accion) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = texto;
    boton.className = clase;
    boton.addEventListener('click', accion);
    return boton;
}

async function cargarProductos() {
    const productos = await pedir('/productos');
    if (!productos) return;

    lista.innerHTML = '';

    productos.forEach(p => {
        const li = document.createElement('li');

        const texto = document.createElement('span');
        texto.textContent =
            `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria}`;

        const editar = crearBoton('Editar precio', 'btn-editar', async () => {
            const precio = prompt('Nuevo precio:', p.precio);
            if (precio === null) return;

            const actualizado = await pedir(`/productos/${p.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ precio })
            });
            if (actualizado) cargarProductos();
        });

        const eliminar = crearBoton('Eliminar', 'btn-eliminar', async () => {
            const borrado = await pedir(`/productos/${p.id}`, { method: 'DELETE' });
            if (borrado) cargarProductos();
        });

        li.append(texto, editar, eliminar);
        lista.appendChild(li);
    });
}


formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const creado = await pedir('/productos', {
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

    if (!creado) return;

    formulario.reset();
    cargarProductos();
});

cargarProductos();
