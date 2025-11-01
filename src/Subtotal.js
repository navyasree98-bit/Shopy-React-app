import React from "react";
import "./Subtotal.css";

import { useStateValue } from "./StateProvider";
import { getBasketTotal } from "./reducer";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
};

function Subtotal() {
  const [{ basket }] = useStateValue();
  const subtotalValue = getBasketTotal(basket);
  return (
    <div className="subtotal">
      <p>
        Subtotal({basket?.length} items):
        <strong>{formatCurrency(subtotalValue)}</strong>
      </p>

      <small>
        <input type="checkbox" />
        This order contains a gift
      </small>
      <button>Proceed to checkout</button>
    </div>
  );
}

export default Subtotal;
