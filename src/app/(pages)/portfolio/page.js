
"use client";
import Banner from "@/app/components/Banner";
import Header from "@/app/components/Header";
import useStore from "@/app/zustand/Store";
import { useEffect, useState } from "react";
import AboutInfo from "@/app/components/AboutInfo";
import Technology from "@/app/components/Technology";
import ProjectList from "@/app/components/ProjectList";
import Footer from "@/app/components/Footer";
import Info from "@/app/components/Info";
import ScrollTop from "@/app/components/ScrollTop";
const PortfolioPage = () => {

    const actived = useStore((state) => (state.actived));
    const [show, setShow] = useState(true)
    useEffect(() => {
        if (actived) {
            const timer = setTimeout(() => {
                setShow(false)
            }, 200)
            return () => clearTimeout(timer)
        }


    }, [actived])


    return (
        <div className={`start ${show === false ? "success" : ""} `}>
            <Header />
            <Banner />
            <Technology />
            <AboutInfo />
            <ProjectList />
            <Info />
            <Footer />
            <ScrollTop />
        </div>
    )
}

export default PortfolioPage