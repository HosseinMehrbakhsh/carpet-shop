import { Link, useSearchParams } from "react-router-dom";
import styles from "./SingleProduct.module.css";
import { useCart } from "../contexts/CartContext";
import type { Product } from "../types/product"

type propsType = {
  products: Product[];
  isLoading: boolean;
}

export default function SingleProduct({ products, isLoading }: propsType) {
  const [searchParams] = useSearchParams();
  const id = Number(searchParams.get("id"))
  const colorId = Number(searchParams.get("color"))

  const product = products.find(product => (id === product.id));
  const color = product?.product_colors.find(color => colorId === color.id);

  if (isLoading) {
    return (
      <p className={`${styles.loading} pt-5 mt-5 text-center`}>درحال دریافت محصولات...</p>
    );
  }

  if (!product || !color) {
    return (
      <div className={`${styles.not_found} container`}>
        <div className={styles.not_found_icon}>
          <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search-exclamation-point preview-icon"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 7v4" /><path d="M11 15h.01" /></svg>
        </div>

        <h4>محصول موردنظر پیدا نشد!</h4>
        <p>ممکن است محصول حذف شده باشد یا آدرس آن اشتباه باشد.</p>

        <Link to="/products" className={styles.back_to_products}>
          مشاهده فرش‌ها
        </Link>
      </div>
    );
  }

  let colorsOptionsArr = product.product_colors.map(colorItem => (
    <>
      <Link key={colorItem.id} to={`/singleProduct?id=${id}&color=${colorItem.id}`} className={`${styles.color_option_container} ${colorItem.id === colorId ? styles.color_option_active : ""}`} >
        <div className={styles.color_option} style={{ backgroundColor: colorItem.color_en }}></div>
        <span>{colorItem.color}</span>
      </Link>
    </>
  ));



  const { cart, addToCart, removeFromCart } = useCart();

  function handleAddToCart() {

    addToCart(id, colorId)

  }

  function handleRemoveFromCart() {
    removeFromCart(id, colorId)
  }

  const productQuantity = cart.find(item => item.productId === id && item.colorId === colorId)?.quantity ?? 0;

  return (
    <main className="position-relative">
      <section>
        <div className="container">
          <nav aria-label="breadcrumb" className="pt-3">
            <ol className={`breadcrumb m-0 ${styles.breadcrumb}`}>
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none">صفحه‌اصلی</Link>
              </li>
              <li className="breadcrumb-item" aria-current="page">
                <Link to="/products" className="text-decoration-none">فرش‌ها</Link>
              </li>
              <li className={`breadcrumb-item active ${styles.breadcrumb_title}`} aria-current="page">قالیچه هزارگل</li>
            </ol>
          </nav>

          {/* -- product  -- */}
          <div id="product_container"
            className={`row ${styles.is_loading} d-flex justify-content-between justify-content-lg-around py-4 g-md-0 g-4`} >
            <div className="col-12 col-md-5 col-lg-4 d-flex align-items-center justify-content-center">
              <div className={`${styles.product_img_container}`} >
                <img src={color.images[0]} className={`${styles.product_img}`} width="90%" alt={product.title} />
              </div>
            </div>

            <div className="col-11 col-sm-10 col-md-6 col-lg-5 mx-auto mx-md-0">
              <div className="d-flex flex-column h-100 justify-content-center align-items-start">
                <h3 className={`fw-normal ${styles.product_title}`} >قالیچه هزارگل مهربخش</h3>

                <div className="py-2 py-md-3">
                  سایز:
                  <span className={`${styles.ltr} ${styles.product_size} px-1`} >{product.size}</span>
                  سانتی متر
                </div>

                <div className={`${styles.color}`} >
                  <span>رنگ:</span>
                  <div className={`${styles.colors_container} pt-2 d-flex flex-nowrap gap-2`} >
                    {colorsOptionsArr}
                  </div>
                </div>

                <div className="pt-2 pt-md-4 pb-0 pb-md-3 d-flex">
                  <div className="pe-2">
                    موجودی:
                    <span className={`${styles.stock} px-1`} >{color.stock}</span>
                    عدد
                  </div>
                  <span className="badge rounded-pill text-success d-flex align-items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="green" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-check preview-icon"><path d="M18 6 7 17l-5-5" /><path d="m22 10-7.5 7.5L13 16" /></svg>                  موجود در انبار
                  </span>
                </div>


                <div className="d-none d-md-flex align-items-center gap-1">
                  <span className={`${styles.ltr} fs-4 ${styles.product_price}`} >{product.price.toLocaleString()}</span>
                  <svg className={styles.toman} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
                </div>

                {productQuantity > 0 ?
                  <div className={`d-none d-md-block col-9 col-xl-8 col-xxl-7 my-3 mx-auto mx-md-0`}>
                    <div className={styles.counting_container}>
                      <button onClick={handleAddToCart}>+</button>
                      <span>{productQuantity}</span>
                      <button onClick={handleRemoveFromCart}>-</button>
                    </div>
                  </div>
                  :
                  <button onClick={handleAddToCart} className={`${styles.add_cart_btn} d-none d-md-flex col-9 col-xl-8 col-xxl-7 my-3 align-items-center justify-content-start mx-auto mx-md-0`} >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" /></svg>
                    <span>افزودن به سبد خرید</span>
                  </button>
                }

                <a href="#" className={`${styles.add_wishlist_btn} d-none d-md-block col-9 col-xl-8 col-xxl-7 d-flex align-items-center justify-content-start mx-auto mx-md-0`} >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>
                  <span>افزودن به علاقه مندی ها</span>
                </a>

              </div>
            </div>
          </div>

          {/* -- tab  -- */}
          <div className={`${styles.tab_container} col-12 col-md-11 col-lg-9 mx-auto mt-0 mt-md-3 mb-5`} >
            <ul className={`nav nav-tabs ${styles.detail_tab} justify-content-start`} id="myTab" role="tablist">
              <li className="nav-item col-6 col-sm-3" role="presentation">
                <button className={`nav-link active ${styles.nav_btn} w-100 py-3 px-4 fs-5`}
                  id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button"
                  role="tab" aria-controls="profile-tab-pane" aria-selected="false">توضیحات</button>
              </li>
              <li className="nav-item col-6 col-sm-3" role="presentation">
                <button className={`nav-link ${styles.nav_btn} w-100 py-3 px-4 fs-5`} id="contact-tab"
                  data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab"
                  aria-controls="contact-tab-pane" aria-selected="false">مشخصات</button>
              </li>
            </ul>
            <div className="tab-content" id="myTabContent">
              <div className={`tab-pane fade show active p-4 lh-lg ${styles.tab_detail}`} id="profile-tab-pane"
                role="tabpanel" aria-labelledby="profile-tab" tabIndex={0}>
                {product.description}
              </div>
              <div className={`tab-pane fade p-4 lh-lg ${styles.tab_detail}`} id="contact-tab-pane" role="tabpanel"
                aria-labelledby="contact-tab" tabIndex={0}>
                {product.specification}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.order_responsive} py-2 d-block d-md-none`}>
        <div className="container">
          <div className={`row d-flex align-items-center`}>

            <div className="col-7">
              {productQuantity > 0 ?
                <div className={styles.counting_container}>
                  <button onClick={handleAddToCart}>+</button>
                  <span>{productQuantity}</span>
                  <button onClick={handleRemoveFromCart}>-</button>
                </div>
                :
                <button onClick={handleAddToCart} className={`${styles.add_cart_btn} w-100 d-flex align-items-center justify-content-center`} >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" /></svg>
                  <span>افزودن به سبد خرید</span>
                </button>
              }
            </div>

            <div className="col-5">
              <div className="d-flex flex-column align-items-end">
                <div className={`${styles.product_price} d-flex align-items-center gap-1 pt-1`}>
                  <span>{product.price.toLocaleString()}</span>
                  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M86 479l-1 1v225c0 48 10 83 28 104 19 21 51 32 95 32l22 0c20 0 37-5 50-14 15-9 24-26 30-50h2c-1 1-1 2-1 3v4c0 19 9 34 25 45 17 11 41 17 71 17 7 0 14 0 22-1 8-1 16-2 25-3l23-19c4-15 6-29 8-43 1-14 2-27 2-39 0-42-9-74-27-97-18-22-44-34-77-34-27 0-50 9-68 25-18 16-29 38-34 66l-1 7c-7 31-23 47-49 47l-23 0c-17 0-30-4-36-12-7-8-10-23-10-43v-181c-17-4-32-10-47-18l0 0c-11-7-20-14-29-22zM355 696c6-6 15-9 27-9 13 0 22 5 29 14 7 10 11 25 11 45 0 3-1 6-1 10 0 2 0 6 0 9-7 1-13 1-18 1-17 0-31-4-42-11-10-8-16-19-16-33 0-11 4-20 10-26zM947 711v-121h-77l3 110c0 15-3 25-9 30-6 5-17 7-33 7l-78 0c-1-34-7-61-16-82-10-21-22-37-37-47-15-10-33-15-52-15-18 0-35 5-51 15-16 9-29 23-40 42-9 18-14 41-14 67 0 35 9 61 28 80 19 18 44 26 76 26h34c-6 11-14 18-24 24-10 6-24 10-42 13l-7 1c-12 2-27 4-44 6l-22 2-5 7 15 75c60-1 105-13 136-34 30-21 50-52 59-94h81c41 0 72-9 90-28 20-19 29-47 29-84zM620 679c8-6 17-10 27-10 25 0 38 26 41 79h-38c-27 0-41-12-41-36 0-15 3-26 11-33zM754 531h145l6-5v-61h-151v66zM422 141l10 101c4 47 0 88-13 122-12 34-32 60-60 78-27 18-56 27-96 27 17 0-35 0-35 0-36 0-65-6-87-19-21-12-37-29-46-51-9-21-14-45-14-72 0-21 2-43 7-66 4-24 9-47 16-69h69v5c-5 21-9 41-12 60s-6 37-6 52c0 23 6 41 17 54 11 14 31 20 59 20l7 0c14 0 41 0 29 0 32 0 53-11 70-33 17-22 24-52 20-90l-12-119h77zM290 73v67l-5 5h-74v-72h79z' /></svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}