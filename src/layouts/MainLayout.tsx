import type { ReactNode } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ContactUs from "../components/ContactUs"

export default function MainLayout({ children }: { children: ReactNode }) {

    return (
        <>
            <Header />

            {children}

            <ContactUs />
            <Footer />
        </>
    )
}