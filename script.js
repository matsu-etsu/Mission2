let qty = document.getElementById("quantity");
let subTotal = document.getElementById("subtotal");
let weightSelect = document.getElementById("weight_select");
let grindSelect = document.getElementById("grind_select");

// Change sub total value

function subTotalChange() {
  let qtyNow = Number(qty.value);
  let weightNow = Number(weightSelect.value);
  subTotal.textContent = weightNow * qtyNow;
}
qty.addEventListener("change", subTotalChange);
weightSelect.addEventListener("change", subTotalChange);

// show hidden message (when I use add button) under add button

const addBtn = document.getElementById("add_btn");

const alertMessage = document.getElementById("alert_message");

addBtn.addEventListener("click", function () {
  if (weightSelect.value === "" || grindSelect.value === "") {
    alertMessage.hidden = false;
  } else {
    alertMessage.hidden = true;
  }
});

// show hidden number (when I add item in cart) next to cart icon

let cartCount = document.getElementById("cart_count");
let totalCart = 0;

addBtn.addEventListener("click", function () {
  let cartNumber = Number(qty.value);

  if (weightSelect.value === "" || grindSelect.value === "") {
    return;
  }
  totalCart = totalCart + cartNumber;
  if (totalCart === 0) {
    return;
  } else {
    cartCount.style.display = "flex";
    cartCount.textContent = totalCart;
  }
});
