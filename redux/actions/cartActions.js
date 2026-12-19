// redux/actions/cartActions.js
import {
  addToCart as addToCartSlice,
  removeFromCart as removeFromCartSlice,
  updateQuantity as updateQuantitySlice,
  clearCart as clearCartSlice,
  openCart as openCartSlice,
  closeCart as closeCartSlice,
  toggleCart as toggleCartSlice,
} from '../slices/cartSlice';

// ================= SELECTORS =================
export const selectCartItems = (state) => state.cart?.items || [];
export const selectCartOpen = (state) => state.cart?.isOpen || false;
export const selectCartCount = (state) =>
  state.cart?.totalQuantity ??
  (state.cart?.items?.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0) || 0);
export const selectCartTotal = (state) =>
  state.cart?.totalAmount ??
  (state.cart?.items?.reduce(
    (acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  ) || 0);

// ================= THUNK ACTIONS =================
export const addToCart = (product) => (dispatch) => {
  dispatch(addToCartSlice(product));
};

export const removeFromCart = (id) => (dispatch) => {
  dispatch(removeFromCartSlice(id));
};

export const updateQuantity = (id, quantity) => (dispatch) => {
  dispatch(updateQuantitySlice({ id, quantity }));
};

export const clearCart = () => (dispatch) => {
  dispatch(clearCartSlice());
};

export const openCart = () => (dispatch) => {
  dispatch(openCartSlice());
};

export const closeCart = () => (dispatch) => {
  dispatch(closeCartSlice());
};

export const hideCart = () => (dispatch) => {
  dispatch(closeCartSlice());
};

export const showCart = () => (dispatch) => {
  dispatch(openCartSlice());
};

export const toggleCart = () => (dispatch) => {
  dispatch(toggleCartSlice());
};

// Aliases for compatibility
export const addToCartAction = addToCart;
export const removeFromCartAction = removeFromCart;
export const updateQuantityAction = updateQuantity;
export const clearCartAction = clearCart;
export const hideCartAction = hideCart;
export const showCartAction = showCart;