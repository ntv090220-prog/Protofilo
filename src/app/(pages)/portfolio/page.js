
"use client";
import Banner from "@/app/components/Banner";
import Header from "@/app/components/Header";
import useStore from "@/app/zustand/Store";
import { useEffect, useState } from "react";
import AOS from "aos";
import AboutInfo from "@/app/components/AboutInfo";
import Technology from "@/app/components/Technology";
import ProjectList from "@/app/components/ProjectList";
const PortfolioPage = () => {

    const actived = useStore((state) => (state.actived));
    const [show, setShow] = useState(true)
    useEffect(() => {
        AOS.refresh();
    }, []);

    useEffect(() => {
        if (actived) {
            const timer = setTimeout(() => {
                setShow(false)
            }, 300)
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
        </div>
    )
}

export default PortfolioPage