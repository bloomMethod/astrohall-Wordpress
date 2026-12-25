
// ========================================
// ASTROHALL - INTERFAZ DEL CARRITO
// WooCommerce Store API
// ========================================

// Formatear precios de WooCommerce
const formatPrice = (price, currency = "EUR", minorUnit = 2) => {
  const amount = Number(price) / Math.pow(10, minorUnit);

  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency,
  }).format(amount);
};

// Actualizar contador del encabezado
function renderCartCount(cart) {
  const cartCount = document.getElementById("cart-count");
  const cartToggle = document.getElementById("cart-toggle");

  if (!cartCount) return;

  const totalItems = Number(cart?.items_count || 0);

  cartCount.textContent = totalItems;
  cartCount.hidden = totalItems === 0;

  cartToggle?.setAttribute(
    "aria-label",
    `Abrir carrito, ${totalItems} artículos`
  );
}

// ========================================
// REPRESENTAR EL CARRITO
// ========================================

export function renderCart(cart) {
  renderCartCount(cart);

  const cartEmpty = document.getElementById("cart-empty");
  const cartItems = document.getElementById("cart-items");
  const cartFooter = document.getElementById("cart-footer");
  const cartSubtotal = document.getElementById("cart-subtotal");

  if (!cartEmpty || !cartItems || !cartFooter || !cartSubtotal) {
    return;
  }

  const products = cart?.items || [];
  const isEmpty = products.length === 0;

  cartEmpty.hidden = !isEmpty;
  cartItems.hidden = isEmpty;
  cartFooter.hidden = isEmpty;

  cartItems.replaceChildren();

  if (isEmpty) return;

  const currency = cart.totals?.currency_code || "EUR";
  const minorUnit = Number(cart.totals?.currency_minor_unit ?? 2);

  products.forEach((product) => {
    const item = document.createElement("article");
    item.className = "cart-item";

    item.dataset.productKey = product.key;

    // Imagen del producto
    const imageWrapper = document.createElement("div");
    imageWrapper.className = "cart-item__image";

    if (product.images?.length && product.images[0].thumbnail) {
      const image = document.createElement("img");

      image.src = product.images[0].thumbnail;
      image.alt = product.images[0].alt || product.name;
      image.loading = "lazy";

      imageWrapper.appendChild(image);
    }

    // Información del producto
    const info = document.createElement("div");
    info.className = "cart-item__info";

    const name = document.createElement("h3");
    name.className = "cart-item__name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "cart-item__price";
    price.textContent = formatPrice(
      product.prices.price,
      currency,
      minorUnit
    );

    info.append(name, price);

    // Acciones y cantidades
    const actions = document.createElement("div");
    actions.className = "cart-item__actions";

    const quantity = document.createElement("div");
    quantity.className = "cart-item__quantity";

    const decrease = document.createElement("button");
    decrease.className = "cart-item__quantity-btn";
    decrease.type = "button";
    decrease.dataset.action = "decrease";
    decrease.setAttribute(
      "aria-label",
      `Reducir cantidad de ${product.name}`
    );
    decrease.textContent = "−";

    const quantityValue = document.createElement("span");
    quantityValue.textContent = product.quantity;

    const increase = document.createElement("button");
    increase.className = "cart-item__quantity-btn";
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.setAttribute(
      "aria-label",
      `Aumentar cantidad de ${product.name}`
    );
    increase.textContent = "+";

    quantity.append(decrease, quantityValue, increase);

    const remove = document.createElement("button");
    remove.className = "cart-item__remove";
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.textContent = "Eliminar";

    actions.append(quantity, remove);

    item.append(imageWrapper, info, actions);

    cartItems.appendChild(item);
  });

  // Subtotal real de WooCommerce
  cartSubtotal.textContent = formatPrice(
    cart.totals.total_items,
    currency,
    minorUnit
  );
}
