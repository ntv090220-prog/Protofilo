import Image from "next/image"


const listInfos = [
    {
        image: "/logoCP1.png",
        company: "Mona Media – Front-End Developer",
        date: "Mar 2023 – Mar 2025",
        infos: [
            "Converted Figma/PSD designs into responsive HTML/CSS/JS interfaces",
            "Integrated dynamic content into WordPress themes with ACF & custom templates",
            "Built and optimized multiple corporate and e-commerce websites",
            "Contributed to a React.js-based CMS project, improving admin workflow"
        ]
    },
    {
        image: "/logoCP2.png",
        company: "Phuc Ngoc Anh JSC – WordPress Developer",
        date: "Apr 2025 – Oct 2025",
        infos: [
            "Managed and maintained company e-commerce websites.",
            "Developed custom WordPress features and optimized website performance.",
            "Implemented SEO optimization and handled content/site updates.",
            "Fixed bugs and improved website stability and loading speed."
        ]
    },
    {
        image: "/logoCP3.png",
        company: "Circle Solution – Front-End Developer & SM",
        date: "Oct 2025 – Present",
        infos: [

            "Developed and maintained front-end applications using Next.js and TypeScript, focusing on performance, scalability, and clean code structure",
            "Collaborated in an SM role to coordinate tasks, manage development flow, and support team communication throughout the project lifecycle",
            "Built responsive, user-friendly interfaces based on design requirements and real-world business needs",
            "Deployed and managed web applications on Ubuntu servers (AWS EC2), handling environment setup, builds, and production releases",
            "Configured Cloudflare for domain management, SSL, security, and performance optimization",
            "Ensured smooth deployment workflows, monitoring, and ongoing improvements for production systems"
        ]
    }
]



const AboutInfo = () => {



    return (
        <section id="about" className="py-[var(--gap-4)] scroll-mt-[var(--hd)]">
            <div className="container">
                <div className="d-wrap lg:flex-row flex-col gap-y-[var(--gap-4)]">
                    <div className="d-item w-full flex-1">
                        <div className="flex flex-col gap-y-[var(--gap-1)] sticky top-[calc(var(--hd)+4rem)]">
                            <div className="flex">
                                <h2 className="lg:text-[4.5rem] md:text-[4rem]  text-[3rem] font-extrabold cl-text-gra uppercase">
                                    About me
                                </h2>
                            </div>
                            <p className="text-[1.6rem] text-white ">
                                I have more than 2 years of experience in Frontend programming. My job is to build standard websites according to design and functions according to requirements, user-friendly and vivid with beautiful modern effects and SEO optimization and good performance.
                            </p>
                        </div>
                    </div>
                    <div className="d-item lg:w-[60%] w-full">
                        <ul className="flex flex-col gap-y-[var(--gap-2)]">
                            {
                                listInfos.map((listInfo, index) => {
                                    return (
                                        <li key={index} className=" rounded-[2rem] p-[0.2rem]  sticky top-[calc(var(--hd)+var(--gap-4))] z-1 relative aboutInfoItem">
                                            <div className="lg:p-[3.2rem] md:p-[2.8rem] sm:p-[2.4rem] py-[2rem] px-[1.2rem]  flex flex-col gap-y-[var(--gap-1)] bg-[var(--background)] relative z-2 rounded-[2rem] overflow-hidden ">
                                                <div className="flex flex-col gap-y-[1.4rem]">
                                                    <span className="md:max-w-[24rem] max-w-[16rem] w-full h-auto block flex-shrink-0 relative">
                                                        <Image unoptimized priority width={40} height={40} src={listInfo.image} alt="logo-company" className="object-cover w-full! h-full!" />
                                                    </span>
                                                    <div className="flex flex-col gap-y-[0.4rem]">
                                                        <h3 className="text-white text-[2.4rem] font-bold uppercase">{listInfo.company}</h3>
                                                        <p className="text-white text-[1.2rem]">
                                                            {listInfo.date}
                                                        </p>
                                                    </div>

                                                </div>

                                                <ul className="flex flex-col gap-y-2">
                                                    {
                                                        listInfo.infos.map((info, index) => {
                                                            return (
                                                                <li key={index} className="text-white text-[1.4rem]">
                                                                    - {info}
                                                                </li>
                                                            )
                                                        })
                                                    }
                                                </ul>


                                                

                                            </div>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>

                </div>

            </div>
        </section>
    )
}


export default AboutInfo