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

  const colorsOptionsArr = product.product_colors.map(colorItem => <Link key={colorItem.id} to={`/singleProduct?id=${id}&color=${colorItem.id}`} className={`${styles.color_option} ${colorItem.id === colorId ? styles.color_option_active : ""}`} style={{ backgroundColor: colorItem.color_en }}></Link>)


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

                <div className="py-3">سایز:
                  <span className={`${styles.ltr} ${styles.product_size}`} >{product.size}</span>
                </div>

                <div className={`${styles.color}`} >
                  <span>رنگ:</span>
                  <div className={`${styles.colors_container} pt-2 d-flex flex-nowrap flex-lg-wrap gap-2`} >
                    {colorsOptionsArr}
                  </div>
                </div>

                <div className="pt-4 pb-1">
                  موجودی:
                  <span className={`${styles.stock}`} >{color.stock}</span>
                  عدد
                </div>

                <span className="badge rounded-pill text-success d-flex align-items-center gap-1 pb-3">
                  <i className="bi bi-check2-all d-flex align-items-center"></i>
                  موجود در انبار
                </span>

                <div>
                  <span className={`${styles.ltr} fs-4 ${styles.product_price}`} >{product.price.toLocaleString()}</span>
                  تومان
                </div>

                {productQuantity > 0 ?
                  <div className={`${styles.counting_container} my-3`}>
                    <button onClick={handleAddToCart}>+</button>
                    <span>{productQuantity}</span>
                    <button onClick={handleRemoveFromCart}>-</button>
                  </div>
                  :
                  <button onClick={handleAddToCart} className={`${styles.add_cart_btn} col-9 col-xl-8 col-xxl-7 my-3 d-flex align-items-center justify-content-start mx-auto mx-md-0`} >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" /></svg>
                    <span>افزودن به سبد خرید</span>
                  </button>
                }

                <a href="#" className={`${styles.add_wishlist_btn} col-9 col-xl-8 col-xxl-7 d-flex align-items-center justify-content-start mx-auto mx-md-0`} >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="col-2 col-sm-4 col-md-3 col-lg-4 lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>
                  <span>افزودن به علاقه مندی ها</span>
                </a>

              </div>
            </div>
          </div>

          {/* -- tab  -- */}
          <div className={`${styles.tab_container} col-12 col-md-11 col-lg-9 mx-auto mt-3 mb-5`} >
            <ul className={`nav nav-tabs ${styles.detail_tab} justify-content-start`} id="myTab" role="tablist">
              <li className="nav-item col-6 col-sm-3" role="presentation">
                <button className={`nav-link active ${styles.nav_btn} w-100 py-3 px-4 fs-5 ${styles.text_color_brown}`}
                  id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button"
                  role="tab" aria-controls="profile-tab-pane" aria-selected="false">توضیحات</button>
              </li>
              <li className="nav-item col-6 col-sm-3" role="presentation">
                <button className={`nav-link ${styles.nav_btn} w-100 py-3 px-4 fs-5 ${styles.text_color_brown}`} id="contact-tab"
                  data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab"
                  aria-controls="contact-tab-pane" aria-selected="false">مشخصات</button>
              </li>
            </ul>
            <div className="tab-content" id="myTabContent">
              <div className={`tab-pane fade show active p-4 lh-lg ${styles.tab_detail}`} id="profile-tab-pane"
                role="tabpanel" aria-labelledby="profile-tab" tabIndex={0}>Lorem ipsum dolor, sit amet
                consectetur adipisicing elit. Voluptatibus sint reiciendis sapiente, accusamus facilis
                rerum, blanditiis voluptatem est nulla dignissimos obcaecati vel? Dolores animi, dolorum
                eaque tempora esse unde hic.</div>
              <div className={`tab-pane fade p-4 lh-lg ${styles.tab_detail}`} id="contact-tab-pane" role="tabpanel"
                aria-labelledby="contact-tab" tabIndex={0}>Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Est sit eos voluptatibus soluta quae iusto non ea impedit facilis dicta
                ducimus at, deleniti aliquid quam. Nemo atque possimus rerum odio.</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}