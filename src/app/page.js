"use client";
import { useEffect, useState } from "react";
import PortfolioPage from "./(pages)/portfolio/page";
import LoadPage from "./components/LoadPage";
import useStore from "./zustand/Store";
import dynamic from "next/dynamic";

// const dynamic = dynamic

export default function Home() {

  const actived = useStore((state) => (state.actived));
  const [show, setShow] = useState(true)


  useEffect(() => {
    if (actived) {
      const timer = setTimeout(() => {
        setShow(false)
      }, 2500)
      // 2500
      return () => clearTimeout(timer)
    }

  }, [actived])

  return (
    <>
      {
        show 
        ?
        <LoadPage />
        :
        <PortfolioPage />
      }
    </>
  );
}
