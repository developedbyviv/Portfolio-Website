const About = () => {
    return (
        <section id="about" className="terminal-section bg-terminal-bg-secondary/50">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="terminal-heading text-3xl md:text-4xl font-bold mb-4">
                        About Me
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Column - Text Content */}
                    <div className="space-y-6">
                        <p className="text-terminal-text leading-relaxed">
                            I'm a <span className="text-terminal-green font-semibold">DevOps Engineer</span> with
                            hands-on experience at{" "}
                            <span className="text-terminal-cyan font-semibold">Wipro</span>, specializing in
                            infrastructure automation, CI/CD pipelines, and cloud technologies.
                        </p>

                        <p className="text-terminal-text-secondary leading-relaxed">
                            My expertise lies in building robust, scalable infrastructure solutions using modern
                            DevOps practices. I have strong foundations in{" "}
                            <span className="text-terminal-green">Linux</span> system administration and{" "}
                            <span className="text-terminal-cyan">cloud technologies</span>, with a particular
                            focus on Microsoft Azure.
                        </p>

                        <p className="text-terminal-text-secondary leading-relaxed">
                            I'm passionate about automating repetitive tasks, optimizing deployment workflows, and
                            ensuring system reliability. My goal is to continue growing within high-growth tech
                            teams where I can contribute to building and maintaining cutting-edge infrastructure.
                        </p>

                        <div className="glass-card mt-8">
                            <h3 className="font-mono text-terminal-green mb-4 flex items-center gap-2">
                                <span className="text-terminal-cyan">{">"}</span>
                                Core Competencies
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    "Infrastructure as Code & Automation",
                                    "CI/CD Pipeline Development & Optimization",
                                    "Containerization & Orchestration",
                                    "Cloud Architecture & Deployment (Azure)",
                                    "Linux System Administration",
                                    "Monitoring, Logging & Performance Tuning",
                                ].map((competency, index) => (
                                    <li
                                        key={index}
                                        className="text-terminal-text-secondary flex items-start gap-3"
                                    >
                                        <span className="text-terminal-green mt-1">▹</span>
                                        <span>{competency}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column - Stats/Highlights */}
                    <div className="space-y-6">
                        <div className="glass-card">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-terminal-green to-terminal-cyan flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-terminal-bg"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-terminal-green font-mono text-sm">Experience</h3>
                                    <p className="text-terminal-text text-xl font-bold">Wipro</p>
                                    <p className="text-terminal-text-secondary text-sm">System/DevOps Engineer</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-terminal-blue to-terminal-purple flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-terminal-bg"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-terminal-green font-mono text-sm">Certifications</h3>
                                    <p className="text-terminal-text text-lg font-bold">Azure Certified</p>
                                    <p className="text-terminal-text-secondary text-sm">
                                        AZ-900 + GitHub Foundations
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-terminal-cyan to-terminal-green flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-terminal-bg"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-terminal-green font-mono text-sm">Focus Areas</h3>
                                    <p className="text-terminal-text text-lg font-bold">Cloud & Automation</p>
                                    <p className="text-terminal-text-secondary text-sm">CI/CD • Docker • K8s</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
