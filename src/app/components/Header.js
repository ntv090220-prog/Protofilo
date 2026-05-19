"use client"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export const listNavs = [
    {
        label: "About",
        href: "#about",
    },
    {
        label: "Project",
        href: "#project",
    },
    {
        label: "Information",
        href: "#information",
    },
]

const Header = () => {

    const [hash, setHash] = useState("");


     const handleChangeHash = (e) => {
        e.preventDefault()

        const hashValue = e.currentTarget.getAttribute("href");

        window.location.hash = hashValue;

        setHash(hashValue);
    }



    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll("section");
            let currentHash = "";

            sections.forEach((section) => {
                const top = window.scrollY;

                const offsetTopSection = section.offsetTop;

                const heightSection = section.offsetHeight;

                const id = section.getAttribute("id");

                const header = document.querySelector("header").clientHeight


                if (top >= offsetTopSection - header && top < offsetTopSection + heightSection) {
                    currentHash = id

                }
            })

            setHash(currentHash)
        }

        handleScroll();


        window.addEventListener("scroll", handleScroll);


        return () => {
            window.removeEventListener("scroll", handleScroll)
        }

    }, [])

    return (
        <>
            <header className="h-[var(--hd)] fixed w-full top-0 left-0 z-10 bg-[#05070F]/80 backdrop-blur-lg" >
                <span className="absolute w-full h-[0.1rem] bg-gra block bottom-0 left-0 z-20"></span>
                <div className="container h-full">
                    <div className="flex h-full gap-[var(--gap-2)] justify-between">
                        <Link className="flex-shrink-0 md:max-w-[10rem] sm:max-w-[9rem] max-w-[7rem]  w-full h-auto overflow-hidden md:relative md:top-0 md:left-0 md:translate-0 absolute top-1/2 left-1/2 -translate-1/2" href="/">
                            <Image src="/logoV.png" alt="logo" width={100} height={100} className="w-full h-full object-cover transition ease-linear duration-300 lg:hover:scale-[0.9] " />
                        </Link>

                        <ul className="-mx-6 md:flex hidden">
                            {
                                listNavs.map((item, index) => (
                                    <li className="h-full" key={index}>
                                        <Link onClick={(e) => { handleChangeHash(e) }} data-label={item.label} className={`link-nav h-full flex items-center justify-center lg:text-4xl text-3xl font-medium uppercase px-6 relative text-transparent ${"#" + hash === item.href ? "actived" : ""} `} href={item.href}>{item.label} </Link>
                                    </li>
                                ))
                            }

                        </ul>

                        <Link href="tel:0927110910" className="btn my-auto md:flex! hidden! flex-shrink-0">
                            <span className="btn-text">Contact</span>
                        </Link>
                    </div>
                </div>
            </header>
        </>


    )
}

export default Header