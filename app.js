const products = [
  {
    id: "solace",
    name: "The Solace Lace Front",
    category: "women",
    type: "lace",
    construction: "human",
    length: "long",
    texture: "wave",
    size: "average",
    shade: "espresso",
    price: 389,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=82",
    badge: "BESTSELLER",
    rating: "4.9",
    reviews: 128,
    colors: ["#33251f","#694a38","#bd986c"]
  },
  {
    id: "sunday",
    name: "The Sunday Soft Wave",
    category: "women",
    type: "full",
    construction: "human",
    length: "medium",
    texture: "wave",
    size: "average",
    shade: "chestnut",
    price: 329,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=82",
    badge: "CUSTOMER LOVE",
    rating: "4.8",
    reviews: 94,
    colors: ["#694a38","#33251f","#bd986c"]
  },
  {
    id: "form",
    name: "The Form Men's System",
    category: "men",
    type: "lace",
    construction: "human",
    length: "short",
    texture: "straight",
    size: "average",
    shade: "espresso",
    price: 249,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=82",
    badge: "BESTSELLER",
    rating: "4.9",
    reviews: 76,
    colors: ["#33251f","#59483e","#a9a39a"]
  },
  {
    id: "marlow",
    name: "The Marlow Full Cap",
    category: "women",
    type: "full",
    construction: "synthetic",
    length: "long",
    texture: "straight",
    size: "petite",
    shade: "honey",
    price: 189,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=82",
    badge: "EASY EVERYDAY",
    rating: "4.7",
    reviews: 52,
    colors: ["#bd986c","#694a38","#33251f"]
  },
  {
    id: "atlas",
    name: "The Atlas Hair System",
    category: "men",
    type: "lace",
    construction: "human",
    length: "short",
    texture: "straight",
    size: "large",
    shade: "salt",
    price: 279,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=82",
    badge: "NATURAL FINISH",
    rating: "4.8",
    reviews: 41,
    colors: ["#a9a39a","#33251f","#59483e"]
  },
  {
    id: "elodie",
    name: "The Élodie Curl",
    category: "women",
    type: "full",
    construction: "human",
    length: "long",
    texture: "curl",
    size: "average",
    shade: "chestnut",
    price: 429,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=82",
    badge: "NEW",
    rating: "5.0",
    reviews: 23,
    colors: ["#694a38","#33251f","#bd986c"]
  },
  {
    id: "reed",
    name: "The Reed Classic",
    category: "men",
    type: "full",
    construction: "synthetic",
    length: "short",
    texture: "wave",
    size: "average",
    shade: "espresso",
    price: 169,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=82",
    badge: "EVERYDAY EDIT",
    rating: "4.6",
    reviews: 38,
    colors: ["#33251f","#59483e","#a9a39a"]
  },
  {
    id: "mira",
    name: "The Mira Light Lace",
    category: "women",
    type: "lace",
    construction: "synthetic",
    length: "medium",
    texture: "straight",
    size: "petite",
    shade: "honey",
    price: 219,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=82",
    badge: "FEATHERLIGHT",
    rating: "4.8",
    reviews: 61,
    colors: ["#bd986c","#694a38","#33251f"]
  }
];

const money = amount =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);

const state = {
  category: "all",
  length: "",
  texture: "",
  size: "",
  shade: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("loom-cart") || "[]")
};

