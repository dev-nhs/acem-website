"use client";
import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: 0 },
        background: { color: "white" },
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: "#9c3d6aff" },
          shape: { type: "circle" },
          opacity: { value: 0.1 },
          size: { value: 4 },
          move: { enable: true, speed: 1.5, direction: "none", outModes: "out" },
          links: {
            enable: true,
            color: "#000000ff",
            distance: 120,
            opacity: 0.2,
            width: 0.3,
          },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 100, duration: 0.4 } },
        },
        detectRetina: true,
      }}
    />
  );
};

export default ParticlesBackground;