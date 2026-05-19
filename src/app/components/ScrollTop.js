import Image from "next/image"
import Link from "next/link";
import { useEffect, useState } from "react"
import { listNavs } from "./Header";


const ScrollTop = () => {
    const [showScroll, setShowScroll] = useState(false);


    const [hash, setHash] = useState("");


    const handleChangeHash = (e) => {
        e.preventDefault()
        const hashValue = e.currentTarget.getAttribute("href");
        window.location.hash = hashValue;
        setHash(hashValue);
    }

    useEffect(() => {
        const handleScroll = () => {
            const footer =
                document.querySelector("footer");

            if (!footer) return;

            const footerTop =
                footer.getBoundingClientRect().top;

            const windowHeight =
                window.innerHeight;


            if (window.scrollY > 0 && windowHeight < footerTop) {
                setShowScroll(true)
            } else {
                setShowScroll(false)
            }
        }
        window.addEventListener("scroll", handleScroll)

        handleScroll();

        const handleScroll2 = () => {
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

        handleScroll2();

        window.addEventListener("scroll", handleScroll);


        return () => {
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("scroll", handleScroll2)
        }

        

    }, [])

    useEffect(() => {
        

    }, [])




    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }





    return (
        <>
            <ul className={`flex flex-col gap-y-[var(--gap-1)] fixed right-[1.6rem] md:bottom-[1.6rem] bottom-[7rem] transition-all z-10 ${showScroll ? "opacity-100" : "opacity-0"} `}>
                <li className="md:hidden block">
                    <Link href="tel:0927110910" className={`w-[4rem] h-[4rem] rounded-full flex justify-center items-center bg-gra z-10 cursor-pointer duration-300 transition-all lg:hover:scale-[1.1] `}>
                        <Image src="/phoneTop.png" alt="icon" width={100} height={100} className="w-[1.6rem] h-[1.6rem] object-cover" />
                    </Link>
                </li>
                <li>
                    <span onClick={handleScrollToTop} className={`w-[4rem] h-[4rem] rounded-full flex justify-center items-center bg-gra  cursor-pointer duration-300 transition-all lg:hover:scale-[1.1] `}>
                        <Image src="/arrowTop.png" alt="icon" width={100} height={100} className="w-[1.6rem] h-[1.6rem] object-cover" />
                    </span>
                </li>
            </ul>

            <ul className={`md:hidden flex bottom-0 fixed left-0  z-12 bg-[var(--background)] w-full duration-300 transition-all ${showScroll ? "opacity-100" : "opacity-0"}`}>
                {
                    listNavs.map((item, index) => (
                        <li className="h-full w-[calc(100%/3)]" key={index}>
                            <Link onClick={(e) => { handleChangeHash(e) }} data-label={item.label} className={`link-nav h-full flex items-center justify-center sm:text-3xl text-2xl max-[420px]:text-xl font-medium uppercase text-center px-4 py-8 relative text-transparent ${"#" + hash === item.href ? "actived" : ""} `} href={item.href}>{item.label} </Link>

                        </li>
                    ))

                }

                <span className="absolute w-full h-[0.1rem] bg-gra block top-0 left-0 z-20"></span>
            </ul>
        </>
    )
}

export default ScrollTop