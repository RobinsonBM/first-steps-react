import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItemInCart[] = [
  { productName: "Nintendo Switch 2", quantity: 1 },
  { productName: "Pro Controller", quantity: 2 },
  { productName: "Super Smach", quantity: 1 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>

      {itemsInCart.map(({ productName, quantity }) => (
        <ItemCounter
          key={productName}
          itemName={productName}
          itemQuantity={quantity}
        />
      ))}

      {/* <ItemCounter itemName="Nintendo Switch 2" itemQuantity={1} />
      <ItemCounter itemName="Pro Controller" itemQuantity={2} />
      <ItemCounter itemName="Super Smach" itemQuantity={1} />
      <ItemCounter itemName="Super Mario" itemQuantity={1} /> */}
    </>
  );
}
