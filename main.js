// ٍStart Code

var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const carticon = document.querySelector('.cart-icon');
const cartTap = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const mobile = document.querySelector('.mobile');
const mobileMenu = document.querySelector('.mobile-menu');
const bars = document.querySelector('.fa-bars');

carticon.addEventListener('click', () => cartTap.classList.add('cart-tab-active'));

closeBtn.addEventListener('click', () => cartTap.classList.remove('cart-tab-active'));

mobile.addEventListener('click', () => mobileMenu.classList.toggle('mobile-menu-active'));

mobile.addEventListener('click', () => bars.classList.toggle('fa-xmark'));

let productlist = [];
let cartProduct = [];

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;
  document.querySelectorAll('.item').forEach(item => {
    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
    totalPrice += price;
    totalQuantity += quantity;
  });

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
}

const showcards = () => {
  productlist.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `
    <div class="card-image">
    <img src="${product.image}">
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
   <a href="#" class="btn card-btn">Add to Cart</a>
   `;

    cardList.appendChild(orderCard);
    const cardBtn = orderCard.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(product);
    });

  });
};

const addToCart = (product) => {
  const existingProduct = cartProduct.find(item => item.id === product.id);
  if (existingProduct) {
    const duplicatePopup = document.getElementById('duplicate-popup');
    const closeDuplicate = document.getElementById('close-duplicate');

    duplicatePopup.classList.add('popup1-active');

    closeDuplicate.addEventListener('click', () => {
      duplicatePopup.classList.remove('popup1-active');
    });

    return;
  }


  cartProduct.push(product);
  let quantity = 1;
  let price = parseFloat(product.price.replace('$', ''))

  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
<div class="item-image">
<img src="${product.image}" alt="burger">
</div>
<div class="detail">
<h4>${product.name}</h4>
   <h4 class="item-total">${product.price}</h4>
   </div>
   <div class="flex">
   <a href="#" class="quantity-btn minus">
   <i class="fa-solid fa-minus"></i>
   </a>
   <h4 class="quantity-value">${quantity}</h4>
   <a href="#" class="quantity-btn plus">
    <i class="fa-solid fa-plus"></i>
    </a>
    </div>
    `;

  cartList.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector('.plus');
  const quantityValue = cartItem.querySelector('.quantity-value');
  const itemTotal = cartItem.querySelector('.item-total');
  const minuBtn = cartItem.querySelector('.minus');
  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minuBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    }
    else {
      cartItem.classList.add('slide-out')

      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter(item => item.id !== product.id);
        updateTotals();
      }, 300)
    }
  })
}

const initApp = () => {
  fetch('products.json').then
    (response => response.json()).then
    (data => {

      productlist = data;
      showcards();
    })
}

initApp();

// ====== Checkout Popup ======
const checkoutBtn = document.querySelector('.check-out');
const popup = document.getElementById('payment-popup');
const closePopup = document.getElementById('close-popup');
const emptyPopup = document.getElementById('empty-popup');
const closeEmpty = document.getElementById('close-empty');

checkoutBtn.addEventListener('click', (e) => {
  e.preventDefault();


  if (cartProduct.length === 0) {
    emptyPopup.classList.add('popup-active');
    return;
  }


  popup.classList.add('popup-active');
});


closePopup.addEventListener('click', () => {
  popup.classList.remove('popup-active');
});


closeEmpty.addEventListener('click', () => {
  emptyPopup.classList.remove('popup-active');
});


// End Code