const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");

let products = JSON.parse(localStorage.getItem("products")) || [];

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function renderProducts(list = products) {
    productList.innerHTML = "";

    list.forEach((product, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.name}</td>
            <td>$${product.price}</td>
            <td>${product.stock}</td>
            <td>
                <button onclick="editProduct(${index})">✏️</button>
                <button onclick="deleteProduct(${index})">❌</button>
            </td>
        `;

        productList.appendChild(row);
    });
}

function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;

    if (!name || !price || !stock) return;

    products.push({ name, price, stock });

    clearInputs();
    saveProducts();
    renderProducts();
}

function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
}

function editProduct(index) {
    const product = products[index];

    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("stock").value = product.stock;

    deleteProduct(index);
}

function searchProduct() {
    const text = searchInput.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(text)
    );

    renderProducts(filtered);
}

function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
}

renderProducts();
