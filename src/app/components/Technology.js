import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import "@splidejs/react-splide/css"
const listTechs = [
    {
        title: "html",
    },
    {
        title: "css",
    },
    {
        title: "javascript",
    },
    {
        title: "sass",
    },
    {
        title: "react js",
    },
    {
        title: "next js",
    },
    {
        title: "TypeScript",
    },
    {
        title: "ubuntu",
    },
    {
        title: "WordPress",
    },
    {
        title: "Cloudflare",
    },
    {
        title: "AWS EC2",
    },
    {
        title: "Cursor",
    },
    {
        title: "Chat GPT",
    },
    {
        title: "Claude",
    },
]


const Technology = () => {
    return (
        <section className="py-[var(--gap-4)] overflow-hidden pointer-events-none">
            <div className="container">
                <div className="-mx-[0.5rem]">
                    <Splide
                        className="w-full"
                        options={{
                            clones: listTechs.length, 
                            type: "loop",
                            arrows: false,
                            pagination: false,
                            drag: "free",
                            focus: "center",
                            autoScroll: {
                                speed: 0.5, // tăng/giảm tốc độ
                                pauseOnHover: true,
                                pauseOnFocus: false,
                            },
                        }}
                        extensions={{ AutoScroll }}
                    >
                        {listTechs.map((listTech, index) => (
                            <SplideSlide key={index} className="lg:w-[calc(100%/5)]! md:w-[calc(100%/4)]! w-[calc(100%/3)]!  px-[0.5rem]">
                                <div className="   rounded-[0.8rem] overflow-hidden techItem p-[0.2rem]">
                                    <div className="flex justify-center items-center w-full h-full bg-[#05070F]/80 backdrop-blur-xl rounded-[0.8rem] overflow-hidden lg:px-[2rem] lg:py-[3rem] px-[1.5rem] py-[2.5rem] ">
                                        <p className={`lg:text-[2.6rem] md:text-[2rem] sm:text-[1.8rem] text-[1.6rem] max-[400px]:text-[1.4rem]  text-center uppercase font-extrabold whitespace-nowrap cl-text-gra  `}>{listTech.title}</p>
                                    </div>
                                </div>
                            </SplideSlide>
                        ))}
                    </Splide>
                </div>
            </div>
        </section>
    )
}

export default Technology