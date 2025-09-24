import React, { useRef, useState } from 'react';
import { AiOutlineSound, AiOutlineMuted } from 'react-icons/ai';
import { PrimaryBtn } from '../buttons/PrimaryBtn';
import Tilt from 'react-parallax-tilt'
import { WaterText } from '../effects/WaterText';
// WhaleInfo component containing the text and call-to-action

const FactCard = ({ title, children }) => (
  <div className="relative overflow-hidden rounded-lg bg-gray-900/50 p-6 shadow-xl backdrop-blur-lg">
    {/* Glowing Top Border */}
    <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

    <h3 className="text-xl font-bold text-cyan-200">{title}</h3>
    <p className="mt-2 text-gray-300">{children}</p>
  </div>
);
const WhaleInfo = () => {
    return (
        <div className="max-w-3xl text-center">
            <Tilt
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                perspective={1000}
                scale={1.02}
                transitionSpeed={1500}
                gyroscope={true}
            > <WaterText text="Guardians of the Deep" /></Tilt>
            <p className="mt-6 text-lg leading-8 text-gray-200">
                Blue whales are the largest animals ever known to have lived on Earth.
                Explore their majestic lives, from their haunting songs to their epic migrations across the globe.
            </p>
            <div className="mt-10">
                <PrimaryBtn>Discover More</PrimaryBtn>
            </div>
        </div>
    );
};

// The main HeroSection component
export const HeroSection = () => {
    const audioRef = useRef(null);
    // State is now for tracking play/pause, not mute status
    const [isPlaying, setIsPlaying] = useState(false);

    // This function now handles playing and pausing the audio
    const togglePlayPause = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        // Update the state to reflect the change
        setIsPlaying(!isPlaying);
    };

    return (
        <section className="relative h-screen w-full">
            {/* Video Background */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                src="https://cdn.pixabay.com/video/2022/05/21/117702-713017028_large.mp4"
                autoPlay
                loop
                muted // The video should remain muted
                playsInline
            />

            {/* Black Overlay for text readability */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content Layer */}
            <div className="relative z-10 flex flex-col h-full items-center justify-center px-4">
                {/* Wrap WhaleInfo with the Tilt component for a parallax effect */}

                <WhaleInfo />
                <div id="facts" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <h2 className="text-center text-4xl font-bold tracking-tight text-cyan-200 sm:text-5xl">
            Below the Surface
          </h2>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FactCard title="A Heart the Size of a Car">
              The Blue Whale's heart weighs over 400 lbs (180 kg) and is the largest in the animal kingdom. It beats so powerfully it can be detected from 2 miles away.
            </FactCard>
            <FactCard title="The Largest Brain on Earth">
              Sperm Whales have brains that can weigh up to 20 lbs (9 kg), six times heavier than a human's. They are among the most intelligent creatures in the sea.
            </FactCard>
            <FactCard title="Louder Than a Jet Engine">
              A Blue Whale's call reaches 188 decibels, louder than a jet engine's 140 decibels. Their low-frequency songs can travel for hundreds of miles across the ocean.
            </FactCard>
            <FactCard title="Living for Two Centuries">
              Bowhead whales can live for over 200 years, making them the longest-living mammals. Scientists have found ancient ivory harpoon tips still embedded in living whales.
            </FactCard>
            <FactCard title="They Sleep Vertically">
              Sperm whales sleep by taking short, 15-minute naps while floating vertically just below the surface. They completely shut down and appear like giant, silent pillars in the water.
            </FactCard>
            <FactCard title="An Epic 12,000 Mile Journey">
              Gray whales undertake one of the longest migrations of any mammal, traveling up to 12,000 miles (20,000 km) round-trip from the Arctic to the warm waters of Mexico.
            </FactCard>
          </div>
        </div>
            </div>

            {/* Play/Pause Button */}
            <button
                onClick={togglePlayPause}
                className="absolute bottom-8 right-8 z-20 cursor-pointer bg-transparent text-3xl transition-opacity hover:opacity-80"
            >
                {isPlaying ? <AiOutlineSound /> : <AiOutlineMuted />}
            </button>

            {/* Background Audio Element - autoPlay and muted are removed */}
            <audio
                ref={audioRef}
                src="/sound/whalesong-71963.mp3"
                loop
            />
        </section>
    );
};