

import { Splide, SplideSlide } from '@splidejs/react-splide'
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'
import Image from 'next/image'
import Link from 'next/link'

const PersonalProjects = [
    {
        image: "/pr32.png",
        title: "Bi Movie ",
        link: "https://bi-movie.vercel.app/"
    },
    {
        image: "/pr28.png",
        title: "Galaxy Cinema Clone",
        link: "https://galaxy-cinema.vercel.app/"
    },
    {
        image: "/pr29.png",
        title: "5:30pm Hair Store",
        link: "https://530pmhair.store/"
    },
    {
        image: "/pr30.png",
        title: "Foso Blog Demo",
        link: "https://foso-kappa.vercel.app/blog"
    },
    {
        image: "/pr31.png",
        title: "Kilala Demo",
        link: "https://iphoneboy46.github.io/Kilala/"
    },


]

const PersonalProject = () => {
    return (
        <div className="-mx-[0.5rem] flex flex-col gap-y-[1rem]">
            <Splide
                className="w-full"
                options={{
                    clones: PersonalProjects.length,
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
                {PersonalProjects.map((project, index) => (
                    <SplideSlide key={index} className="lg:w-[calc(100%/6)]! md:w-[calc(100%/5)]! sm:w-[calc(100%/4)]! w-[calc(100%/3)]! max-[460px]:w-[calc(100%/2)]!  px-[0.5rem] cursor-pointer">
                        <Link
                            href={project.link}
                            target="_blank"
                            className="group flex flex-col relative"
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
    )
}

export default PersonalProject