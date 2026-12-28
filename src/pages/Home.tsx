import { Link } from "react-router-dom"
import styles from "./Home.module.css"
import aboutUsImg from "../assets/about-us.webp"
import SelectSizeImg from "../assets/select-size.webp"
import specialCarpetFeature1 from "../assets/special-carpet-feature1.webp"
import specialCarpetFeature2 from "../assets/special-carpet-feature2.webp"
import specialCarpetFeature3 from "../assets/special-carpet-feature3.webp"
import specialCarpetFeature4 from "../assets/special-carpet-feature4.webp"
import bgTexture from "../assets/footer_background.webp"
import ProductCard from "../components/ProductCard"
import type { Product } from "../types/product"
// import ImageUploader from "../components/ImageUploader"

type propsType = {
    products: Product[];
    isLoading: boolean;
}

export default function Home({ products, isLoading }: propsType) {
    const specialProducts = products.filter(product => product.product_colors.some(color => color.special));

    const specialProductsList = specialProducts.map(product => {
        const specialColor = product.product_colors.find(color => color.special)!;

        return (
            <ProductCard
                key={product.id} id={product.id} title={product.title} size={product.size} product_color={specialColor} price={product.price}
            />
        );
    })


    return (
        <main>
            {/* -- hero -- */}
            <section className={`${styles.hero} position-relative`}>
                <div className="container-fluid h-100">
                    <div className="row h-100 d-flex align-items-center justify-content-start pt-md-0">
                        <div className={`${styles.hero_content} col-8 col-sm-5 col-md-5 col-xl-5 px-2 px-md-5 d-flex flex-column align-items-center justify-content-center `}>
                            <h1 className={`col-xl-11 ${styles.hero_title} m-0 fw-bold col-9 col-sm-11 col-md-12`}>فرش دستباف ابریشم قم</h1>
                            <div className="line my-3 my-xl-4"></div>
                            <span className={`d-block fs-5 fw-semibold ${styles.hero_title2}`}>هنر اصیل ایرانی</span>
                            <p className="fw-semibold my-2 col-9 col-xl-9">مجموعه ای از فرش های دستباف ابریشم قم با طرح‌ها و رنگ‌های متنوع و اصیل</p>
                            <Link to="/products" className={`secondary_btn ${styles.hero_btn} shadow mt-1 mt-xl-2`}>
                                <span> مشاهده فرش‌ها</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* -- about us -- */}
            <section id="about_us" className="about_us py-4 py-sm-5 py-xl-5 my-0 my-md-2">
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-6 order-2 order-md-1">
                            <div className="col-10 col-md-9 col-lg-8 col-xl-7 col-xxl-6 h-100 d-flex flex-column align-items-center justify-content-center about_text_box mx-auto mx-md-0 mx-lg-auto">
                                <span className={`h2 ${styles.about_us_title}`}>درباره مهربخش</span>
                                <div className={`line my-3 ${styles.about_us_line}`}></div>
                                <p className={`${styles.about_us_p} text-center lh-lg py-2 m-0 mb-md-2`}>فرش مهربخش حاصل عشق و دقت در هنر فرش‌بافی با استفاده از بهترین ابریشم و مواد اولیه مرغوب توسط استادکاران کارآزموده قم می باشد.</p>
                                <div>
                                    <a href="" className={`outline_secondary_btn ${styles.about_us_btn}`}>
                                        <span>بیشتر بدانید</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-9 col-md-6 col-xl-5 order-1 order-md-2 mb-3 mb-sm-4 mb-md-0 mx-auto">
                            <img src={aboutUsImg} className={`${styles.about_us_img} shadow`} width="100%" alt="تصویر درباره‌ما" />
                        </div>
                    </div>
                </div>
            </section>


            {/* -- select by size -- */}
            <section className={`${styles.select_size}`}>
                <div className="container">
                    <div className={`${styles.select_size_container} py-2 py-md-4 d-flex flex-column align-items-center justify-content-center`}>
                        <div className={styles.select_size_head}>
                            <div className="h4">انتخاب براساس سایز</div>
                            <div className="line mx-auto my-lg-3 mt-3 mb-0"></div>
                        </div>

                        <div className={`${styles.select_size_items} d-flex gap-1 gap-sm-2 gap-lg-3 pt-3 pt-lg-1 pb-2 pb-lg-0 justify-content-start justify-content-md-center flex-nowrap`}>

                            <Link to="/products?size=200 x 300" className={`${styles.select_size_item} shadow-sm px-2 px-sm-3 pb-1 pb-sm-2 pb-xl-3 pt-2 pt-sm-3 pt-xl-4 d-flex flex-column align-items-center justify-content-center `}>
                                <div className="d-flex justify-content-center align-items-center">
                                    <img src={SelectSizeImg} width="50%" alt="فرش" />
                                </div>
                                <div className="d-flex flex-column align-items-center">
                                    <span
                                        className={`${styles.select_size_item_title} d-block py-1 mt-1 mt-sm-2 mt-lg-3 fw-semibold `}>6
                                        متری</span>
                                    <span
                                        className={`${styles.select_size_item_size} d-flex align-items-center m-0 p-0 fs-5 fw-semibold`}>300
                                        × 200</span>
                                </div>
                            </Link>


                            <Link to="/products?size=130 x 200"
                                className={`px-2 px-sm-3 pb-1 pb-sm-2 pb-xl-3 pt-2 pt-sm-3 pt-xl-4 ${styles.select_size_item} shadow-sm d-flex flex-column align-items-center justify-content-center`}>
                                <div className="d-flex justify-content-center align-items-center">
                                    <img src={SelectSizeImg} width="50%" alt="فرش" />
                                </div>
                                <div className="d-flex flex-column align-items-center">
                                    <span
                                        className={`${styles.select_size_item_title} d-block py-1 mt-1 mt-sm-2 mt-lg-3 fw-semibold `}>قالیچه</span>
                                    <span
                                        className={`${styles.select_size_item_size} d-flex align-items-center m-0 p-0 fs-5 fw-semibold`}>200
                                        × 130</span>
                                </div>
                            </Link>

                            <Link to="/products?size=100 x 150"
                                className={`px-2 px-sm-3 pb-1 pb-sm-2 pb-xl-3 pt-2 pt-sm-3 pt-xl-4 ${styles.select_size_item} shadow-sm d-flex flex-column align-items-center justify-content-center`}>
                                <div className="d-flex justify-content-center align-items-center">
                                    <img src={SelectSizeImg} width="50%" alt="فرش" />
                                </div>
                                <div className="d-flex flex-column align-items-center">
                                    <span
                                        className={`${styles.select_size_item_title} d-block py-1 mt-1 mt-sm-2 mt-lg-3 fw-semibold `}>ذرع
                                        و نیم</span>
                                    <span
                                        className={`${styles.select_size_item_size} d-flex align-items-center m-0 p-0 fs-5 fw-semibold`}>150
                                        × 100</span>
                                </div>
                            </Link>

                            <Link to="/products?size=80 x 120"
                                className={`px-2 px-sm-3 pb-1 pb-sm-2 pb-xl-3 pt-2 pt-sm-3 pt-xl-4 ${styles.select_size_item} shadow-sm d-flex flex-column align-items-center justify-content-center`}>
                                <div className="d-flex justify-content-center align-items-center">
                                    <img src={SelectSizeImg} width="50%" alt="فرش" />
                                </div>
                                <div className="d-flex flex-column align-items-center">
                                    <span
                                        className={`${styles.select_size_item_title} d-block py-1 mt-1 mt-sm-2 mt-lg-3 fw-semibold `}>ذرع
                                        و چارک</span>
                                    <span
                                        className={`${styles.select_size_item_size} d-flex align-items-center m-0 p-0 fs-5 fw-semibold`}>120
                                        × 80</span>
                                </div>
                            </Link>

                            <Link to="/products?size=60 x 90"
                                className={`px-2 px-sm-3 pb-1 pb-sm-2 pb-xl-3 pt-2 pt-sm-3 pt-xl-4 ${styles.select_size_item} shadow-sm d-flex flex-column align-items-center justify-content-center`}>
                                <div className="d-flex justify-content-center align-items-center">
                                    <img src={SelectSizeImg} width="50%" alt="فرش" />
                                </div>
                                <div className="d-flex flex-column align-items-center">
                                    <span
                                        className={`${styles.select_size_item_title} d-block py-1 mt-1 mt-sm-2 mt-lg-3 fw-semibold `}>پشتی</span>
                                    <span
                                        className={`${styles.select_size_item_size} d-flex align-items-center m-0 p-0 fs-5 fw-semibold`}>90
                                        × 60</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* -- special Products -- */}
            <section className="special_products py-4 py-md-5 my-lg-2">
                <div className="container">
                    <div className="d-flex flex-column align-items-center justify-content-center">
                        {/* -- special products header -- */}
                        <div>
                            <div className="h4">فرش های منتخب</div>
                            <div className="line mx-auto mt-3 mb-2"></div>
                        </div>

                        {/* -- special product items -- */}
                        <div className="products_container w-100 mt-2">
                            <div className={`row ${styles.special_products_row} d-flex flex-nowrap overflow-x-auto pb-2 g-2 g-md-4`}>
                                { /* special products load here   */}
                                {
                                    isLoading ?
                                        <p className={`${styles.loading} pt-5 mt-5 text-center`}>درحال دریافت محصولات...</p>
                                        :
                                        specialProductsList
                                }

                            </div>
                        </div>

                        <Link to="/products" className="outline_secondary_btn my-2 my-sm-4 shadow-sm px-3">
                            <span className="small"> مشاهده همه فرش‌ها</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg>
                        </Link>

                        {/*  saling features */}
                        <div className={`${styles.saling_features} w-100 my-2 my-md-3`}>
                            <div className="row">
                                <div className={`col-3 ${styles.saling_feature_col} my-2 my-sm-3 my-lg-4`}>
                                    <div
                                        className={`${styles.saling_feature} d-flex flex-column justify-content-center align-items-center`}>
                                        <img src={specialCarpetFeature1} height="70px" alt="ویژگی خرید از مهربخش" />
                                        <span className={`${styles.saling_feature_title} fw-semibold pt-3`}>دستباف قم</span>
                                        <span className={`${styles.saling_feature_detail} pt-1 small`}>هنر اصیل و ماندگار</span>
                                    </div>
                                </div>

                                <div className={`col-3 ${styles.saling_feature_col} my-2 my-sm-3 my-lg-4`}>
                                    <div
                                        className={`${styles.saling_feature} d-flex flex-column justify-content-center align-items-center`}>
                                        <img src={specialCarpetFeature2} height="70px" alt="ویژگی خرید از مهربخش" />
                                        <span className={`${styles.saling_feature_title} fw-semibold pt-3`}>کیفیت ممتاز</span>
                                        <span className={`${styles.saling_feature_detail} pt-1 small`}>بهترین مواد اولیه</span>
                                    </div>
                                </div>

                                <div className={`col-3 ${styles.saling_feature_col} my-2 my-sm-3 my-lg-4`}>
                                    <div
                                        className={`${styles.saling_feature} d-flex flex-column justify-content-center align-items-center`}>
                                        <img src={specialCarpetFeature3} height="70px" alt="ویژگی خرید از مهربخش" />
                                        <span className={`${styles.saling_feature_title} fw-semibold pt-3`}>ضمانت اصل بودن</span>
                                        <span className={`${styles.saling_feature_detail} pt-1 small`}>تضمین اصالت کالا</span>
                                    </div>
                                </div>

                                <div className={`col-3 ${styles.saling_feature_col} my-2 my-sm-3 my-lg-4`}>
                                    <div
                                        className={`${styles.saling_feature} d-flex flex-column justify-content-center align-items-center`}>
                                        <img src={specialCarpetFeature4} height="70px" alt="ویژگی خرید از مهربخش" />
                                        <span className={`${styles.saling_feature_title} fw-semibold pt-3`}>ارسال مطمئن</span>
                                        <span className={`${styles.saling_feature_detail} pt-1 small`}>بسته بندی استاندارد</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*  CTA  */}
                        <div
                            className={`${styles.cta} px-4 px-lg-0 mt-2 mt-md-4 py-3 d-flex justify-content-center align-items-center gap-0 gap-sm-2 gap-md-2 gap-lg-0 position-relative`}>
                            <div
                                className="col-9 col-sm-7 col-md-8 col-lg-7 col-xl-6 d-flex flex-column align-items-center justify-content-center">
                                <span className={`${styles.cta_title} fs-5 fw-semibold`}>فرش مورد نظر خود را پیدا کردید؟</span>
                                <span className={`${styles.cta_detail} col-10 col-sm-11 col-lg-12 small fw-semibold py-2 mb-2 mb-lg-3 text-center`}>
                                    برای دریافت اطلاعات بیشتر درباره فرش و نحوه خرید، با ما در تماس باشید.
                                </span>
                                <a href="#contact_us" className={`${styles.cta_btn} secondary_btn shadow-sm`}>
                                    <span className="small">تماس با ما</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg>
                                </a>
                            </div>

                            <div className={styles.phone_icon}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone preview-icon"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></svg>
                            </div>

                            {/* background texture */}
                            <div className={`${styles.cta_background_container1} position-absolute top-50 end-0 translate-middle-y`}>
                                <img src={bgTexture} className={`${styles.cta_background1}`} width="200px" alt="" />
                            </div>
                            <div className={`${styles.cta_background_container2} position-absolute top-50 start-0 translate-middle-y`}>
                                <img src={bgTexture} className={`${styles.cta_background2}`} width="200px" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <ImageUploader colorId={9} /> */}
        </main>
    )
}
