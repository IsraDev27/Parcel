const $app=document.getElementById("app");let limit=10;const renderSkeletons=()=>{let e=`
        <article class="Card">
            <div class="skeleton skeleton-img"></div>
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-price"></div>
        </article>
    `.repeat(4);$app.innerHTML=`<section class="Items">${e}</section>`},fetchData=async e=>{let t=`https://fakestoreapi.com/products?limit=${e}`;try{let e=await fetch(t),a=(await e.json()).map(e=>`
            <article class="Card">
                <img src="${e.image}" alt="${e.title}">
                <h2>
                    <small>Precio $ ${e.price}</small>
                    ${e.title}
                </h2>
            </article>
        `).join("");$app.innerHTML=`<section class="Items">${a}</section>`,addLoadMoreButton()}catch(e){console.error("Error cargando productos:",e),$app.innerHTML="<p>Hubo un error al cargar los productos.</p>"}},addLoadMoreButton=()=>{if(document.getElementById("load-more"))return;let e=document.createElement("button");e.id="load-more",e.className="btn-load-more",e.textContent="Ver más productos",e.onclick=()=>{fetchData(limit+=5)},$app.after(e)};renderSkeletons(),setTimeout(()=>fetchData(limit),1500);
//# sourceMappingURL=Parcel.fb8fcef2.js.map
