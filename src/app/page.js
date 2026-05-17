"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import PortfolioPage from "./(pages)/portfolio/page";
import useStore from "./zustand/Store";

const LoadPage = dynamic(
  () => import("@/app/components/LoadPage"),
  {
    ssr: false,
  }
);

export default function Home() {
  const [loading, setLoading] = useState(true);

  const actived = useStore((state) => state.actived);

  useEffect(() => {
    const loaded = localStorage.getItem("loading");

   

    // Khi actived = true mới bắt đầu timer
    if (actived) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2500);

      return () => clearTimeout(timer);
    }


     // Nếu đã load trước đó
     if (loaded) {
      setLoading(false);
      return;
    }

  }, [actived]);

  return (
    <>
      {loading ? <LoadPage /> : <PortfolioPage />}
    </>
  );
}