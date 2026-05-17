import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const IconSocial = ({ image, href }) => {
    return (
        <>
            <Link target="_blank" href={href} className='w-[4rem] h-[4rem] relative flex justify-center items-center rounded-full overflow-hidden bg-gra duration-300 transition ease-linear lg:hover:scale-[1.1]'>
                <Image src={image} alt="logo" width={100} height={100} className="object-cover w-[2rem] h-[2rem]" />
            </Link>
        </>
    )
}

export default IconSocial
