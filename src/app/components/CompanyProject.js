import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import Image from "next/image";
import Link from "next/link";

const Projects = [
    {
        image: "/pr2.png",
        title: "ROYAL ISLAND",
        link: "https://royalisland.vn/",
    },
    {
        image: "/pr3.png",
        title: "Norbreeze Collective Asia (NCA)",
        link: "https://nca.com.vn/",
    },
    {
        image: "/pr4.png",
        title: "Vin AI",
        link: "https://vinai.monamedia.net/",
    },
    {
        image: "/pr5.png",
        title: "Akacons",
        link: "https://akacons.vn/",
    },
    {
        image: "/pr6.png",
        title: "GAME LÀ DỄ",
        link: "https://gamelade.vn/",
    },
    {
        image: "/pr7.png",
        title: "Techscoop",
        link: "https://techscoop.vn/",
    },
    {
        image: "/pr8.png",
        title: "POC Helmet",
        link: "https://poc-helmet.com/",
    },
    {
        image: "/pr9.png",
        title: "Falcon Helmet",
        link: "https://falcon-helmets.com/",
    },
    {
        image: "/pr10.png",
        title: "NIC Helmet",
        link: "https://nichelmets.com/",
    },
    {
        image: "/pr11.png",
        title: "Icare",
        link: "https://icare.vn/",
    },
    {
        image: "/pr12.png",
        title: "Ditruist",
        link: "https://ditruist.com/",
    },
    {
        image: "/pr13.png",
        title: "Quang Binh Travel",
        link: "https://quangbinhtravel.vn/",
    },
    {
        image: "/pr14.png",
        title: "Theribizsuites",
        link: "https://theribizsuites.com/",
    },
    {
        image: "/pr15.png",
        title: "Focus-eng",
        link: "https://focus-eng.vn/",
    },
    {
        image: "/pr16.png",
        title: "BT International",
        link: "https://btinternational.vn/",
    },
    {
        image: "/pr17.png",
        title: "Gia Dinh Tile",
        link: "https://giadinhtile.com/",
    },
    {
        image: "/pr18.png",
        title: "Sright Preschool",
        link: "https://srightpreschool.edu.vn/",
    },
    {
        image: "/pr19.png",
        title: "Panaco",
        link: "https://panaco.vn/",
    },
    {
        image: "/pr20.png",
        title: "Techlade",
        link: "https://techlade.vn/",
    },
    {
        image: "/pr21.png",
        title: "Jumbo Seafood",
        link: "https://jumbo-seafood.monamedia.net/",
    },
    {
        image: "/pr22.png",
        title: "Everdream Pro",
        link: "https://everdreampro.monamedia.net/",
    },
    {
        image: "/pr23.png",
        title: "Features Mona",
        link: "https://features.monamedia.net/",
    },
    {
        image: "/pr24.png",
        title: "Mai tam",
        link: "https://maitam.monamedia.net/",
    },
    {
        image: "/pr25.png",
        title: "Trip Ticket",
        link: "https://tripticket.vn/",
    },
    {
        image: "/pr26.png",
        title: "Dien May Phuc Ngoc Anh",
        link: "https://dienmayphucngocanh.com/",
    },
];

const CompanyProject = () => {
    const listProject1 = Projects.slice(0, 12);
    const listProject2 = Projects.slice(12, 24);

    return (
        <div className="-mx-[0.5rem] flex flex-col gap-y-[1rem]">
            <Splide
                className="w-full"
                options={{
                    clones: listProject1.length,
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
                {listProject1.map((project, index) => (
                    <SplideSlide
                        key={index}
                        className="lg:w-[calc(100%/6)]! md:w-[calc(100%/5)]! sm:w-[calc(100%/4)]! w-[calc(100%/3)]! max-[460px]:w-[calc(100%/2)]!  px-[0.5rem] cursor-pointer"
                    >
                        <Link
                            href={project.link}
                            target="_blank"
                            className="group flex flex-col relative overflow-hidden"
                        >
                            <span className="w-full h-[25rem] relative w-full block overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={400}
                                    height={600}
                                    unoptimized
                                    className="
                                                            inset-0
                                                            absolute
                                                            object-contain
                                                            w-full!
                                                            h-max!
                                                            transition-transform
                                                            duration-3000
                                                            ease-linear
                                                            will-change-transform
                                                            lg:group-hover:-translate-y-[calc(100%-25rem)]
                                                            z-2
                                                        "
                                />

                                <p
                                    className="
                                                            text-[1.6rem]
                                                            font-extrabold
                                                            text-center
                                                            absolute
                                                            top-1/2
                                                            left-1/2
                                                            -translate-1/2
                                                            cl-text-gra
                                                            opacity-0
                                                            z-3
                                                            transition
                                                            duration-300
                                                            ease-linear
                                                            lg:group-hover:opacity-100
                                                        "
                                >
                                    {project.title}
                                </p>

                                <span
                                    className="
                                                            inset-0
                                                            bg-[#00000095]
                                                            z-2
                                                            absolute
                                                            opacity-0
                                                            transition
                                                            duration-300
                                                            ease-linear
                                                            lg:group-hover:opacity-100
                                                        "
                                />

                            </span>
                        </Link>
                    </SplideSlide>
                ))}
            </Splide>
            <Splide
                className="w-full"
                options={{
                    clones: listProject2.length,
                    type: "loop",
                    arrows: false,
                    pagination: false,
                    drag: "free",
                    focus: "center",
                    autoScroll: {
                        speed: -0.5, // tăng/giảm tốc độ
                        pauseOnHover: true,
                        pauseOnFocus: false,
                    },
                }}
                extensions={{ AutoScroll }}
            >
                {listProject2.map((project, index) => (
                    <SplideSlide
                        key={index}
                        className="lg:w-[calc(100%/6)]! md:w-[calc(100%/5)]! sm:w-[calc(100%/4)]! w-[calc(100%/3)]! max-[460px]:w-[calc(100%/2)]!  px-[0.5rem] cursor-pointer"
                    >
                        <Link
                            href={project.link}
                            target="_blank"
                            className="group flex flex-col relative overflow-hidden"
                        >
                            <span className="w-full h-[25rem] relative w-full block overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={400}
                                    height={600}
                                    unoptimized
                                    className="
                                                         inset-0
                                                         absolute
                                                         object-contain
                                                         w-full!
                                                         h-max!
                                                         transition-transform
                                                         duration-3000
                                                         ease-linear
                                                         will-change-transform
                                                         lg:group-hover:-translate-y-[calc(100%-25rem)]
                                                         z-2
                                                     "
                                />

                                <p
                                    className="
                                                         text-[1.6rem]
                                                         font-extrabold
                                                         text-center
                                                         absolute
                                                         top-1/2
                                                         left-1/2
                                                         -translate-1/2
                                                         cl-text-gra
                                                         opacity-0
                                                         z-3
                                                         transition
                                                         duration-300
                                                         ease-linear
                                                         lg:group-hover:opacity-100
                                                     "
                                >
                                    {project.title}
                                </p>

                                <span
                                    className="
                                                         inset-0
                                                         bg-[#00000095]
                                                         z-2
                                                         absolute
                                                         opacity-0
                                                         transition
                                                         duration-300
                                                         ease-linear
                                                         lg:group-hover:opacity-100
                                                     "
                                />

                            </span>
                        </Link>
                    </SplideSlide>
                ))}
            </Splide>
        </div>
    );
};

export default CompanyProject;
