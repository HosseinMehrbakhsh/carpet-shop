import styles from "./Products.module.css";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products_data";
import { useState } from "react";

export default function Products() {

  const productElementsArr = productsData.map(product => (product.colors.map(color => (<ProductCard key={`${product.id}-${color.colorId}`} id={product.id} title={product.title} size={product.size} color={color} price={product.price} />))));

  const [size, setSize] = useState<string[]>([]);
  const [color, setColor] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(undefined);

  function handleSizeFilter(event) {
    const sizeValue: string = event.currentTarget.value;

    setSize(prev => (
      prev.includes(sizeValue) ? prev.filter(item => item !== sizeValue) : [...prev, sizeValue]
    ));
  }

  function handleColorFilter(event) {
    const colorValue = event.currentTarget.value;

    setColor(prev => (
      prev.includes(colorValue) ? prev.filter(item => colorValue !== item) : [...prev, colorValue]
    ))

  }
  console.log(size);
  console.log(color);


  return (
    <main>
      <section className={`${styles.products_page}`} >
        <div className="container-fluid" >
          <nav aria-label="breadcrumb" className="pt-3 offset-lg-2 ps-2" >
            <ol className={`breadcrumb m-0 ${styles["breadcrumb"]}`} >
              <li className="breadcrumb-item" >
                <Link to="/" className="text-decoration-none" >صفحه اصلی</Link>
              </li>
              <li className={`breadcrumb-item active ${styles.breadcrumb_title}`} aria-current="page">فرش ها</li>
            </ol>
          </nav>
          <div className="row px-2" >

            {/*   filter   */}
            <div className={`${styles.products_filter} col-2 d-none d-lg-block`} >

              <div
                className={`${styles.product_filter_title} p-3 my-3 shadow-sm d-flex justify-content-between align-items-center flex-wrap gap-2`} >
                <span className="fw-semibold" >فیلترها</span>
                <button className={`small ${styles.filterByPriceBtn} p-1`} onclick="removeFilters()">حذف فیلترها</button>
              </div>

              <div className={`${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_size">
                <div className={`accordion-item ${styles["accordion-item"]}`} >
                  <h2 className="accordion-header" >
                    <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSize" aria-expanded="true" aria-controls="collapseSize">
                      سایز
                    </button>
                  </h2>
                  <div id="collapseSize" className="accordion-collapse collapse show"
                    data-bs-parent="#filter_size">
                    <div className="accordion-body" >
                      <ul id="filterBySize" className={`list-unstyled d-flex flex-column m-0 ${styles.filterBySize}`} >
                        <li>
                          <div className={`${styles.filter_size_link} gap-3`} >
                            <input type="checkbox" value="60 x 90" id="size_poshti" onClick={handleSizeFilter} />
                            <label htmlFor="size_poshti" className={`${styles.ltr}`} >60 x 90</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_size_link} gap-3`} >
                            <input type="checkbox" value="80 x 120" id="size_zarcharak" onClick={handleSizeFilter} />
                            <label htmlFor="size_zarcharak" className={`${styles.ltr}`} >80 x 120</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_size_link} gap-3`} >
                            <input type="checkbox" value="100 x 150" id="size_zarnim" onClick={handleSizeFilter} />
                            <label htmlFor="size_zarnim" className={`${styles.ltr}`} >100 x 150</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_size_link} gap-3`} >
                            <input type="checkbox" value="130 x 200" id="size_ghaliche" onClick={handleSizeFilter} />
                            <label htmlFor="size_ghaliche" className={`${styles.ltr}`} >130 x 200</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_size_link} gap-3`} >
                            <input type="checkbox" value="200 x 300" id="size_6metri" onClick={handleSizeFilter} />
                            <label htmlFor="size_6metri" className={`${styles.ltr}`} >200 x 300</label>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_color">
                <div className={`accordion-item ${styles["accordion-item"]}`} >
                  <h2 className="accordion-header" >
                    <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse"
                      data-bs-target="#collapseColor" aria-expanded="true"
                      aria-controls="collapseColor">
                      رنگ زمینه
                    </button>
                  </h2>
                  <div id="collapseColor" className="accordion-collapse collapse show"
                    data-bs-parent="#filter_color">
                    <div className="accordion-body" >
                      <ul className={`list-unstyled d-flex flex-column m-0 ${styles.filterByColor}`}
                        id="filterByColor">
                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="skyblue" id="sky_blue" onClick={handleColorFilter} />
                            <label htmlFor="sky_blue">آبی آسمانی</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="darkcyan" id="zangari_blue" onClick={handleColorFilter} />
                            <label htmlFor="zangari_blue">آبی زنگاری</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="navy" id="navy" onClick={handleColorFilter} />
                            <label htmlFor="navy">آبی نفتی</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="dark_blue" id="dark_blue" onClick={handleColorFilter} />
                            <label htmlFor="dark_blue">سرمه ای</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="darkslategrey" id="dark_green" onClick={handleColorFilter} />
                            <label htmlFor="dark_green">سبز سیر</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="gray" id="gray" onClick={handleColorFilter} />
                            <label htmlFor="gray">طوسی</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="black" id="black" onClick={handleColorFilter} />
                            <label htmlFor="black">مشکی</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="dark-brown" id="dark_brown" onClick={handleColorFilter} />
                            <label htmlFor="dark_brown">قهوه ای</label>
                          </div>
                        </li>

                        <li>
                          <div className={`${styles.filter_color_link} gap-3`} >
                            <input type="checkbox" value="wheat" id="wheat" onClick={handleColorFilter} />
                            <label htmlFor="wheat">کرمی</label>
                          </div>
                        </li>


                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_price">
                <div className={`accordion-item ${styles["accordion-item"]}`} >
                  <h2 className="accordion-header" >
                    <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse"
                      data-bs-target="#collapsePrice" aria-expanded="true"
                      aria-controls="collapsePrice">
                      قیمت
                    </button>
                  </h2>
                  <div id="collapsePrice" className="accordion-collapse collapse show"
                    data-bs-parent="#filter_price">
                    <div className="accordion-body" >
                      <div className="d-flex flex-column pb-4" >
                        <label htmlFor="minPrice" className={`${styles.price_label}`} >از</label>
                        <input className={`col-12 col-xl-10 mx-auto ${styles.price_number}`} type="number"
                          id="minPrice" placeholder="100,000,000" min="0" />
                      </div>

                      <div className="d-flex flex-column" >
                        <label htmlFor="maxPrice" className={`${styles.price_label}`} >تا</label>
                        <input className={`col-12 col-xl-10 mx-auto ${styles.price_number}`} type="number" id="maxPrice" placeholder="3,000,000,000" min="0" />
                      </div>

                      <button id="filterByPriceBtn" className={`${styles.filterByPriceBtn} w-100 mt-4`} >فیلتر قیمت</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* -- products  -- */}
            <div className={`${styles.products_box} col-12 col-lg-10`} >
              <div className={`${styles.products_box_header} py-3 d-flex align-items-center`} >
                <div id="sidebarFilter" className={`${styles.products_box_header_item} shadow-sm me-3 d-flex align-items-center gap-1 a d-lg-none`} onclick="showFilter()">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-funnel preview-icon"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /></svg>
                  <span>فیلتر</span>
                </div>
                <select name="sort" id="sort" className={`${styles.products_box_header_item} shadow-sm`} >
                  <option value="sort" selected>مرتب سازی</option>
                  <option value="cheap">ارزان ترین</option>
                  <option value="expensive">گران ترین</option>
                </select>
              </div>

              <div className={`${styles.products_container} w-100 pb-5 pt-2`} >
                <div className={`row ${styles.products_container_row} g-2 g-sm-4`} >

                  {/* -- products loaded here -- */}
                  {productElementsArr}

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- filter side bar for mobile -- */}
      <section className={`${styles.filterContainerSide} position-fixed d-xl-none`} >
        <div className="row" >
          <div className={`${styles.side_bar} col-10 col-sm-7 col-md-6 d-flex flex-column align-items-start position-relative ps-4`} >
            <div
              className={`col-10 ${styles.product_filter_title} p-3 my-3 shadow-sm d-flex justify-content-between align-items-center flex-wrap`} >
              <span className="fw-semibold" >فیلترها</span>
              <button className={`${styles.filterByPriceBtn}`} onclick="removeFilters() ;closeFilterSide()">حذف فیلترها</button>
            </div>

            <div className={`col-10 ${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_size">
              <div className={`accordion-item ${styles["accordion-item"]}`} >
                <h2 className="accordion-header" >
                  <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseSize" aria-expanded="true" aria-controls="collapseSize">
                    سایز
                  </button>
                </h2>
                <div id="collapseSize" className="accordion-collapse collapse show" data-bs-parent="#filter_size">
                  <div className="accordion-body" >
                    <ul id="filterBySizeSide" className={`list-unstyled d-flex flex-column m-0 ${styles.filterBySize}`} >
                      <li>
                        <div className={`${styles.filter_size_link} gap-3`} >
                          <input type="checkbox" value="60 x 90" id="size_poshti_side" />
                          <label htmlFor="size_poshti_side" className={`${styles.ltr}`} >60 x 90</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_size_link} gap-3`} >
                          <input type="checkbox" value="80 x 120" id="size_zarcharak_side" />
                          <label htmlFor="size_zarcharak_side" className={`${styles.ltr}`} >80 x 120</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_size_link} gap-3`} >
                          <input type="checkbox" value="100 x 150" id="size_zarnim_side" />
                          <label htmlFor="size_zarnim_side" className={`${styles.ltr}`} >100 x 150</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_size_link} gap-3`} >
                          <input type="checkbox" value="130 x 200" id="size_ghaliche_side" />
                          <label htmlFor="size_ghaliche_side" className={`${styles.ltr}`} >130 x 200</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_size_link} gap-3`} >
                          <input type="checkbox" value="200 x 300" id="size_6metri_side" />
                          <label htmlFor="size_6metri_side" className={`${styles.ltr}`} >200 x 300</label>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className={`col-10 ${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_color">
              <div className={`accordion-item ${styles["accordion-item"]}`} >
                <h2 className="accordion-header" >
                  <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseColor" aria-expanded="true" aria-controls="collapseColor">
                    رنگ زمینه
                  </button>
                </h2>
                <div id="collapseColor" className="accordion-collapse collapse show" data-bs-parent="#filter_color">
                  <div className="accordion-body" >
                    <ul className={`list-unstyled d-flex flex-column m-0 ${styles.filterByColor}`} id="filterByColorSide">
                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="skyblue" id="sky_blue_side" />
                          <label htmlFor="sky_blue_side">آبی آسمانی</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="darkcyan" id="zangari_blue_side" />
                          <label htmlFor="zangari_blue_side">آبی زنگاری</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="navy" id="navy_side" />
                          <label htmlFor="navy_side">آبی نفتی</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="dark_blue" id="dark_blue_side" />
                          <label htmlFor="dark_blue_side">سرمه ای</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="darkslategrey" id="dark_green_side" />
                          <label htmlFor="dark_green_side">سبز سیر</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="gray" id="gray_side" />
                          <label htmlFor="gray_side">طوسی</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="black" id="black_side" />
                          <label htmlFor="black_side">مشکی</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="dark-brown" id="dark_brown_side" />
                          <label htmlFor="dark_brown_side">قهوه ای</label>
                        </div>
                      </li>

                      <li>
                        <div className={`${styles.filter_color_link} gap-3`} >
                          <input type="checkbox" value="wheat" id="wheat_side" />
                          <label htmlFor="wheat_side">کرمی</label>
                        </div>
                      </li>


                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className={`col-10 ${styles.product_filter_item} accordion mb-3 shadow-sm`} id="filter_price">
              <div className={`accordion-item ${styles["accordion-item"]}`} >
                <h2 className="accordion-header" >
                  <button className={`accordion-button ${styles["accordion-button"]}`} type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapsePrice" aria-expanded="true" aria-controls="collapsePrice">
                    قیمت
                  </button>
                </h2>
                <div id="collapsePrice" className="accordion-collapse collapse show" data-bs-parent="#filter_price">
                  <div className="accordion-body" >
                    <div className="d-flex flex-column pb-4" >
                      <label htmlFor="minPriceSide" className={`${styles.price_label}`} >از</label>
                      <input className={`col-12 col-xl-10 mx-auto ${styles.price_number}`} type="number" id="minPriceSide" placeholder="100,000,000" min="0" />
                    </div>

                    <div className="d-flex flex-column" >
                      <label htmlFor="maxPriceSide" className={`${styles.price_label}`} >تا</label>
                      <input className={`col-12 col-xl-10 mx-auto ${styles.price_number}`} type="number" id="maxPriceSide" placeholder="3,000,000,000" min="0" />
                    </div>

                    <button id="filterByPriceBtnSide" className={`${styles.filterByPriceBtn} w-100 mt-4`} >فیلتر
                      قیمت</button>
                  </div>
                </div>
              </div>
            </div>

            <button className="btn btn-close position-absolute top-0 end-0 m-3 p-3"
              onclick="closeFilterSide()"></button>
          </div>
        </div>
      </section>
    </main>
  )
}