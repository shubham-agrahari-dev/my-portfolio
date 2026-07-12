"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import GithubSection from "@/components/GithubSection";
import Contact from "@/components/Contact";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <Nav visible={loaded} />
      <main>
        <Hero start={loaded} />
        <Intro />
        <Work />
        <Skills />
        <GithubSection />
        <Contact />
      </main>
    </>
  );
}
