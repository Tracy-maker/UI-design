import React, { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import Section from "./models/Section";
import Flower from "./models/Flower";


const About = () => {
  const [paused,setPaused]=useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [replay,setReplay]=useState(0); 

  return (
    <Section>
      <motion.div
        className="flex-1 flex flex-col justify-center pt-2 sm:pt-8 lg:pr-4"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.h1
          className="font-black text-white lg:text-[70px] sm:text-[50px] xs:text-[40px] text-[30px] lg:leading-[98px] mt-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Hi, I'm <span className="text-[#915EFF]">Yingxin Zhang</span>
        </motion.h1>
        <motion.p
          className="text-white font-medium lg:text-[30px] sm:text-[24px] xs:text-[20px] text-[16px] lg:leading-[44px] mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          I am a Web Developer & UI designer, <br className="sm:block hidden" />
          and this is my portfolio <br className="sm:block hidden" />
          for the flower shop mobile app.
        </motion.p>
        <motion.div
          className="text-white font-medium lg:text-[20px] sm:text-[16px] xs:text-[14px] text-[12px] lg:leading-[32px] mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Welcome to my portfolio! I am a passionate UI designer dedicated to
          creating beautiful and user-friendly designs. This portfolio showcases
          the mobile app I designed for a flower shop, which includes features
          such as browsing different flower categories, managing your cart, and
          seamless navigation.
          <br />
          Explore my work and discover how I can bring your ideas to life with
          creativity and precision.
        </motion.div>
      </motion.div>

      <motion.div
        className="flex-1 w-full min-w-0 flower-interaction flex flex-col items-center justify-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="flower-stage">
        <Canvas
          className="w-full h-full bg-transparent"
          camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 1000 }}
        >
          <directionalLight intensity={4} position={[0, 0, 1]} />
          <Suspense fallback={<Loader />}>
            <Flower currentAnimation="openAnimation" paused={paused} replay={replay}/>
          </Suspense>
        </Canvas>
        </div>
        <div className="shop-toolbar" data-scene-controls><span>WATCH THE FLOWER BLOOM</span><div className="shop-actions"><button type="button" onClick={()=>setPaused(p=>!p)}>{paused?"Play bloom":"Pause bloom"}</button><button type="button" onClick={()=>{setPaused(false);setReplay(n=>n+1)}}>Replay bloom</button></div></div>
      </motion.div>
    </Section>
  );
};

export default About;
