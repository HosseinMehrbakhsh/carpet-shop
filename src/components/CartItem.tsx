import styles from "./CartItem.module.css"
import { Link } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import type { Product, ProductColor } from "../types/product";

type CartItemPropsType = {
  id: Product["id"];
  title: Product["title"];
  price: Product["price"];
  product_color: ProductColor;
  quantity: number;
  addToCart: (productId: number, colorId: number) => void;
  removeFromCart: (productId: number, colorId: number) => void;
};


export default function CartItem(props: CartItemPropsType) {
  const { addToCart, removeFromCart } = useCart();

  function handleAddToCart() {
    addToCart(props.id, props.product_color.id)
  }

  function handleRemoveFromCart() {
    removeFromCart(props.id, props.product_color.id)
  }

  return (
    <div className={`row ${styles.cart_item} py-2 mx-0 mx-md-4 mx-lg-1 mx-xl-4`}>
      <div className="col-3 col-sm-2 ps-0">
        <Link to={`/singleProduct?id=${props.id}&color=${props.product_color.id}`} className={styles.img_container}>
          <img src={props.product_color.images[0]} width="100%" alt={props.title} />
        </Link>
      </div>

      <div className="col-9 col-sm-10 ps-0 ps-sm-2">
        <div className="d-flex justify-content-between px-0 px-sm-3">
          <div className="d-flex flex-column gap-3">
            <Link to={`/singleProduct?id=${props.id}&color=${props.product_color.id}`} className={`${styles.title} fw-semibold`}>
              <span>{props.title}</span>
            </Link>
            <div className={`${styles.color} d-flex align-items-center gap-1`}>
              <div className={styles.color_preview} style={{ backgroundColor: props.product_color.color_en }}></div>
              <span className="small">{props.product_color.color}</span>
            </div>
          </div>

          <div className="d-flex flex-column align-items-end gap-2">
            <div className={`${styles.price} d-flex align-items-center `}>
              <span className="fw-semibold">{props.price.toLocaleString()}</span>
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
            </div>

            <div className={styles.counting_container}>
              <button onClick={handleAddToCart}>+</button>
              <span>{props.quantity}</span>
              <button onClick={handleRemoveFromCart}>-</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}