"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { TypeAnimation } from "react-type-animation";
import useStore from "../zustand/Store";
import Galaxy from "./Galaxy";



const LoadPage = () => {
    const actived = useStore((state) => (state.actived));
    const handleActived = useStore((state) => (state.handleActived))


    const handleView = () => {

        handleActived(true)
    }


    return (
        <div className={`fixed inset-0 z-[1000] w-full h-full bg-black loadpage ${actived ? "end" : ""}`}>
            <Galaxy
                mouseRepulsion={false}
                mouseInteraction
                density={1}
                glowIntensity={0.2}
                saturation={0}
                hueShift={0}
                twinkleIntensity={0.5}
                rotationSpeed={0}
                repulsionStrength={0}
                autoCenterRepulsion={0}
                starSpeed={0.5}
                speed={1}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-100 flex-col sm:gap-y-[var(--gap-6)] gap-y-[var(--gap-4)] w-full px-[1.6rem]">
                <div className={`${actived ? "opacity-0" : ""}`}>
                    <TypeAnimation
                        sequence={[
                            "Welcome to my Protofilo", 5000,
                        ]}
                        cursor={false}
                        wrapper="h1"
                        speed={15}
                        repeat={Infinity}
                        className="cl-text-gra text-center font-normal  uppercase whitespace-nowrap [font-family:var(--font-orbitron)] leading-[1] text-[5vw]"
                    />
                </div>
                <div className="earth sm:w-[50rem] w-[45rem] sm:h-[50rem] h-[45rem] relative  ease-linear transition duration-500 ">
                </div>
                <div className="relative">
                    <div className={`rocket absolute w-[18rem] bottom-0 pointer-events-none left-1/2 z-10 -translate-x-1/2 translate-y-0 opacity-0 ease-linear  transition ${actived ? "actived" : ""} `}>
                        <DotLottieReact
                            src="/RocketLunch.json"
                            loop
                            autoplay
                        />
                    </div>
                    <div className={`${actived ? "opacity-0" : ""} `}>
                        <button onClick={handleView} className="btn my-auto">
                            <span className="btn-text">Visit profile</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoadPage;
