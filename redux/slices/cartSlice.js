// redux/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const saveToLocalStorage = (state) => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(
        'maple_cart',
        JSON.stringify({
          items: state.items,
          totalQuantity: state.totalQuantity,
          totalAmount: state.totalAmount,
        })
      );
    } catch (e) {
      console.error('Failed to save cart to localStorage:', e);
    }
  }
};

const calculateTotals = (items) => {
  const totalQuantity = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );
  return { totalQuantity, totalAmount };
};

const getInitialState = () => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('maple_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        const items = Array.isArray(parsed.items) ? parsed.items : [];
        const { totalQuantity, totalAmount } = calculateTotals(items);
        return {
          items,
          isOpen: false,
          totalQuantity,
          totalAmount,
        };
      }
    } catch (e) {
      console.error('Failed to parse cart from localStorage:', e);
    }
  }
  return {
    items: [],
    isOpen: false,
    totalQuantity: 0,
    totalAmount: 0,
  };
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState: getInitialState(),
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const itemId = newItem.id || newItem._id;

      const existingItem = state.items.find(
        (item) => (item.id || item._id) === itemId
      );

      const qtyToAdd = Number(newItem.quantity) || 1;

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + qtyToAdd;
      } else {
        state.items.push({
          id: itemId,
          _id: itemId,
          title: newItem.title || newItem.name || 'Specimen Plant',
          name: newItem.title || newItem.name || 'Specimen Plant',
          price: Number(newItem.price) || 0,
          image: newItem.image || 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80',
          category: newItem.category || 'General',
          subCategory: newItem.subCategory || 'Specimens',
          quantity: qtyToAdd,
        });
      }

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;
      state.isOpen = true;

      saveToLocalStorage(state);
    },

    removeFromCart: (state, action) => {
      const targetId = action.payload;
      state.items = state.items.filter((item) => (item.id || item._id) !== targetId);

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;

      saveToLocalStorage(state);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const parsedQty = Number(quantity);

      if (parsedQty <= 0) {
        state.items = state.items.filter((item) => (item.id || item._id) !== id);
      } else {
        const item = state.items.find((item) => (item.id || item._id) === id);
        if (item) {
          item.quantity = parsedQty;
        }
      }

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;

      saveToLocalStorage(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      saveToLocalStorage(state);
    },

    openCart: (state) => {
      state.isOpen = true;
    },

    closeCart: (state) => {
      state.isOpen = false;
    },

    hideCart: (state) => {
      state.isOpen = false;
    },

    showCart: (state) => {
      state.isOpen = true;
    },

    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },

    addItem: (state, action) => {
      cartSlice.caseReducers.addToCart(state, action);
    },
    removeItem: (state, action) => {
      cartSlice.caseReducers.removeFromCart(state, action);
    },
  },
});

// Reducer Actions
export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  openCart,
  closeCart,
  hideCart,
  showCart,
  toggleCart,
  addItem,
  removeItem,
} = cartSlice.actions;

// Selectors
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

export default cartSlice.reducer;