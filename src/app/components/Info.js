import Link from "next/link";
import ProfileCard from "./ProfileCard";
import CountUp from "./CountUp";
import Skills from "./Skills";


const listInfos = [
    {
        title: "Mail:",
        content: "ntv090220@gmail.com",
        link: "https://mail.google.com/mail/?view=cm&fs=1&to=ntv090220@gmail.com"
    },
    {
        title: "Phone:",
        content: "0927110910",
        link: "tel:0927110910"
    },
    {
        title: "Location:",
        content: "Ho Chi Minh City",
        link: "https://maps.app.goo.gl/Sr9pEdVkEmbZXpRy9"
    },
    {
        title: "Date of birth:",
        content: "09/02/2000",
        link: ""
    },
    {
        title: "Age:",
        content: "26",
        link: ""
    },
    {
        title: "Degree:",
        content: "Junior",
        link: ""
    }
]


const listInfoCounts = [
    {
        title: "Experience",
        count: 2.5
    },
    {
        title: "Project",
        count: 30
    },
    {
        title: "Company",
        count: 3
    },
    {
        title: "Tech",
        count: 10
    }
]








const Info = () => {
    return (
        <section id="information" className="pt-[var(--gap-4)] pb-[var(--gap-8)]">
            <div className="container">
                <div className="d-wrap lg:items-center lg:flex-row flex-col-reverse gap-y-[var(--gap-4)]">
                    <div className="d-item  lg:w-[60%] w-full">
                        <div className="flex flex-col gap-y-[var(--gap-2)]">
                            <div className="flex flex-col gap-y-[var(--gap-1)]">
                                <div className="flex">
                                    <h2 className="lg:text-[4.5rem] md:text-[4rem]  text-[3rem] font-extrabold cl-text-gra uppercase">
                                        Information
                                    </h2>
                                </div>
                                <p className="text-[1.6rem] text-white ">
                                    You can connect with me through my personal accounts below. Feel free to explore my projects, professional experiences, and daily updates on different platforms. Im always open to networking, collaboration, and new opportunities. Thank you so much.
                                </p>
                            </div>
                            <ul className="d-wrap flex-wrap gap-y-2">
                                {
                                    listInfos.map((listInfo, index) => {
                                        return (
                                            <li className="d-item sm:w-1/2 w-full" key={index}>
                                                <Link
                                                    target="_blank"
                                                    className={`text-[1.6rem] decoration-2 hover:underline ${listInfo.link !== "" ? "pointer-events-auto" : "pointer-events-none"}`}
                                                    href={listInfo.link}
                                                >
                                                    <strong className="font-extrabold cl-text-gra pr-1">{listInfo.title}</strong>
                                                    {listInfo.content}
                                                </Link>
                                            </li>
                                        )
                                    })
                                }

                            </ul>
                            <ul className="d-wrap flex-wrap gap-y-[var(--gap-1)]">
                                {
                                    listInfoCounts.map((listInfoCount, index) => {
                                        return (
                                            <li key={index} className="sm:w-[calc(100%/4)] w-1/2 d-item">
                                                <div className="flex flex-col gap-0">
                                                    <div className="flex gap-0 items-center">
                                                        <CountUp
                                                            from={0}
                                                            to={listInfoCount.count}
                                                            separator=","
                                                            direction="up"
                                                            duration={0.1}
                                                            className="count-up-text cl-text-gra lg:text-[3.2rem] md:text-[3rem] sm:text-[2.8rem] text-[2.6rem] font-bold"
                                                            delay={0}
                                                        />
                                                        <strong className="cl-text-gra font-extrabold lg:text-[3.2rem] md:text-[3rem] sm:text-[2.8rem] text-[2.6rem] -mt-2">+</strong>
                                                    </div>
                                                    <p className="text-white font-bold sm:text-[2rem] text-[1.6rem]">
                                                        {listInfoCount.title}
                                                    </p>
                                                </div>
                                            </li>
                                        )
                                    })
                                }

                            </ul>
                            <Skills />
                        </div>
                    </div>
                    <div className="d-item w-full flex-1 lg:block sm:hidden block">
                        <ProfileCard
                            className="w-full! h-full p-1 rounded-[3rem] overflow-hidden relative profile lg:pointer-events-auto pointer-events-none"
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
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Info;
