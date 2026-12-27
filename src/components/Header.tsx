import styles from "./Header.module.css";
import logo from "../assets/logo.webp"
import { Link } from "react-router-dom";
import MiniNav from "./MiniNav";

export default function Header() {

    return (
        <>
            <header className="px-1 px-sm-3 px-md-4 py-2 py-lg-3">
                <div className="container-fluid">
                    <div className="row d-flex align-items-center justify-content-between">

                        <div className="col-4 col-sm-5 col-md-4 col-lg-3 col-xl-2 pe-0">
                            {/* logo and brand name */}
                            <div className="d-flex align-items-center justify-content-start">
                                <div className={styles.logo}>
                                    <img src={logo} width="60px" alt="لوگوی فرش مهربخش" />
                                </div>

                                <div className={`${styles.brand_name} ps-1 ps-sm-2 d-flex flex-column align-items-center`}>
                                    <h1 className={`${styles.brand_name_title} mb-sm-1`}>مهربخش</h1>
                                    <h1 className={`${styles.brand_name_desc} small fw-semibold m-0 d-none d-sm-block`}>فرش دستباف ابریشم قم</h1>
                                </div>
                            </div>
                        </div>

                        {/*nav links*/}
                        <div className="col-xl-5 d-none d-xl-block">
                            <ul className="list-unstyled nav justify-content-center justify-content-xl-end">
                                <li className="nav-item">
                                    <Link to="/" className={`${styles.links} nav-link fs-5`}>صفحه‌اصلی</Link>
                                </li>

                                <li className="nav-item">
                                    <Link to="/products" className={`${styles.links} nav-link fs-5`}>فرش‌ها</Link>
                                </li>

                                <li className="nav-item">
                                    <a href="#about_us" className={`${styles.links} nav-link fs-5`}>درباره‌ما</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#contact_us" className={`${styles.links} nav-link fs-5`}>تماس با ما</a>
                                </li>
                            </ul>
                        </div>

                        {/* search box */}
                        <div className="col-7 col-sm-7 col-md-8 col-lg-9 col-xl-4 ps-0 pe-1">
                            <form className={`${styles.search_box} input-group d-flex justify-content-end flex-nowrap`}>
                                <input type="search" className={styles.search_input} placeholder="جستجو.." />
                                <button type="submit" className={`btn btn-light ${styles.search_btn}`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search preview-icon"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                                </button>
                            </form>
                        </div>

                        {/*shoping cart and profile */}
                        <div className="col-xl-1 d-none d-xl-block position-relative">
                            <ul className="list-unstyled d-flex align-items-center m-0 gap-1 gap-sm-2 justify-content-end ">
                                <li>
                                    <Link to="/" className={`${styles.extra_navlinks} d-block p-1 p-sm-2`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/cart" className={`${styles.extra_navlinks} d-block p-1 p-sm-2`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" /></svg>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </header>

            <MiniNav />
        </>
    )
}