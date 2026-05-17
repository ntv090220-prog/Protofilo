"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import PortfolioPage from "./(pages)/portfolio/page";

const LoadPage = dynamic(
  () => import("@/app/components/LoadPage"),
  {
    ssr: false,
  }
);

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loaded = localStorage.getItem("loading");

    if (loaded) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? <LoadPage /> : <PortfolioPage />}
    </>
  );
}