
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import Header from "./components/layout/Header";
import LoadingScreen from "./components/layout/LaodingScreen";
import Hero from "./sections/Hero/Hero";
import About from "./sections/about/About";
import Skills from "./sections/skill/Skill";
import Projects from "./sections/projects/Projects";
import Experience from "./sections/experience/Experience";
import Education from "./sections/Education/Education";
import Contact from "./sections/contact/Contact";
import Footer from "./sections/footer/Footer";


export default function App() {
  const appname = import.meta.env.VITE_API_NAME;
  const me_contact = import.meta.env.VITE_API_ME_CONTACT
  const me_email = import.meta.env.VITE_API_ME_EMAIL
  const me_cv_link = import.meta.env.VITE_API_ME_CV_LINK


  const [isLoading, setIsLoading] = useState(
    () => document.readyState !== "complete"
  );

  useEffect(() => {
    document.title = "Israil Ansari | Portofolio"
    if (document.readyState === "complete") {
      setIsLoading(false);
      return;
    }

    const handleLoad = () => {
      setIsLoading(false);
    };

    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            key="loading-screen"
            appname={appname}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6 }}
      >
        <Header appname={appname} />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact contact={me_contact} email={me_email} />
        <Footer />

        {/* Portfolio sections */}
      </motion.div>
    </>
  );
}
