function calculate(items) {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return { totalPrice, totalQuantity };
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exist = state.items.find((i) => i.id === action.payload.id);

      let items;

      if (exist) {
        items = state.items.map((i) =>
          i.id === exist.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      } else {
        items = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return { ...state, items, ...calculate(items) };
    }

    case "REMOVE": {
      const items = state.items.filter((i) => i.id !== action.payload);

      return { ...state, items, ...calculate(items) };
    }

    case "UPDATE": {
      const items = state.items.map((i) =>
        i.id === action.payload.id
          ? { ...i, quantity: action.payload.quantity }
          : i,
      );

      return { ...state, items, ...calculate(items) };
    }

    case "CLEAR":
      return { items: [], totalPrice: 0, totalQuantity: 0 };

    default:
      return state;
  }
}

export default reducer;
