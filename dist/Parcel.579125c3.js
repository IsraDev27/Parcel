const $app = document.getElementById('app');
let limit = 10; // Empezamos con 10 productos
// Función para generar los esqueletos mientras carga
const renderSkeletons = ()=>{
    const skeletonHTML = `
        <article class="Card">
            <div class="skeleton skeleton-img"></div>
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-price"></div>
        </article>
    `.repeat(4); // Genera 4 tarjetas vacías
    $app.innerHTML = `<section class="Items">${skeletonHTML}</section>`;
};
const fetchData = async (currentLimit)=>{
    // Corregimos 'pffset' a 'offset'
    const API = `https://fakestoreapi.com/products?limit=${currentLimit}`;
    try {
        const response = await fetch(API);
        const products = await response.json();
        const output = products.map((product)=>`
            <article class="Card">
                <img src="${product.image}" alt="${product.title}">
                <h2>
                    <small>Precio $ ${product.price}</small>
                    ${product.title}
                </h2>
            </article>
        `).join('');
        // Limpiamos esqueletos y agregamos contenido real
        $app.innerHTML = `<section class="Items">${output}</section>`;
        // Agregamos el botón "Ver más" si no existe
        addLoadMoreButton();
    } catch (error) {
        console.error('Error cargando productos:', error);
        $app.innerHTML = `<p>Hubo un error al cargar los productos.</p>`;
    }
};
const addLoadMoreButton = ()=>{
    if (document.getElementById('load-more')) return;
    const btn = document.createElement('button');
    btn.id = 'load-more';
    btn.className = 'btn-load-more';
    btn.textContent = "Ver m\xe1s productos";
    btn.onclick = ()=>{
        limit += 5; // Aumentamos de 5 en 5
        fetchData(limit);
    };
    $app.after(btn); // Lo coloca después del contenedor app
};
// Inicio de la App
renderSkeletons();
setTimeout(()=>fetchData(limit), 1500); // El timeout es solo para que alcances a ver el efecto skeleton

//# sourceMappingURL=Parcel.579125c3.js.map
