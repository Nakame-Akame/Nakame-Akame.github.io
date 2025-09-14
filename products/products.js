const products = [
    {
        id: 1,
        name: "Laptop Gaming XYZ",
        description: "Potente laptop para juegos con gráficos de alta calidad.",
        price: 1200,
        image: "images/laptop-gaming-xyz.jpg"
    },
    {
        id: 2,
        name: "Smartphone ABC",
        description: "Smartphone con cámara de 108 MP y batería de larga duración.",
        price: 800,
        image: "images/smartphone-abc.jpg"
    },
    {
        id: 3,
        name: "Auriculares Inalámbricos DEF",
        description: "Auriculares con cancelación de ruido y sonido envolvente.",
        price: 150,
        image: "images/auriculares-def.jpg"
    },
    {
        id: 4,
        name: "Reloj Inteligente GHI",
        description: "Reloj inteligente con seguimiento de salud y notificaciones.",
        price: 250,
        image: "images/reloj-inteligente-ghi.jpg"
    },
    {
        id: 5,
        name: "Tableta JKL",
        description: "Tableta ligera y potente, ideal para el trabajo y el entretenimiento.",
        price: 400,
        image: "images/tableta-jkl.jpg"
    }
];

function getProducts() {
    return products;
}

function getProductById(id) {
    return products.find(product => product.id === id);
}

export { getProducts, getProductById };