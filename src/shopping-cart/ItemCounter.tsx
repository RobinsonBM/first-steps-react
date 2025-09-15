import { useState } from "react";

// import "./ItemCounter.css";
import styles from "./ItemCounter.module.css";

interface Props {
  itemName: string;
  itemQuantity?: number;
}

export const ItemCounter = ({ itemName, itemQuantity = 1 }: Props) => {
  const [count, setCount] = useState(itemQuantity);

  const handleAdd = () => {
    setCount(count + 1);
  };
  const handleSubstract = () => {
    if (count === 1) return;
    setCount(count - 1);
  };

  return (
    <section
      className={styles.itemRow}
      //   style={{
      //     alignItems: "center",
      //     display: "flex",
      //     gap: 10,
      //     marginTop: 10,
      //   }}
    >
      <span
        className={styles["item-text"]}
        style={{ color: count === 1 ? "red" : "black" }}
      >
        {itemName}
      </span>
      <button onClick={handleAdd}>+ 1</button>
      <span>{count}</span>
      <button onClick={handleSubstract}>- 1</button>
    </section>
  );
};
