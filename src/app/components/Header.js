import Image from "next/image"
import Link from "next/link"

const Header = () => {
    return (
        <header className="h-[var(--hd)] fixed w-full top-0 left-0 z-10 bg-[#05070F]/50 backdrop-blur-lg" >
            <span className="absolute w-full h-[0.1rem] bg-gra block bottom-0 left-0 z-20"></span>
            <div className="container h-full">
                <div className="flex h-full gap-[var(--gap-2)] justify-between">
                    <Link className="max-w-[10rem] w-full h-auto overflow-hidden" href="/">
                        <Image src="/logoV.png" alt="logo" width={100} height={100} className="w-full h-full object-cover transition ease-linear duration-300 lg:hover:scale-[0.9] " />
                    </Link>

                    <ul className="flex -mx-6">
                        <li className="h-full">
                            <Link data-label="Home" className="link-nav h-full flex items-center justify-center text-4xl font-medium uppercase px-6 relative text-transparent" href="/">Home</Link>
                        </li>
                        <li className="h-full">
                            <Link data-label="Home" className="link-nav h-full flex items-center justify-center text-4xl font-medium uppercase px-6 relative text-transparent" href="/">Home</Link>
                        </li>
                        <li className="h-full">
                            <Link data-label="Home" className="link-nav h-full flex items-center justify-center text-4xl font-medium uppercase px-6 relative text-transparent" href="/">Home</Link>
                        </li>
                        <li className="h-full">
                            <Link data-label="Home" className="link-nav h-full flex items-center justify-center text-4xl font-medium uppercase px-6 relative text-transparent" href="/">Home</Link>
                        </li>
                    </ul>

                    <Link href="/" className="btn my-auto">
                        <span className="btn-text">Contact</span>
                    </Link>
                </div>
            </div>
        </header>
    )
}

export default Header