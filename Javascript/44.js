const root = document.getElementById('root');
const btnSearch = document.getElementById('btn-search');
const searchInput = document.getElementById('seach-input');

const fetchAllData = async () => {
    root.innerHTML = `
            <div class="col d-flex align-items-center justify-content-center" style="height: 80vh;">
                <div class="loader"></div>
            </div>`;

    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();

    root.innerHTML = "";

    data.forEach(element => {
        root.innerHTML += ` 
            <div class="col m-2"> 
                <div class="card h-100" style="width: 15rem;">
                    <img style="height: 300px; width: 100%; object-fit: cover;" src="${element.image}" class="card-img-top" alt="...">
                    <div class="card-body">
                      <h5 class="card-title">${element.title}</h5>
                      <button class="btn btn-primary" data-id="${element.id}">Go somewhere</button>
                    </div>
                  </div>
            </div>
        `;
    });
};

const fetchProductDetails = async (productId) => {
    root.innerHTML = `
        <div class="col d-flex align-items-center justify-content-center" style="height: 80vh;">
            <div class="loader"></div>
        </div>`;

    const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
    const product = await response.json();

    root.innerHTML = `
        <div class="col d-flex justify-content-center mt-5">
            <div class="card" style="width: 35rem;">
                <img style="height: 300px;width: 100%;" src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text"><strong>Price:</strong> $${product.price}</p>
                    <button class="btn btn-secondary" id="btn-back">Back</button>
                </div>
            </div>
        </div>
    `;

    // Add event listener to the "Back" button
    document.getElementById('btn-back').addEventListener('click', fetchAllData);
};

const searchProduct = async (search) => {
    root.innerHTML = `
    <div class="col d-flex align-items-center justify-content-center" style="height: 80vh;">
        <div class="loader"></div>
    </div>`;

    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();

    const searchResult = data.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));

    root.innerHTML = "";

    searchResult.forEach(element => {
        root.innerHTML += ` 
            <div class="col m-2"> 
                <div class="card h-100" style="width: 15rem;">
                    <img style="height: 300px; width: 100%; object-fit: cover;" src="${element.image}" class="card-img-top" alt="...">
                    <div class="card-body">
                      <h5 class="card-title">${element.title}</h5>
                      <button class="btn btn-primary" data-id="${element.id}">Go somewhere</button>
                    </div>
                  </div>
            </div>
        `;
    });

    if (searchResult.length === 0) {
        root.innerHTML = `
            <div class="col d-flex align-items-center justify-content-center" style="height: 80vh;">
                <h3> Product Not Found </h3>
            </div>`;
    }
};

// Event delegation on the root element
root.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn-primary')) {
        const productId = event.target.getAttribute('data-id');
        fetchProductDetails(productId);
    }
});

// Search button event
btnSearch.addEventListener('click', () => {
    const search = searchInput.value;
    searchProduct(search);
});


fetchAllData();
