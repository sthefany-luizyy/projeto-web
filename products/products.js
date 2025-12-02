document.addEventListener('DOMContentLoaded', () => {
    const apiURL = 'https://dummyjson.com/products';
    const productsGrid = document.getElementById('productsGrid');
    const productForm = document.getElementById('productForm');

    fetch(apiURL + '?limit=6')
        .then(res => res.json())
        .then(data => data.products.forEach(renderProductCard));

    function renderProductCard(prod) {
        const card = document.createElement('div');
        card.className = 'card';
        
        const imgUrl = prod.thumbnail || 'https://dummyjson.com/image/400x200/cccccc/000000?text=Sem+Foto';

        card.innerHTML = `
            <img src="${imgUrl}" alt="${prod.title}">
            <div class="card-content">
                <h3>${prod.title}</h3>
                <p><strong>Marca:</strong> ${prod.brand}</p>
                <p><strong>Cat:</strong> ${prod.category}</p>
                <p style="color:green; font-weight:bold; font-size:1.1rem">R$ ${Number(prod.price).toFixed(2)}</p>
                <p style="font-size:0.8rem; margin-top:5px">${prod.description ? prod.description.substring(0, 50) + '...' : ''}</p>
            </div>
            <div class="card-actions">
                <button class="btn-delete">Remover</button>
            </div>
        `;

        card.querySelector('.btn-delete').addEventListener('click', () => {
            if(confirm('Remover produto?')) card.remove();
        });

        productsGrid.prepend(card);
    }

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newProd = {
            title: document.getElementById('title').value,
            description: document.getElementById('desc').value,
            price: document.getElementById('price').value,
            brand: document.getElementById('brand').value,
            category: document.getElementById('cat').value,
            thumbnail: document.getElementById('img').value
        };

        // Validação simples
        if(newProd.title.length < 3 || newProd.brand.length < 3) return alert("Textos devem ter min 3 caracteres");
        if(newProd.price <= 0 || newProd.price > 120) return alert("Preço inválido (0-120)");

        renderProductCard(newProd);
        productForm.reset();
    });
});