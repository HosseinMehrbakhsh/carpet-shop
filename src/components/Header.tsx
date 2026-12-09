import styles from "./Header.module.css";
import logo from "../assets/logo.webp"
import { Link } from "react-router-dom";

export default function Header() {
    function showSidebar(){
        return
    }

    return (
        <nav className="px-1 px-sm-3 px-md-4 py-2 py-lg-3">
            <div className="container-fluid">
                <div className="row d-flex align-items-center justify-content-between">

                    <div className={`col-1 d-lg-none ${styles.side_btn}`} onClick={showSidebar}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-text-align-justify preview-icon"><path d="M3 5h18"/><path d="M3 12h18"/><path d="M3 19h18"/></svg>
                    </div>

                    <div className="col-7 col-sm-7 col-md-5 col-lg-3 col-xl-2">
                        {/* logo and brand name */}
                        <div className="d-flex align-items-center justify-content-start justify-content-sm-center justify-content-xl-start">
                            <div className={styles.logo}>
                                <img src={logo} width="60px" alt="لوگوی فرش مهربخش" />
                            </div>

                            <div className={`${styles.brand_name} ps-1 ps-sm-2 d-flex flex-column align-items-center`}>
                                <h1 className={`${styles.brand_name_title} mb-sm-1`}>مهربخش</h1>
                                <h1 className={`${styles.brand_name_desc} small fw-semibold m-0`}>فرش دستباف ابریشم قم</h1>
                            </div>
                        </div>
                    </div>

                    {/*nav links*/}
                    <div className="col-lg-6 col-xl-5 d-none d-lg-block">
                        <ul className="list-unstyled nav justify-content-center justify-content-xl-end">
                            <li className="nav-item">
                                <Link to="/" className={`${styles.links} nav-link fs-5 ${styles.active}`}>صفحه‌اصلی</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/products" className={`${styles.links} nav-link fs-5`}>فرش‌ها</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="#about_us" className={`${styles.links} nav-link fs-5`}>درباره‌ما</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="#contact_us" className={`${styles.links} nav-link fs-5`}>تماس با ما</Link>
                            </li>
                        </ul>
                    </div>

                    {/* search box */}
                    <div className="col-4 d-none d-xl-block">
                        <form className={`${styles.search_box} input-group d-flex justify-content-end`}>
                            <input type="search" className={styles.search_input} placeholder="جستجو.." />
                            <button type="submit" className={`btn btn-light ${styles.search_btn}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search preview-icon"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                            </button>
                        </form>
                    </div>

                    {/* wishlist and profile */}
                    <div className="col-4 col-md-2 col-lg-2 col-xl-1 position-relative">
                        <ul className="list-unstyled d-flex align-items-center m-0 gap-1 gap-sm-2 justify-content-end ">
                            <li>
                                <Link to="" className={`${styles.search_icon} ${styles.extra_navlinks} d-block d-xl-none p-1 p-sm-2`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search preview-icon"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
                                </Link>
                            </li>
                            <li>
                                <Link to="" className={`${styles.extra_navlinks} d-block p-1 p-sm-2`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                </Link>
                            </li>
                            <li>
                                <Link to="/wishlist" className={`${styles.extra_navlinks} d-block p-1 p-sm-2`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></svg>
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </nav>
    )
}