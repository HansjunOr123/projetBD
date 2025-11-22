document.getElementById('theme').addEventListener('click', () =>{
    document.body.classList.toggle('dark-theme');
})





const produits = document.querySelectorAll('.produit');

produits.forEach(produit => {
    produit.addEventListener('mouseover',() => {
        produit.style.transform = 'scale(1.1)';
    });
    produit.addEventListener('mouseout',() => {
        produit.style.transform = 'scale(1)';
    });
});

const span = document.querySelectorAll('.divspan1');

span.forEach(divspan1 => {
    divspan1.addEventListener('mouseover',() => {
        divspan1.style.transform = 'scale(1.1)';
    });
    divspan1.addEventListener('mouseout',() => {
        divspan1.style.transform = 'scale(1)';
    });
});

fetch('/api/produits')
    .then(response => response.json())
    .then(produits => {
        const produitsHtml = produits.map(produit => {
            return `
                <div class="produit">
                    <img src="${produit.image}" alt="${produit.nom}">
                    <h3>${produit.nom}</h3>
                    <p>${produit.description}</p>
                    <button>Acheter</button>
                </div>
            `;
        }).join('');
        document.querySelector('.produits').innerHTML = produitsHtml;
    });

const element = document.getElementsByClassName('colonne-text');

Array.from(element).forEach((element) =>{
    element.addEventListener('mouseover', ()=>{
    element.style.transform = 'scale(1.1)';
});

element.addEventListener('mouseout', ()=>{
    element.style.transform = 'scale(1)';
  });
})