const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function renderProducts() {
  let list = products.filter(p =>
    (
      state.category === "all" ||
      p.category === state.category ||
      p.type === state.category ||
      p.construction === state.category
    ) &&
    (!state.length || p.length === state.length) &&
    (!state.texture || p.texture === state.texture) &&
    (!state.size || p.size === state.size) &&
    (!state.shade || p.shade === state.shade)
  );

  if (state.sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (state.sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-badge">${p.badge}</span>
        <button class="quick-add" data-add="${p.id}">
          Quick add <span>＋</span>
        </button>
      </div>

      <div class="product-info">
        <div class="product-name-row">
          <a class="product-name" href="#productDetail" data-detail="${p.id}">
            ${p.name}
          </a>
          <span class="product-price">${money(p.price)}</span>
        </div>

        <p class="product-meta">
          ${p.construction === "human"
            ? "Ethically sourced human hair"
            : "Premium synthetic"}
          · ${p.length} · ${p.texture}
        </p>

        <div class="product-rating">
          ★★★★★ <span>${p.rating} (${p.reviews})</span>
        </div>

        <div class="swatch-row" aria-label="Available shades">
          ${p.colors.map(c =>
            `<span class="swatch-dot" style="background:${c}"></span>`
          ).join("")}
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyState").hidden = list.length > 0;
  document.getElementById("productTotal").textContent =
    `${list.length} pieces`;
}

function persistCart() {
  localStorage.setItem("loom-cart", JSON.stringify(state.cart));
  renderCart();
}

function addToCart(id, options = {}) {
  const item = state.cart.find(x =>
    x.id === id &&
    x.shade === options.shade &&
    x.length === options.length &&
    x.density === options.density &&
    x.size === options.size
  );

  if (item) {
    item.qty++;
  } else {
    state.cart.push({
      id,
      qty: 1,
      ...options
    });
  }

  persistCart();

  showToast(
    `${products.find(p => p.id === id).name} added to your bag`
  );
}

function renderCart() {
  const count = state.cart.reduce((total, item) => {
    return total + item.qty;
  }, 0);

  const subtotal = state.cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + product.price * item.qty;
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = money(subtotal);

  document.getElementById("shippingEstimate").textContent =
    subtotal === 0
      ? "Calculated at checkout"
      : subtotal >= 150
        ? "Complimentary"
        : "$12.00";

  document.getElementById("cartItems").innerHTML =
    state.cart.map((item, index) => {
      const product = products.find(p => p.id === item.id);

      const details = [
        item.shade,
        item.length,
        item.density,
        item.size
      ].filter(Boolean).join(" · ");

      return `
        <article class="cart-line">
          <img src="${product.image}" alt="">

          <div>
            <h3>${product.name}</h3>

            <p>
              ${details || (
                `${product.construction === "human"
                  ? "Human hair"
                  : "Synthetic"} · ${product.shade}`
              )}
            </p>

            <div class="quantity-control">
              <button
                aria-label="Decrease quantity"
                data-cart-index="${index}"
                data-change="-1"
              >−</button>

              <span>${item.qty}</span>

              <button
                aria-label="Increase quantity"
                data-cart-index="${index}"
                data-change="1"
              >＋</button>
            </div>
          </div>

          <div>
            <span class="cart-line-price">
              ${money(product.price * item.qty)}
            </span>
            <br>

            <button
              class="cart-remove"
              data-remove-index="${index}"
            >Remove</button>
          </div>
        </article>
      `;
    }).join("");

  const empty = count === 0;

  document.getElementById("cartEmpty").style.display =
    empty ? "block" : "none";

  document.getElementById("cartSummary").style.display =
    empty ? "none" : "block";

  document.getElementById("checkoutTotal").textContent =
    money(subtotal + (
      subtotal >= 150 || subtotal === 0 ? 0 : 12
    ));
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("drawerScrim").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("drawerScrim").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  if (add) {
    addToCart(add.dataset.add);
    return;
  }

  const categoryLink = event.target.closest("[data-gender]");
  if (categoryLink) {
    state.category = categoryLink.dataset.gender;

    document.querySelectorAll(".filter-chip").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.category === state.category
      );
    });

    renderProducts();
    document.getElementById("mainNav").classList.remove("open");
  }

  const category = event.target.closest(".filter-chip");
  if (category) {
    state.category = category.dataset.category;

    document.querySelectorAll(".filter-chip").forEach(button => {
      button.classList.toggle("active", button === category);
    });

    renderProducts();
  }

  const qty = event.target.closest("[data-cart-index]");
  if (qty) {
    const index = Number(qty.dataset.cartIndex);
    const line = state.cart[index];

    line.qty += Number(qty.dataset.change);

    if (line.qty <= 0) {
      state.cart.splice(index, 1);
    }

    persistCart();
  }

  const remove = event.target.closest("[data-remove-index]");
  if (remove) {
    state.cart.splice(
      Number(remove.dataset.removeIndex),
      1
    );
    persistCart();
  }

  const detail = event.target.closest("[data-detail]");
  if (detail) {
    const product = products.find(
      item => item.id === detail.dataset.detail
    );

    document.getElementById("detailTitle").innerHTML =
      `${product.name.replace(" ", "<br>")}`;

    document.getElementById("detailPrice").innerHTML =
      `${money(product.price)} <small>USD</small>`;

    document.getElementById("detailImage").src =
      product.image;

    document.getElementById("detailAdd").dataset.add =
      product.id;

    document.getElementById("detailAdd").innerHTML =
      `Add to bag — ${money(product.price)}`;
  }
});

for (const [id, key] of [
  ["lengthFilter", "length"],
  ["textureFilter", "texture"],
  ["sizeFilter", "size"],
  ["shadeFilter", "shade"],
  ["sortFilter", "sort"]
]) {
  document.getElementById(id).addEventListener("change", event => {
    state[key] = event.target.value;
    renderProducts();
  });
}

document
  .getElementById("cartOpen")
  .addEventListener("click", openCart);

document
  .getElementById("cartClose")
  .addEventListener("click", closeCart);

document
  .getElementById("drawerScrim")
  .addEventListener("click", closeCart);

document
  .getElementById("continueShopping")
  .addEventListener("click", closeCart);

