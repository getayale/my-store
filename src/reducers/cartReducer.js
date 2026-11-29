function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingProduct = state.find(
        (item) => item.id === action.product.id
      );

      if (existingProduct) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { ...action.product, quantity: 1 }];
    }

    case  "INCREASE_QUANTITY" :{
        return state.map((item)=>
           item.id===action.productId
          ? {...item,quantity:item.quantity+ 1}
          : item);
    }
     case  "Decrease_QUANTITY" :{
        return state.map((item)=>
           item.id===action.productId
          ? {...item,quantity:item.quantity - 1}
          : item).filter((item)=>item.quantity >0);
    }

    case "REMOVE_FROM_CART":
  return state.filter(
    (item) => item.id !== action.productId
  );

    default:
      return state;
  }
}

export default cartReducer;