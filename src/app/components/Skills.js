import React, { useEffect, useState } from 'react'
import CountUp from './CountUp'
import ProfileCard from './ProfileCard';


const listSkills = [
    {
        title: "html",
        process: 90
    },
    {
        title: "css",
        process: 90
    },
    {
        title: "responsive",
        process: 90
    },
    {
        title: "javascript",
        process: 80
    },
    {
        title: "TypeScript",
        process: 50
    },
    {
        title: "Figma",
        process: 80
    },
    {
        title: "Photoshop",
        process: 50
    },
    {
        title: "WordPress",
        process: 70
    },
    {
        title: "React Js",
        process: 80
    },
    {
        title: "Next Js",
        process: 80
    },
]

const Skills = () => {

    const [actived, setActived] = useState(false);


    useEffect(() => {

        const handleScroll = () => {
            const skills = document.querySelector(".skills")

            const heightWindow = window.innerHeight;

            if (!skills) return

            const skillsTop = skills.getBoundingClientRect().top;


            if (heightWindow > skillsTop) {
                setActived(true)
            }


        }


        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll)


    }, [])


    return (
        <div>
            <div className="lg:flex-col justify-between flex gap-[var(--gap-2)] skills ">
                <ProfileCard
                    className="w-full! p-1 rounded-[3rem] overflow-hidden relative profile lg:hidden sm:block hidden flex-1 flex-shrink-0 lg:pointer-events-auto pointer-events-none"
                    name="Vu Nguyen (Rio)"
                    title="Frontend Developer"
                    handle="rio"
                    status="Online"
                    avatarUrl="/rio.png"
                    showUserInfo={false}
                    enableTilt={true}
                    enableMobileTilt
                    behindGlowColor="rgba(125, 190, 255, 0.67)"
                    iconUrl="/iconpattern.png"
                    innerGradient="linear-gradient(180deg, #00e5ff20 0%, #00e5ff55 100%)"
                    behindGlowEnabled
                />
                <ul className="d-wrap flex-wrap gap-y-[var(--gap-1)] lg:w-full sm:w-[60%] h-max">
                    {
                        listSkills.map((listSkill, index) => {
                            return (
                                <li key={index} className="d-item lg:w-1/2 w-full">
                                    <div className="flex flex-col gap-y-1">
                                        <div className="flex gap-x-2 justify-between">
                                            <p className="text-[1.4rem] text-white uppercase font-extrabold">{listSkill.title}</p>
                                            <div className='flex items-center'>
                                                <CountUp
                                                    from={0}
                                                    to={listSkill.process}
                                                    separator=","
                                                    direction="up"
                                                    duration={0.1}
                                                    className="text-[1.4rem] text-white uppercase font-extrabold"
                                                    delay={0.5}
                                                />
                                                <p className="text-[1.4rem] text-white uppercase font-extrabold">%</p>
                                            </div>
                                        </div>
                                        <span className="relative w-full h-[0.8rem] rounded-md">
                                            <span style={{
                                                width: actived ? `${listSkill.process}%` : "0%",
                                            }} className={`absolute bg-gra h-full duration-1000 delay-500 transition-all ease-linear rounded-md`}></span>
                                        </span>
                                    </div>
                                </li>
                            )
                        })
                    }

                </ul>

            </div>
        </div>
    )
}

export default Skills
