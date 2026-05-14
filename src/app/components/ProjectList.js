import { Splide, SplideSlide } from '@splidejs/react-splide'
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const Projects = [
    {
        image: "/pr2.png",
        title: "ROYAL ISLAND",
        link: "https://royalisland.vn/"
    },
    {
        image: "/pr3.png",
        title: "Norbreeze Collective Asia (NCA)",
        link: "https://nca.com.vn/"
    },
    {
        image: "/pr4.png",
        title: "Vin AI",
        link: "https://vinai.monamedia.net/"
    },
    {
        image: "/pr5.png",
        title: "Akacons",
        link: "https://akacons.vn/"
    },
    {
        image: "/pr6.png",
        title: "GAME LÀ DỄ",
        link: "https://gamelade.vn/"
    },
    {
        image: "/pr7.png",
        title: "Techscoop",
        link: "https://techscoop.vn/"
    },
    {
        image: "/pr8.png",
        title: "POC Helmet",
        link: "https://poc-helmet.com/"
    },
    {
        image: "/pr9.png",
        title: "Falcon Helmet",
        link: "https://falcon-helmets.com/"
    },
    {
        image: "/pr10.png",
        title: "NIC Helmet",
        link: "https://nichelmets.com/"
    },
    {
        image: "/pr11.png",
        title: "Icare",
        link: "https://icare.vn/"
    },
    {
        image: "/pr12.png",
        title: "Ditruist",
        link: "https://ditruist.com/"
    },
    {
        image: "/pr13.png",
        title: "Quang Binh Travel",
        link: "https://quangbinhtravel.vn/"
    },
    {
        image: "/pr14.png",
        title: "Theribizsuites",
        link: "https://theribizsuites.com/"
    },
]



const ProjectList = () => {
    return (
        <section className='w-full overflow-hidden relative '>

            <div className="container relative z-2">
                <div className="flex flex-col gap-y-[var(--gap-4)]">
                    <div className="flex flex-col gap-y-[var(--gap-1)]">
                        <div className="flex">
                            <h2 className="text-[5rem] font-extrabold cl-text-gra uppercase">
                                Project
                            </h2>
                        </div>
                        <p className="text-[1.6rem] text-white ">
                            Here are some projects I worked on during my studies and previous work experience. Some of the websites are still live, and the rest of the projects can be found in my CV.
                        </p>
                    </div>


                    <div className="flex gap-x-[var(--gap-1)]">
                        <button className="btn w-1/2! custom">
                            <div className="btn-text ">
                                Company project
                            </div>
                        </button>
                        <button className="btn w-1/2! custom">
                            <div className="btn-text ">
                                Personal project
                            </div>
                        </button>
                    </div>


                    <div className="-mx-[0.5rem] flex flex-col gap-y-[1rem]">
                        <Splide
                            className="w-full"
                            options={{
                                clones: Projects.length,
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
                            {Projects.map((project, index) => (
                                <SplideSlide key={index} className="w-[calc(100%/3)]!  px-[0.5rem] cursor-pointer">
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        className="group flex flex-col relative"
                                    >
                                        <span className="w-full h-[40rem] relative w-full block overflow-hidden">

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
                                                            lg:group-hover:-translate-y-[calc(100%-40rem)]
                                                        "
                                            />

                                            <p
                                                className="
                                                            text-[1.8rem]
                                                            font-extrabold
                                                            text-center
                                                            absolute
                                                            top-1/2
                                                            left-1/2
                                                            -translate-1/2
                                                            text-white
                                                            opacity-0
                                                            z-[2]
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
                                                            bg-[#00000090]
                                                            z-[1]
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
                                clones: Projects.length,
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
                            {Projects.map((project, index) => (
                                <SplideSlide key={index} className="w-[calc(100%/3)]!  px-[0.5rem] cursor-pointer">
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        className="group flex flex-col relative"
                                    >
                                        <span className="w-full h-[40rem] relative w-full block overflow-hidden">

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
                                                            lg:group-hover:-translate-y-[calc(100%-40rem)]
                                                        "
                                            />

                                            <p
                                                className="
                                                            text-[1.8rem]
                                                            font-extrabold
                                                            text-center
                                                            absolute
                                                            top-1/2
                                                            left-1/2
                                                            -translate-1/2
                                                            text-white
                                                            opacity-0
                                                            z-[2]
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
                                                            bg-[#00000090]
                                                            z-[1]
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




                </div>
            </div>


        </section>
    )
}

export default ProjectList
