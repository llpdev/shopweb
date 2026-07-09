const products = [
  {
    id: "chatgpt-plus-sale",
    name: "ChatGPT Plus 成品号",
    category: "CHATGPT PLUS",
    price: 140,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "PLUS 成品号",
    color: "#e51f28"
  },
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus 官方代充",
    category: "CHATGPT PLUS",
    price: 180,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "GPT 代充",
    color: "#14b981"
  },
  {
    id: "chatgpt-go",
    name: "ChatGPT Go 官方代充",
    category: "CHATGPT PLUS",
    price: 78,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "GO 会员",
    color: "#18b8aa"
  },
  ,
  {
    id: "chatgpt-plus",
    name: "ChatGPT 5X 官方代充",
    category: "CHATGPT PLUS",
    price: 850,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "GPT 5X",
    color: "#14c"
  },
  ,
  {
    id: "chatgpt-plus",
    name: "ChatGPT 20X 官方代充",
    category: "CHATGPT PLUS",
    price: 1550,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "GPT 20X",
    color: "#18d"
  },

  {
    id: "chatgpt-plus",
    name: "Claude Pro 官方代充",
    category: "CLAUDE PRO",
    price: 180,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "Claude",
    color: "#e96c4f"
  },
  {
    id: "chatgpt-plus",
    name: "Grok Super 官方代充（1个月）",
    category: "GROK SUPER",
    price: 200,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "Grok",
    color: "#111827"
  },
  {
    id: "chatgpt-plus",
    name: "Grok Super 官方代充（2个月）",
    category: "GROK SUPER",
    price: 300,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "Grok",
    color: "#457"
  },
  {
    id: "chatgpt-plus",
    name: "Gemini Pro 年卡成品号",
    category: "GROK SUPER",
    price: 188,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "Gemini",
    color: "#EE2"
  },
  {
    id: "chatgpt-plus",
    name: "AI六合一系统卡密",
    category: "卡密兑换",
    price: 90,
    stock: "库存充足",
    delivery: "客服交付",
    mark: "镜像系统",
    color: "#368"
  },

];

const state = {
  query: "",
  category: "全部分类"
};

const grid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const qrDialog = document.querySelector("#qrDialog");
const qrProductName = document.querySelector("#qrProductName");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function money(value) {
  return Number.isInteger(value) ? String(value) : Number(value).toFixed(2);
}

function stockClass(stock) {
  return stock === "库存充足" ? "green" : "orange";
}

function filteredProducts() {
  const query = state.query.trim().toLowerCase();
  return products.filter((product) => {
    const matchedCategory = state.category === "全部分类" || product.category === state.category;
    const matchedText = `${product.name} ${product.category}`.toLowerCase().includes(query);
    return matchedCategory && matchedText;
  });
}

function renderCategories() {
  const categories = ["全部分类", ...new Set(products.map((product) => product.category))];
  categoryFilter.innerHTML = categories
    .map((category) => `<option ${category === state.category ? "selected" : ""}>${escapeHtml(category)}</option>`)
    .join("");
}

function renderProducts() {
  const currentProducts = filteredProducts();

  if (!currentProducts.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>没有找到商品</strong>
      </div>
    `;
    return;
  }

  grid.innerHTML = currentProducts
    .map((product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media" style="background:${product.color}">
          ${escapeHtml(product.mark)}
        </div>
        <div class="product-body">
          <div class="category">分类 · ${escapeHtml(product.category)}</div>
          <h2 class="product-title">${escapeHtml(product.name)}</h2>
          <div class="badges">
            <span class="badge red">游客可购</span>
            <span class="badge blue">${escapeHtml(product.delivery)}</span>
            <span class="badge ${stockClass(product.stock)}">${escapeHtml(product.stock)}</span>
          </div>
          <div class="product-bottom">
            <div class="price">
              <small>价格</small>
              <strong>￥${money(product.price)}</strong>
            </div>
            <div class="card-actions">
              <button class="cart-btn" type="button" data-buy="${product.id}" aria-label="购买 ${escapeHtml(product.name)}" title="购买">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6h15l-2 8H8L6 3H3"></path>
                  <circle cx="9" cy="20" r="1"></circle>
                  <circle cx="18" cy="20" r="1"></circle>
                </svg>
              </button>
              <button class="arrow-btn" type="button" data-buy="${product.id}" aria-label="扫码购买 ${escapeHtml(product.name)}" title="扫码购买">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>
    `)
    .join("");
}

function openQr(product) {
  // qrProductName.textContent = product ? product.name : "联系客服下单";
  qrDialog.showModal();
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProducts();
});

categoryFilter.addEventListener("change", (event) => {
  state.category = event.target.value;
  renderProducts();
});

grid.addEventListener("click", (event) => {
  const buyButton = event.target.closest("[data-buy]");
  if (!buyButton) return;
  const product = products.find((item) => item.id === buyButton.dataset.buy);
  openQr(product);
});

document.querySelector("#serviceBtn").addEventListener("click", () => openQr());
document.querySelector("#closeQr").addEventListener("click", () => qrDialog.close());
qrDialog.addEventListener("click", (event) => {
  if (event.target === qrDialog) qrDialog.close();
});

renderCategories();
renderProducts();
