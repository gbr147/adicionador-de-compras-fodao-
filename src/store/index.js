import { createStore } from 'vuex';


export default createStore({
  state: {
    // Estado global da aplicação
  },
  mutations: {
    // Mutations
  },
  actions: {
    // Actions
  },
  getters: {
    // Getters
  },
  state: {
    cart: [],
  },
  mutations: {
    ADD_TO_CART(state, product) {
        state.cart.push(product);
    },
  },
  actions: {
    addToCart({ commit }, product) {
        commit('ADD_TO_CART', product);
    },
  },
  getters: {
    cartItemCount: (state) => state.cart.length,
  },


});
