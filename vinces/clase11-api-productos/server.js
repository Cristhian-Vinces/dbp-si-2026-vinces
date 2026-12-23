
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Tecnología' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];

let siguienteId = 4;

app.get('/productos', (req, res) => {
    res.json(productos);
});

app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        });
    }

    res.json(producto);
});

app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body || {};
    const precioNumero = Number(precio);

    if (!nombre || precio === undefined || precio === null ||
        precio === '' || !Number.isFinite(precioNumero) ||
        precioNumero < 0) {
        return res.status(400).json({
            error: 'Nombre obligatorio y precio válido'
        });
    }

    const nuevo = {
        id: siguienteId++,
        nombre,
        precio: precioNumero,
        categoria: categoria || 'Sin categoría'
    };

    productos.push(nuevo);

    res.status(201).json(nuevo);
});


app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        });
    }

    const { nombre, precio, categoria } = req.body || {};

    if (nombre !== undefined && (typeof nombre !== 'string' || !nombre.trim())) {
        return res.status(400).json({
            error: 'El nombre no puede estar vacío'
        });
    }

    if (precio !== undefined) {
        const precioNumero = Number(precio);

        if (precio === null || precio === '' ||
            !Number.isFinite(precioNumero) || precioNumero < 0) {
            return res.status(400).json({
                error: 'El precio debe ser un número válido y no negativo'
            });
        }

        producto.precio = precioNumero;
    }

    if (nombre !== undefined) producto.nombre = nombre;
    if (categoria !== undefined) producto.categoria = categoria;

    res.json(producto);
});


app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);

    if (!existe) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        });
    }

    productos = productos.filter(p => p.id !== id);

    res.json({
        mensaje: 'Producto eliminado'
    });
});

app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (!nombre) {
        return res.status(400).json({
            error: 'Debe indicar un nombre para buscar'
        });
    }

    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultados);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
