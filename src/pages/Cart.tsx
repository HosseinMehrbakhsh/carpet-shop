import styles from "./Cart.module.css"
import CartItem from "../components/CartItem"
import { Link } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import SelectSizeImg from "../assets/select-size.webp"
import type { Product } from "../types/product"

type propsType = {
  products: Product[];
  isLoading: boolean;
}

export default function Cart({ products, isLoading }: propsType) {

  const { cart, addToCart, removeFromCart } = useCart();

  const shippingPrice: number = 1000000;

  const totalPrice = cart.reduce((total, item) => {
    const productPrice = products.find(product => product.id === item.productId)?.price ?? 0;
    return total + productPrice * item.quantity;
  }, 0)

  const supposedToPay = totalPrice + shippingPrice;

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity
  }, 0);


  const cartItemsArr = cart.map(item => {
    const cartProduct = products.find(product => product.id === item.productId);
    if (!cartProduct) return [];

    const color = cartProduct.product_colors.find(color => color.id === item.colorId);
    if (!color) return [];

    return <CartItem key={`${cartProduct.id},${color.id}`} id={cartProduct.id} title={cartProduct.title} price={cartProduct.price} product_color={color} quantity={item.quantity} addToCart={addToCart} removeFromCart={removeFromCart} />
  });





  return (
    <main>
      <div className={`row ${styles.cart_row} pt-2 pb-3 d-flex justify-content-center gap-0 gap-lg-4 w-100 m-0`}>
        <div className={`col-11 col-lg-6 ${styles.cart_items_section} px-1 px-sm-3 px-xxl-5`}>
          <div className={`${styles.cart_items_top} pt-2 pt-md-3 pb-2 `}>
            <div className="d-flex align-items-center gap-2">
              <span>سبد خرید</span>
            </div>
            <Link to="" className={`${styles.wishlist_icon} text-decoration-none`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>
            </Link>
          </div>

          <div className={`${styles.cart_items_body} h-100`}>
            {/* cart items loaded here */}
            {
              isLoading ?
                <p className={`${styles.loading} pt-5 mt-5 text-center`}>درحال دریافت محصولات سبدخرید...</p>
                :
                cartItemsArr.length > 0 ?
                  cartItemsArr
                  :
                  <div className={`${styles.not_found} container`}>
                    <div className={styles.not_found_icon}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search-exclamation-point preview-icon"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 7v4" /><path d="M11 15h.01" /></svg>
                    </div>

                    <h4>محصولی در سبدخرید پیدا نشد!</h4>

                    <Link to="/products" className={`${styles.wishlist_btn} col-9 col-xl-8 col-xxl-7 d-flex align-items-center justify-content-start mx-auto mx-md-0 mb-2`}>
                      <div className="col-3 col-sm-4 col-md-3 col-lg-4">
                        <img src={SelectSizeImg} width="40px" alt="فرش" />
                      </div>
                      مشاهده فرش‌ها
                    </Link>

                    <Link to="/wishlist" className={`${styles.back_to_products} col-9 col-xl-8 col-xxl-7 d-flex align-items-center justify-content-start mx-auto mx-md-0`} >
                      <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>
                      <span className="ps-2 ps-md-0">لیست علاقه‌مندی‌ها</span>
                    </Link>
                  </div>
            }
          </div>
        </div>

        {totalQuantity!==0 && <div className={`col-3 ${styles.cart_details_section} align-self-start d-none d-lg-flex flex-column px-3 px-xxl-4`}>
          <div className={`${styles.cart_details_top} pt-3 pb-3 `}>
            <span>جزئیات پرداخت</span>
          </div>

          <div className={`${styles.cart_details_body} d-flex flex-column`}>

            <div className=" d-flex justify-content-between py-1">
              <div className="small">
                <span>مجموع قیمت محصولات</span>
                <span className="ps-1">
                  (<span>{totalQuantity}</span>عدد)
                </span>
              </div>

              <div className={`${styles.price} d-flex align-items-center gap-1`}>
                <span>{totalPrice.toLocaleString()}</span>
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
              </div>
            </div>

            <div className=" d-flex justify-content-between py-1">
              <div className="small">
                <span>هزینه ارسال</span>
              </div>

              <div className={`${styles.price} d-flex align-items-center gap-1 `}>
                <span>{shippingPrice.toLocaleString()}</span>
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
              </div>
            </div>

            <div className=" d-flex justify-content-between pt-3 pb-2">
              <div>
                <span className="fw-semibold">مبلغ قابل پرداخت</span>
              </div>

              <div className={`${styles.final_price} d-flex align-items-center gap-1 `}>
                <span>{supposedToPay.toLocaleString()}</span>
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
              </div>
            </div>

            <Link to="" className={styles.order_btn}>ثبت سفارش</Link>
          </div>
        </div>}
      </div>

      { totalQuantity!==0 && <section className={`${styles.order_responsive} py-1 d-block d-lg-none`}>
        <div className="container">
          <div className={`row ${styles.cart_details_body} d-flex align-items-center`}>

            <div className="col-6">
              <Link to="" className={`${styles.order_btn} d-block w-100`}>ثبت سفارش</Link>
            </div>

            <div className="col-6">
              <div className="d-flex flex-column align-items-end">
                <div className="d-flex gap-1">
                  جمع
                  <span>{totalQuantity}</span>
                  کالا
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className={`${styles.final_price} d-flex align-items-center gap-1 pt-1`}>
                  <span>{supposedToPay.toLocaleString()}</span>
                  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>}
    </main>
  )
}