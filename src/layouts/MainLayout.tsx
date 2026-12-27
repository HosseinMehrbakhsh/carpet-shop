import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import { Outlet } from "react-router-dom";

export default function MainLayout() {

    return (
        <>
            <Header />

            <Outlet />

            <ContactUs />
            <Footer />
        </>
    )
}