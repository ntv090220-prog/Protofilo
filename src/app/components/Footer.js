
import IconSocial from './IconSocial'


const listSocials = [
    {
        image: "/sc1.png",
        href: "https://www.facebook.com/vunguyen090220",
    },
    {
        image: "/sc2.png",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=ntv090220@gmail.com",
    },
    {
        image: "/sc3.png",
        href: "https://www.linkedin.com/in/vu-nguyen-7191a2305",
    },
]

const Footer = () => {
    return (
        <footer className='w-full py-[var(--gap-2)] relative z-20 bg-[var(--background)] '>
            <span className="absolute w-full h-[0.1rem] bg-gra block top-0 left-0 z-20"></span>
            <div className="container">
                <div className="flex items-center justify-between gap-x-[var(--gap-1)] sm:flex-row flex-col gap-y-[var(--gap-1)]">
                    <p className='text-[1.6rem] cl-text-gra font-bold sm:text-start text-center'>@2026 Vu Nguyen. All rights reserved.</p>

                    <ul className='flex items-center justify-center gap-x-[var(--gap-1)]'>
                        {
                            listSocials.map((item, index) => (
                                <li key={index}>
                                    <IconSocial image={item.image} href={item.href} />
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer
