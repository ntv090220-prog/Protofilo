
import dynamic from 'next/dynamic'
import React, { useState } from 'react'




const CompanyProject = dynamic(
    () => import("@/app/components/CompanyProject"),
    {
        ssr: false
    }
);

const PersonalProject = dynamic(
    () => import("@/app/components/PersonalProject"),
    {
        ssr: false
    }
)


const ProjectList = () => {



    const [activeProject, setActiveProject] = useState(0)
    const handleActiveProject = (index) => {
        setActiveProject(index)
    }


    return (
        <section id="project" className='w-full overflow-hidden relative py-[var(--gap-4)] scroll-mt-[var(--hd)]'>

            <div className="container relative z-2">
                <div className="flex flex-col gap-y-[var(--gap-4)]">
                    <div className="flex flex-col gap-y-[var(--gap-1)]">
                        <div className="flex">
                            <h2 className="lg:text-[4.5rem] md:text-[4rem]  text-[3rem] font-extrabold cl-text-gra uppercase">
                                Project
                            </h2>
                        </div>
                        <p className="text-[1.6rem] text-white ">
                            Here are some projects I worked on during my studies and previous work experience. Some of the websites are still live, and the rest of the projects can be found in my CV.
                        </p>
                    </div>


                    <div className="flex gap-[var(--gap-1)] max-[460px]:flex-col">
                        <button className={`btn w-1/2! max-[460px]:w-full! custom  ${activeProject === 0 ? 'active' : ''}`} onClick={() => handleActiveProject(0)}>
                            <div className="btn-text ">
                                Company project
                            </div>
                        </button>
                        <button className={`btn w-1/2! max-[460px]:w-full! custom  ${activeProject === 1 ? 'active' : ''}`} onClick={() => handleActiveProject(1)}>
                            <div className="btn-text ">
                                Personal project
                            </div>
                        </button>
                    </div>
                    {
                        activeProject === 0 ?
                            <CompanyProject />
                            :
                            <PersonalProject />
                    }
                </div>
            </div>
        </section>
    )
}

export default ProjectList
