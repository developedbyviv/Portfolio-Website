const Certifications = () => {
    const certifications = [
        {
            name: "Microsoft Azure Fundamentals",
            code: "AZ-900",
            issuer: "Microsoft",
            date: "2023",
            description:
                "Foundational knowledge of cloud services and how those services are provided with Microsoft Azure.",
            skills: ["Azure", "Cloud Computing", "Cloud Services", "Azure Architecture"],
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                </svg>
            ),
            color: "from-terminal-blue to-terminal-cyan",
        },
        {
            name: "GitHub Foundations",
            code: "GitHub Certified",
            issuer: "GitHub",
            date: "2023",
            description:
                "Demonstrates foundational knowledge of GitHub, including repositories, branches, commits, and pull requests.",
            skills: ["Git", "GitHub", "Version Control", "Collaboration"],
            icon: (
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
            ),
            color: "from-terminal-green to-terminal-cyan",
        },
    ];

    return (
        <section id="certifications" className="terminal-section bg-terminal-bg-secondary/50">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="terminal-heading text-3xl md:text-4xl font-bold mb-4">
                        Certifications
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan"></div>
                    <p className="text-terminal-text-secondary mt-4 font-mono">
                        <span className="text-terminal-cyan">~$</span> ls certifications/
                    </p>
                </div>

                {/* Certifications Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="glass-card group hover:border-terminal-cyan"
                        >
                            {/* Icon and Badge */}
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className={`p-4 rounded-lg bg-gradient-to-br ${cert.color} text-terminal-bg group-hover:scale-110 transition-transform`}
                                >
                                    {cert.icon}
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-3 py-1 bg-terminal-bg border border-terminal-green/30 rounded-full text-xs font-mono text-terminal-green">
                                        {cert.date}
                                    </span>
                                </div>
                            </div>

                            {/* Certification Details */}
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-terminal-text mb-1 group-hover:text-terminal-green transition-colors">
                                    {cert.name}
                                </h3>
                                <p className="text-terminal-cyan font-mono text-sm mb-1">
                                    {cert.code}
                                </p>
                                <p className="text-terminal-text-secondary text-sm">
                                    Issued by {cert.issuer}
                                </p>
                            </div>

                            {/* Description */}
                            <p className="text-terminal-text-secondary mb-4 leading-relaxed text-sm">
                                {cert.description}
                            </p>

                            {/* Skills Covered */}
                            <div className="border-t border-terminal-border pt-4">
                                <p className="text-terminal-green font-mono text-xs mb-3">
                                    Skills Covered:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {cert.skills.map((skill, skillIndex) => (
                                        <span
                                            key={skillIndex}
                                            className="px-3 py-1 bg-terminal-bg border border-terminal-green/30 rounded-full text-xs font-mono text-terminal-text"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Certifications Note */}
                <div className="mt-8 glass-card border-terminal-cyan/50">
                    <div className="flex items-start gap-4">
                        <svg
                            className="w-6 h-6 text-terminal-cyan flex-shrink-0 mt-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <div>
                            <h4 className="text-terminal-green font-mono mb-2">
                                Continuous Learning
                            </h4>
                            <p className="text-terminal-text-secondary text-sm leading-relaxed">
                                Actively pursuing additional certifications in Kubernetes (CKA), AWS Solutions
                                Architect, and advanced Azure certifications to expand cloud expertise and DevOps
                                capabilities.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Certifications;
