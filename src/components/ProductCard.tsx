import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";
import type { Product, ProductColor } from "../types/product";

type productCardType = {
  id: Product["id"];
  title: Product["title"];
  size: Product["size"];
  price: Product["price"];
  product_color: ProductColor;
};


export default function productCard(props: productCardType) {

  return (
    <div className="col-6 col-xl-3 position-relative">
      <Link to={`/singleProduct?id=${props.id}&color=${props.product_color.id}`}
        className={`${styles.product_card} shadow-sm d-flex flex-column align-items-center justify-content-between`}>
        <div className={`${styles.product_head} w-100`}>
          <div
            className={`${styles.product_img_container} d-flex align-items-center justify-content-center`}>
            <img className={styles.product_img} src={props.product_color.images[0]} alt={props.title} loading="lazy" />
          </div>
        </div>

        <div className={`${styles.product_body} px-2 px-sm-0 py-3 py-md-4 py-xl-3 py-xxl-4`}>
          <span className={`${styles.product_body_title} d-block text-center fw-semibold fs-5`}>{props.title}</span>
          <div
            className={`${styles.product_body_detail} d-flex justify-content-between justify-content-sm-center gap-sm-5 py-2 small`}>
            <div className=" d-flex align-items-center gap-1">
              <span>سایز:</span>
              <span className="ltr">{props.size}</span>
            </div>
            <div>
              <span>رنگ: </span>
              <span>{props.product_color.color}</span>
            </div>
          </div>
          <span
            className={`${styles.product_body_price} d-flex justify-content-center gap-1 w-100 text-center fs-6 pt-2`}>
            {props.price.toLocaleString()}
            <span>تومان</span>
          </span>
        </div>
      </Link>
    </div>
  )
}