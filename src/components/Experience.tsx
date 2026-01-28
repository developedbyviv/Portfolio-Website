const Experience = () => {
    const experiences = [
        {
            company: "Wipro",
            role: "System / DevOps Engineer",
            period: "2022 - Present",
            location: "India",
            responsibilities: [
                "Architected and maintained CI/CD pipelines using GitHub Actions and Jenkins, reducing deployment time by 60%",
                "Managed Linux-based production servers (Ubuntu, CentOS) ensuring 99.9% uptime through proactive monitoring and automation",
                "Containerized applications using Docker and deployed to Azure Container Instances, improving resource efficiency",
                "Automated infrastructure provisioning using Terraform and Azure CLI, reducing setup time from days to hours",
                "Implemented monitoring solutions with Prometheus and Grafana for real-time system performance visibility",
                "Collaborated with development teams to optimize application deployment workflows and resolve production issues",
                "Created comprehensive documentation for deployment procedures and infrastructure configurations",
            ],
            technologies: [
                "Azure",
                "Docker",
                "Kubernetes",
                "Jenkins",
                "GitHub Actions",
                "Linux",
                "Bash",
                "Terraform",
                "Prometheus",
                "Grafana",
            ],
        },
    ];

    return (
        <section id="experience" className="terminal-section">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="terminal-heading text-3xl md:text-4xl font-bold mb-4">
                        Professional Experience
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan"></div>
                    <p className="text-terminal-text-secondary mt-4 font-mono">
                        <span className="text-terminal-cyan">~$</span> cat experience.log
                    </p>
                </div>

                {/* Experience Timeline */}
                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-terminal-green to-terminal-cyan opacity-50"></div>

                            {/* Experience Card */}
                            <div className="glass-card ml-0 md:ml-20 relative">
                                {/* Timeline Dot */}
                                <div className="absolute -left-20 top-8 hidden md:flex w-16 h-16 rounded-full bg-gradient-to-br from-terminal-green to-terminal-cyan items-center justify-center">
                                    <svg
                                        className="w-8 h-8 text-terminal-bg"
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

                                {/* Header */}
                                <div className="mb-6">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                        <h3 className="text-2xl font-bold text-terminal-text mb-2 md:mb-0">
                                            {exp.company}
                                        </h3>
                                        <span className="font-mono text-terminal-cyan text-sm px-4 py-1 bg-terminal-bg rounded-full inline-block w-fit">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <p className="text-terminal-green font-semibold text-lg mb-1">
                                        {exp.role}
                                    </p>
                                    <p className="text-terminal-text-secondary text-sm flex items-center gap-2">
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                        {exp.location}
                                    </p>
                                </div>

                                {/* Responsibilities */}
                                <div className="mb-6">
                                    <h4 className="font-mono text-terminal-green mb-4 flex items-center gap-2">
                                        <span className="text-terminal-cyan">{">"}</span>
                                        Key Responsibilities & Achievements
                                    </h4>
                                    <ul className="space-y-3">
                                        {exp.responsibilities.map((responsibility, respIndex) => (
                                            <li
                                                key={respIndex}
                                                className="text-terminal-text-secondary flex items-start gap-3 leading-relaxed"
                                            >
                                                <span className="text-terminal-green mt-1 flex-shrink-0">▹</span>
                                                <span>{responsibility}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies Used */}
                                <div className="border-t border-terminal-border pt-4">
                                    <p className="text-terminal-cyan font-mono text-sm mb-3">
                                        Technologies & Tools:
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {exp.technologies.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-3 py-1 bg-terminal-bg border border-terminal-green/30 rounded-full text-xs font-mono text-terminal-text"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
