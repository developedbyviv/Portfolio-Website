"use client";

import { useEffect, useState } from "react";

const Hero = () => {
    const [displayText, setDisplayText] = useState("");
    const fullText = "Automating Infrastructure, Accelerating Deployments, Ensuring Reliability";

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setDisplayText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);

        return () => clearInterval(timer);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
        >
            {/* Animated background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d354820_1px,transparent_1px),linear-gradient(to_bottom,#2d354820_1px,transparent_1px)] bg-[size:4rem_4rem]" />

            {/* Gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-terminal-green/10 rounded-full blur-[128px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terminal-blue/10 rounded-full blur-[128px] animate-pulse-slow animation-delay-2000" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Terminal-style greeting */}
                    <div className="mb-6 inline-block">
                        <p className="font-mono text-terminal-green text-sm md:text-base mb-2">
                            <span className="text-terminal-cyan">~$</span> whoami
                        </p>
                        <div className="h-8" />
                    </div>

                    {/* Name */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
                        <span className="text-gradient">Vivek Singh</span>
                    </h1>

                    {/* Role */}
                    <div className="mb-8 animate-slide-up">
                        <p className="font-mono text-terminal-cyan text-xl md:text-2xl mb-2">
                            <span className="text-terminal-text-muted">{">"}</span> DevOps Engineer
                        </p>
                    </div>

                    {/* Headline with typing effect */}
                    <div className="mb-12 h-16 md:h-12 flex items-center justify-center">
                        <p className="text-terminal-text-secondary text-lg md:text-xl max-w-3xl font-mono">
                            {displayText}
                            <span className="inline-block w-2 h-5 bg-terminal-green ml-1 animate-terminal-blink" />
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
                        <a
                            href="/resume.pdf"
                            download
                            className="btn-primary w-full sm:w-auto justify-center"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                            Download Resume
                        </a>
                        <button
                            onClick={() => scrollToSection("projects")}
                            className="btn-outline w-full sm:w-auto justify-center"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                />
                            </svg>
                            View Projects
                        </button>
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="btn-outline w-full sm:w-auto justify-center"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                            Contact Me
                        </button>
                    </div>

                    {/* Scroll indicator */}
                    <div className="mt-20 animate-bounce">
                        <svg
                            className="w-6 h-6 mx-auto text-terminal-green"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
