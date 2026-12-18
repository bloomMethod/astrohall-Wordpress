import { renderCart } from "./ui.js";
let cartNonce = window.astrohallApi?.cartApiNonce;

const cartApiUrl = window.astrohallApi?.cartApiUrl;

let closeTimer;

// ========================================
// COMUNICACIÓN CON WOOCOMMERCE
// ========================================

async function cartRequest(endpoint = "", options = {}) {
  if (!cartApiUrl) {
    throw new Error("No se ha configurado la API del carrito.");
  }

  const response = await fetch(`${cartApiUrl}${endpoint}`, {
    method: options.method || "GET",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      Nonce: cartNonce,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  cartNonce = response.headers.get("Nonce") || cartNonce;

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "No se pudo actualizar el carrito."
    );
  }

  return data;
}

async function getWooCart() {
  return cartRequest();
}

async function addWooProduct(productId) {
  return cartRequest("/add-item", {
    method: "POST",
    body: {
      id: Number(productId),
      quantity: 1,
    },
  });
}

async function updateWooQuantity(key, quantity) {
  return cartRequest("/update-item", {
    method: "POST",
    body: {
      key,
      quantity,
    },
  });
}

async function removeWooProduct(key) {
  return cartRequest("/remove-item", {
    method: "POST",
    body: { key },
  });
}

async function clearWooCart() {
  await cartRequest("/items", {
    method: "DELETE",
  });

  return getWooCart();
}

// ========================================
// CARRITO LATERAL
// ========================================

export function initCart() {
  const cartToggle = document.getElementById("cart-toggle");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartClose = document.getElementById("cart-close");
  const cartContinue = document.getElementById("cart-continue");
  const cartClear = document.getElementById("cart-clear");
  const cartItems = document.getElementById("cart-items");

  if (!cartToggle || !cartDrawer || !cartOverlay) {
    return;
  }

  let currentCart = null;
  let isLoading = false;

  // Actualizar contenido del carrito
  const refreshCart = async () => {
    try {
      currentCart = await getWooCart();

      renderCart(currentCart);

      return currentCart;
    } catch (error) {
      console.error("Error al consultar el carrito:", error);
      return null;
    }
  };

  // Abrir carrito
  const openCart = async () => {
    clearTimeout(closeTimer);

    cartDrawer.hidden = false;
    cartOverlay.hidden = false;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cartDrawer.classList.add("is-open");
      });
    });

    cartDrawer.setAttribute("aria-hidden", "false");
    cartToggle.setAttribute("aria-expanded", "true");

    document.body.classList.add("cart-is-open");

    await refreshCart();

    cartClose?.focus();
  };

  // Cerrar carrito
  const closeCart = () => {
    cartDrawer.classList.remove("is-open");

    cartDrawer.setAttribute("aria-hidden", "true");
    cartToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("cart-is-open");

    closeTimer = setTimeout(() => {
      cartDrawer.hidden = true;
      cartOverlay.hidden = true;
    }, 400);

    cartToggle.focus();
  };

  // Eventos de apertura y cierre
  cartToggle.addEventListener("click", openCart);

  cartClose?.addEventListener("click", closeCart);

  cartContinue?.addEventListener("click", closeCart);

  cartOverlay.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !cartDrawer.hidden) {
      closeCart();
    }
  });

  // Vaciar carrito
  cartClear?.addEventListener("click", async () => {
    if (isLoading) return;

    isLoading = true;
    cartClear.disabled = true;

    try {
      currentCart = await clearWooCart();
      renderCart(currentCart);
    } catch (error) {
      console.error("Error al vaciar el carrito:", error);
    } finally {
      isLoading = false;
      cartClear.disabled = false;
    }
  });

  // ========================================
// MODIFICAR PRODUCTOS DEL CARRITO
// ========================================

cartItems?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");

  if (!button || isLoading) return;

  const item = button.closest(".cart-item");

  if (!item) return;

  const productKey = item.dataset.productKey;
  const action = button.dataset.action;

  const product = currentCart?.items?.find(
    (entry) => entry.key === productKey
  );

  if (!product) return;

  isLoading = true;
  button.disabled = true;

  try {
    if (action === "increase") {
      currentCart = await updateWooQuantity(
        productKey,
        product.quantity + 1
      );
    }

    if (action === "decrease") {
      if (product.quantity <= 1) {
        currentCart = await removeWooProduct(productKey);
      } else {
        currentCart = await updateWooQuantity(
          productKey,
          product.quantity - 1
        );
      }
    }

    if (action === "remove") {
      currentCart = await removeWooProduct(productKey);
    }

    renderCart(currentCart);

  } catch (error) {
    console.error("Error al modificar el carrito:", error);
  } finally {
    isLoading = false;
  }
});

  // Añadir productos desde botones personalizados
  document.querySelectorAll(".products__add").forEach((button) => {
    button.addEventListener("click", async () => {
      const productId = button.dataset.productId;

      if (!productId || isLoading) return;

      isLoading = true;
      button.disabled = true;

      try {
        currentCart = await addWooProduct(productId);

        renderCart(currentCart);

        await openCart();
      } catch (error) {
        console.error("Error al añadir el producto:", error);
      } finally {
        isLoading = false;
        button.disabled = false;
      }
    });
  });

  // Cargar el carrito al iniciar
  refreshCart();
}
