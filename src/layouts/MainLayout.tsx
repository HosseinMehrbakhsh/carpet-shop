import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import { Outlet } from "react-router-dom";
import MobileBottomNav from "../components/MobileBottomNav";

export default function MainLayout() {

    return (
        <>
            <Header />

            <Outlet />

            <ContactUs />
            <Footer />

            <MobileBottomNav />
        </>
    )
}