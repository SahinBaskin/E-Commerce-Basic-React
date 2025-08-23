import { createSlice } from "@reduxjs/toolkit";

// LocalStorage'dan sepeti al
const getBasketFromStorage = () => {
  if (localStorage.getItem("basket")) {
    return JSON.parse(localStorage.getItem("basket"));
  }
  return [];
};

const writeFromBasketToStorage = (basket) => {
  localStorage.setItem("basket", JSON.stringify(basket));
};

const initialState = {
  products: getBasketFromStorage(),
  drawer: false,
  totalAmount: 0,
};

export const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      const findProduct = state.products.find(
        (product) => product.id === action.payload.id
      );

      if (findProduct) {
        // Eğer ürün zaten varsa miktarı artır
        const extractedProducts = state.products.filter(
          (product) => product.id !== action.payload.id
        );
        findProduct.count += action.payload.count;
        state.products = [...extractedProducts, findProduct];
      } else {
        // Yeni ürün ekle
        state.products = [...state.products, action.payload];
      }
      writeFromBasketToStorage(state.products);
    },

    removeFromBasket: (state, action) => {
      // ID'ye göre ürünü çıkar
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
      writeFromBasketToStorage(state.products);
    },

    setDrawer: (state) => {
      state.drawer = !state.drawer;
    },

    calculateBasket: (state) => {
      state.totalAmount = 0; // Önce sıfırla
      state.products.forEach((product) => {
        state.totalAmount += product.price * product.count;
      });
    },
  },
});

export const { addToBasket, removeFromBasket, setDrawer, calculateBasket } =
  basketSlice.actions;

export default basketSlice.reducer;
