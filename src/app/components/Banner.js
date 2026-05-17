import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
import Lanyard from "./Lanyard"
import LightRays from "./LightRays"


const Banner = () => {
    return (
        <section id="home" className="w-full h-[calc(100vh-var(--hd))]lg: relative overflow-hidden mb-[var(--gap-4)] bg-[var(--background)] scroll-mt-[var(--hd)]">
            <div className="absolute inset-0 w-full h-full">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#ffffff"
                    raysSpeed={0}
                    lightSpread={1.4}
                    rayLength={2}
                    followMouse={true}
                    mouseInfluence={0.5}
                    noiseAmount={0}
                    distortion={0}
                    fadeDistance={2}
                    saturation={2}
                    className="custom-rays absolute inset-0"
                />
            </div>
            <div className="container h-full relative z-4">
                <div className="flex d-wrap h-full lg:flex-row flex-col-reverse">
                    <div className="lg:w-[calc(100%*7/12)] w-full d-item">
                        <div className="flex flex-col h-full justify-center">
                            <div className="flex flex-col gap-y-[var(--gap-2)] justify-center">
                                <div className="flex flex-col gap-y-[var(--gap-1)] justify-center">
                                    <h2 className="lg:text-[5rem] md:text-[4rem]  text-[3rem] font-bold uppercase">
                                        Hi, I&apos;m Vu Nguyen
                                        <br />
                                        <p className="cl-text-gra font-extrabold">Frontend Developer</p>
                                    </h2>
                                    <TypeAnimation
                                        sequence={[
                                            "I love programming", 200,
                                            "I want to create websites with beautiful motion effects", 200,
                                            "with beautiful motion effects", 200,
                                            "that give users a sense of enjoyment", 200,
                                        ]}
                                        cursor={true}
                                        wrapper="h3"
                                        speed={5}
                                        repeat={Infinity}
                                        className="font-bold uppercase text-[2rem]"
                                    />
                                    <p className="text-white font-medium text-[1.6rem]">
                                        Front-End / WordPress Developer with experience in developing responsive, SEO-optimized, and user-friendly

                                        web applications using React.js, Next.js, JavaScript, and WordPress. Passionate about building modern UI/UX sys-
                                        tems, optimizing website performance, and maintaining stable production environments. Seeking opportunities

                                        to contribute technical expertise while expanding knowledge in Full-Stack Development and system operations.
                                    </p>
                                </div>
                                <Link target="_blank" href="https://drive.google.com/file/d/1AVXZ_D7EkioBdTSNbV8x1pcOZqDL7YbK/view?usp=sharing" className="btn my-auto">
                                    <span className="btn-text">Open CV</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex-1 d-item">
                        <div className="relative">
                            <Lanyard position={[0, 0, 13]} gravity={[0, -50, 0]} transparent={true} />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Banner
