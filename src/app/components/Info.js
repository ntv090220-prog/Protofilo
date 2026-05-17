import Link from "next/link";
import ProfileCard from "./ProfileCard";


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
    }
]



const Info = () => {
    return (
        <section id="information" className="pt-[var(--gap-4)] pb-[var(--gap-8)]">
            <div className="container">
                <div className="d-wrap min-[800px]:items-center items-start min-[800px]:flex-row flex-col gap-y-[var(--gap-4)]">
                    <div className="d-item  min-[800px]:w-[65%] w-full">
                        <div className="flex flex-col gap-y-[var(--gap-1)] w-full">
                            <div className="flex">
                                <h2 className="lg:text-[5rem] md:text-[4rem]  text-[3rem] font-extrabold cl-text-gra uppercase">
                                    Information
                                </h2>
                            </div>
                            <p className="text-[1.6rem] text-white ">
                                You can connect with me through my personal accounts below. Feel free to explore my projects, professional experiences, and daily updates on different platforms. Im always open to networking, collaboration, and new opportunities. Thank you so much.
                            </p>
                            <ul className="flex flex-col gap-y-[var(--gap-1)] min-[800px]:mt-[var(--gap-2)]">
                                {
                                    listInfos.map((listInfo, index) => {
                                        return (
                                            <li key={index}>
                                                <Link
                                                    target="_blank"
                                                    className="text-[1.6rem] decoration-2 hover:underline"
                                                    href={listInfo.link}
                                                >
                                                    <strong className="font-extrabold">{listInfo.title} </strong>
                                                    {listInfo.content}
                                                </Link>
                                            </li>
                                        )
                                    })
                                }

                            </ul>
                        </div>
                    </div>
                    <div className="d-item w-full flex-1 min-[800px]:flex min-[600]:hidden flex">
                        <ProfileCard
                            className="w-full! p-1 rounded-[3rem] overflow-hidden relative profile"
                            name="Vũ Nguyễn (Rio)"
                            title="Frontend Developer"
                            handle="rio"
                            status="Online"
                            avatarUrl="/rio.png"
                            showUserInfo={false}
                            enableTilt={true}
                            enableMobileTilt
                            behindGlowColor="rgba(125, 190, 255, 0.67)"
                            iconUrl="/iconpattern.png"
                            innerGradient="linear-gradient(90deg, #00eaff33 0%, #ff00ff33 100%)"
                            behindGlowEnabled
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Info;
