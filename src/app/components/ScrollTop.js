import Image from "next/image"
import { useEffect, useState } from "react"


const ScrollTop = () => {
    const [showScroll, setShowScroll] = useState(false);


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

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])


    


    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }





    return (
        <span onClick={handleScrollToTop} className={`w-[4rem] h-[4rem] rounded-full flex justify-center items-center fixed right-[1.6rem] md:bottom-[1.6rem] bottom-[7rem] bg-gra z-10 cursor-pointer duration-300 transition lg:hover:scale-[1.1] ${showScroll ? "opacity-100" : "opacity-0"} `}>
            <Image src="/arrowTop.png" alt="icon" width={100} height={100} className="w-[1.6rem] h-[1.6rem] object-cover" />
        </span>
    )
}

export default ScrollTop