document
  .getElementById("detailAdd")
  .addEventListener("click", event => {
    addToCart(
      event.currentTarget.dataset.add || "solace",
      {
        shade: document.getElementById("selectedShade").textContent,
        length: document.getElementById("detailLength").value,
        density: document.getElementById("detailDensity").value,
        size: document.getElementById("detailSize").value
      }
    );
  });

document.querySelectorAll(".shade-swatch").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".shade-swatch").forEach(swatch => {
      swatch.classList.remove("selected");
    });

    button.classList.add("selected");

    document.getElementById("selectedShade").textContent =
      button.dataset.shade;
  });
});

document.querySelectorAll(".gallery-thumb").forEach(button => {
  button.addEventListener("click", () => {
    if (!button.dataset.image) return;

    document.querySelectorAll(".gallery-thumb").forEach(thumb => {
      thumb.classList.remove("selected");
    });

    button.classList.add("selected");

    document.getElementById("detailImage").src =
      button.dataset.image;
  });
});

const film = document.getElementById("filmFrame");
const filmVideo = document.getElementById("filmVideo");
const filmPlay = document.getElementById("filmPlay");

let filmMuted = true;

filmPlay.addEventListener("click", async () => {
  if (filmVideo.paused) {
    try {
      await filmVideo.play();
    } catch (error) {
      document.getElementById("filmStatus").textContent =
        "Video preview unavailable";
      return;
    }
  } else {
    filmVideo.pause();
  }

  const playing = !filmVideo.paused;

  film.classList.toggle("playing", playing);
  filmPlay.textContent = playing ? "Ⅱ" : "▶";
  filmPlay.setAttribute(
    "aria-label",
    playing ? "Pause showcase" : "Play showcase"
  );

  document.getElementById("filmStatus").textContent =
    playing ? "A closer look · 00:18" : "Showcase paused";
});

filmVideo.addEventListener("error", () => {
  document.getElementById("filmStatus").textContent =
    "Video preview unavailable";
});

document
  .getElementById("filmSound")
  .addEventListener("click", event => {
    filmMuted = !filmMuted;
    filmVideo.muted = filmMuted;

    event.currentTarget.textContent = filmMuted ? "◖" : "◗";

    event.currentTarget.setAttribute(
      "aria-label",
      filmMuted ? "Unmute showcase" : "Mute showcase"
    );

    showToast(
      filmMuted ? "Showcase muted" : "Sound is on"
    );
  });

document.querySelectorAll(".look-filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".look-filter").forEach(filter => {
      filter.classList.toggle("active", filter === button);
    });

    document.querySelectorAll(".look-card").forEach(card => {
      card.style.display =
        button.dataset.look === "all" ||
        button.dataset.look === card.dataset.type
          ? ""
          : "none";
    });
  });
});

document.querySelectorAll(".video-play").forEach(button => {
  button.addEventListener("click", () => {
    showToast(
      "Tutorial video coming soon — explore our care guide below."
    );
  });
});

document
  .getElementById("menuToggle")
  .addEventListener("click", event => {
    const nav = document.getElementById("mainNav");
    const open = nav.classList.toggle("open");

    event.currentTarget.setAttribute(
      "aria-expanded",
      String(open)
    );
  });

document
  .getElementById("checkoutOpen")
  .addEventListener("click", () => {
    closeCart();
    document
      .getElementById("checkoutScrim")
      .classList.add("open");
  });

document
  .getElementById("checkoutClose")
  .addEventListener("click", () => {
    document
      .getElementById("checkoutScrim")
      .classList.remove("open");
  });

document
  .getElementById("checkoutScrim")
  .addEventListener("click", event => {
    if (event.target.id === "checkoutScrim") {
      event.currentTarget.classList.remove("open");
    }
  });

document
  .getElementById("checkoutForm")
  .addEventListener("submit", event => {
    event.preventEvent();

    document.getElementById("checkoutContent").hidden = true;
    document.getElementById("checkoutSuccess").hidden = false;

    state.cart = [];
    persistCart();
  });

document
  .getElementById("checkoutDone")
  .addEventListener("click", () => {
    document
      .getElementById("checkoutScrim")
      .classList.remove("open");

    document.getElementById("checkoutContent").hidden = false;
    document.getElementById("checkoutSuccess").hidden = true;
  });

for (const formId of ["supportForm", "reviewForm"]) {
  document
    .getElementById(formId)
    .addEventListener("submit", event => {
      event.preventDefault();

      event.currentTarget.querySelector(".form-feedback").textContent =
        formId === "reviewForm"
          ? "Thank you for sharing your story. Your review means a lot."
          : "Thanks for reaching out. Our team will be in touch soon.";

      event.currentTarget.reset();
    });
}

document
  .getElementById("newsletterForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    event.currentTarget.querySelector(".newsletter-feedback").textContent =
      "You're on the list. Look out for a little note from us.";

    event.currentTarget.reset();
  });

renderProducts();
renderCart();