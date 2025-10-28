
"use client";
import Banner from "@/app/components/Banner";
import Header from "@/app/components/Header";
import useStore from "@/app/zustand/Store";
import { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { motion } from "framer-motion";

const PortfolioPage = () => {

    const actived = useStore((state) => (state.actived));
    const [show, setShow] = useState(true)


    useEffect(() => {
        if (actived) {
            const timer = setTimeout(() => {
                setShow(false)
            }, 300)
            return () => clearTimeout(timer)
        }


    }, [actived])

    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };

    return (
        <div className={`start ${show === false ? "success" : ""} `}>
            <Header />
            <Banner />
            <section className="py-[var(--gap-2)]">
                <div className="container">
                    <div className="flex flex-col gap-y-[var(--gap-1)]">
                        <motion.h2
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-[5rem] font-extrabold cl-text-gra text-center uppercase"
                        >
                            About
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut",delay:0.6 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-[1.4rem] text-center text-white max-w-[80%] mx-auto"
                        >
                            I have more than 2 years of experience in Frontend programming. My job is to build standard websites according to design and functions according to requirements, user-friendly and vivid with beautiful modern effects and SEO optimization and good performance.
                        </motion.p>
                        <div className="d-wrap">
                            <div className="d-item w-[50%] h-[50rem]">

                            </div>
                            <div className="d-item w-full flex-1 h-[50rem]">
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PortfolioPage