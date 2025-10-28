import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
import Lanyard from "./Lanyard"
import LightRays from "./LightRays"


const Banner = () => {
    return (
        <section className="w-full h-[calc(100vh-var(--hd))] relative overflow-hidden mb-[var(--gap-2)]">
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
                <div className="flex -mx-[var(--d-wrap)] h-full">
                    <div className="w-[calc(100%*7/12)] px-[var(--d-item)]">
                        <div className="flex flex-col h-full justify-center">
                            <div className="flex flex-col gap-y-[var(--gap-2)] justify-center">
                                <div className="flex flex-col gap-y-[var(--gap-1)] justify-center">
                                    <h2 className="text-[5rem] font-bold uppercase">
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
                                    <p className="text-white font-medium text-[1.4rem]">
                                        Motivated Front-End / WordPress Developer with strong expertise in HTML, CSS, JavaScript, React.js, Next.js, and WordPress. Experienced in building responsive, SEO-optimized, and user-friendly websites. Seeking to contribute to dynamic projects where I can apply my technical skills and grow into a full-stack developer.
                                    </p>
                                </div>
                                <Link target="_blank" href="https://drive.google.com/file/d/1APGL74s-VOnVIFVf7phOcHE58iWx0Whi/view?usp=sharing" className="btn my-auto">
                                    <span className="btn-text">Open CV</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex-1 px-[var(--d-item)]">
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
