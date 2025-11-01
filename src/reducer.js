export const initialState = {
  basket: [],
};

export const getBasketTotal = (basket) =>
  basket?.reduce((amount, item) => amount + item.price, 0);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item], //action.item adding a new item
      };

    case "REMOVE_FROM_BASKET":
      const index = state.basket.findIndex(
        (item) => String(item.id) === String(action.id)
      );
      let newBasket = [...state.basket];
      if (index >= 0) {
        newBasket.splice(index, 1);
        console.log("Removing product id:", action.id);
      } else {
        console.warn(
          `Can't remove product (id: ${action.id})as it's not in basket!`
        );
      }
      return {
        ...state,
        basket: newBasket,
      };

    default:
      return state;
  }
};

export default reducer;
