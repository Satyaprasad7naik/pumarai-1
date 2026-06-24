// src/components/VideoScrubHero/VideoScrubHero.jsx

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import your local video file and the CSS for styling
import hotelVideo from '../../assets/videos/hotel-video.mp4';
import './VideoScrubHero.css';

gsap.registerPlugin(ScrollTrigger);

const VideoScrubHero = () => {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const textRef = useRef(null);
  
  useLayoutEffect(() => {
    const video = videoRef.current;

    // A function to set up animations, to be called when video is ready
    const setupAnimations = () => {
      // A little trick to prepare the video for scrubbing on all browsers, especially mobile
      video.play().then(() => video.pause()).catch(console.error);

      // More declarative GSAP animation for video scrubbing
      // This tweens the video's `currentTime` property based on scroll progress.
      gsap.to(video, {
        currentTime: video.duration,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=3000', // The video will scrub over 3000px of scroll
          pin: heroRef.current,
          scrub: 1, // Smoothly link scroll position to the animation
        }
      });

      // ScrollTrigger to fade out the text overlay
      gsap.to(textRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '10% top', // Fade out over the first 10% of the scroll
          scrub: true,
        },
      });
    };

    // Use GSAP's context for safe cleanup of animations
    const ctx = gsap.context(() => {
      // Check if video metadata is already loaded.
      // video.readyState >= 2 means it has enough data to play.
      if (video.readyState >= 2) {
        setupAnimations();
      } else {
        // Otherwise, wait for the 'loadedmetadata' event.
        video.addEventListener('loadedmetadata', setupAnimations);
      }
    }, heroRef);

    // Cleanup function to revert all GSAP animations and ScrollTriggers
    return () => {
      video.removeEventListener('loadedmetadata', setupAnimations);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={heroRef} className="video-hero-container">
      <video
        ref={videoRef}
        src={hotelVideo}
        className="hero-video"
        playsInline // Essential for autoplay on mobile
        muted      // Essential for autoplay on most browsers
        preload="auto"
        aria-hidden="true" // This video is decorative
      />
      <div ref={textRef} className="hero-text-overlay">
        <h1>Scroll to explore</h1>
      </div>
    </div>
  );
};

export default VideoScrubHero;
