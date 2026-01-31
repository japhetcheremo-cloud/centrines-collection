const products = [
  "pli","cf","yhj","nm","thh","ty","bh","yhjn","dfg","rft","df","ert",
  "fgh","rftg","hgj","ref","ghtfcd","dfr","sd","dc","do","cx","v8","tx",
  "bl","hg","hj","hgjf","kl","lo","lop","pl","po","pr","vi"
];

const container = document.querySelector(".products");
let currentProduct = "";

products.forEach(p => {
  container.innerHTML += `
    <div class="product">
      <img src="${p}.jpg" alt="${p}">
      <h4>${p}</h4>
      <div class="price">KES 2000</div>
      <button onclick="openPopup('${p}')">Shop Now</button>
    </div>
  `;
});

function openPopup(product) {
  currentProduct = product;
  document.getElementById("popupProduct").innerText = product;
  document.getElementById("popup").style.display = "flex";
}

function sendWhatsApp() {
  const size = document.getElementById("size").value;
  const qty = document.getElementById("qty").value;
  const town = document.getElementById("town").value;

  const message = `Hello, I want to order:
Item: ${currentProduct}
Price: KES 2000
Size: ${size}
Quantity: ${qty}
Nearest Town: ${town}`;

  window.open(
    `https://wa.me/254794187089?text=${encodeURIComponent(message)}`,
    "_blank"
  );

  document.getElementById("popup").style.display = "none";
}

document.getElementById("popup").addEventListener("click", e => {
  if (e.target.id === "popup") {
    e.target.style.display = "none";
  }
});



