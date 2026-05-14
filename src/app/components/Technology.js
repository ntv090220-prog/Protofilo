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
        <section className="py-[var(--gap-4)] overflow-hidden">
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
                            <SplideSlide key={index} className="w-[calc(100%/5)]! px-[0.5rem]">
                                <div className="   rounded-[0.8rem] overflow-hidden techItem p-[0.2rem]">
                                    <div className="flex justify-center items-center w-full h-full bg-[#05070F]/80 backdrop-blur-xl rounded-[0.8rem] overflow-hidden px-[2rem] py-[3rem]">
                                        <p className={`text-[2.6rem] text-center uppercase font-extrabold whitespace-nowrap cl-text-gra  `}>{listTech.title}</p>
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