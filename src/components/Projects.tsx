const Projects = () => {
    const projects = [
        {
            title: "CI/CD Pipeline Automation",
            description:
                "Designed and implemented automated CI/CD pipelines using GitHub Actions and Jenkins for multiple microservices, reducing deployment time by 60% and minimizing manual errors.",
            technologies: ["GitHub Actions", "Jenkins", "Docker", "Azure DevOps"],
            outcomes: [
                "60% faster deployment cycles",
                "Zero-downtime deployments",
                "Automated testing integration",
            ],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                </svg>
            ),
        },
        {
            title: "Dockerized Web Applications",
            description:
                "Containerized multiple legacy applications using Docker, created Docker Compose configurations for local development, and deployed to Azure Container Instances for production.",
            technologies: ["Docker", "Docker Compose", "Azure", "Nginx"],
            outcomes: [
                "Consistent dev/prod environments",
                "Simplified deployment process",
                "Improved resource utilization",
            ],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                </svg>
            ),
        },
        {
            title: "Linux Server Infrastructure Management",
            description:
                "Managed and maintained production Linux servers (Ubuntu, CentOS), automated routine tasks with Bash scripts, and implemented monitoring solutions for 99.9% uptime.",
            technologies: ["Linux", "Bash", "Prometheus", "Grafana", "Systemd"],
            outcomes: [
                "99.9% server uptime achieved",
                "Automated 80% of routine tasks",
                "Real-time monitoring dashboard",
            ],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                </svg>
            ),
        },
        {
            title: "Infrastructure as Code Implementation",
            description:
                "Developed Terraform configurations to provision and manage Azure cloud infrastructure, enabling version-controlled, repeatable infrastructure deployments.",
            technologies: ["Terraform", "Azure", "Git", "Azure CLI"],
            outcomes: [
                "Infrastructure versioning",
                "90% faster provisioning",
                "Reduced configuration drift",
            ],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                </svg>
            ),
        },
    ];

    return (
        <section id="projects" className="terminal-section bg-terminal-bg-secondary/50">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="terminal-heading text-3xl md:text-4xl font-bold mb-4">
                        Featured Projects
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan"></div>
                    <p className="text-terminal-text-secondary mt-4 font-mono">
                        <span className="text-terminal-cyan">~$</span> ls -la projects/
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass-card group hover:border-terminal-cyan"
                        >
                            {/* Project Icon */}
                            <div className="mb-4 text-terminal-green group-hover:text-terminal-cyan transition-colors">
                                {project.icon}
                            </div>

                            {/* Project Title */}
                            <h3 className="text-xl font-bold text-terminal-text mb-3 group-hover:text-terminal-green transition-colors">
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p className="text-terminal-text-secondary mb-4 leading-relaxed">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="mb-4">
                                <p className="text-terminal-green font-mono text-xs mb-2">
                                    Technologies:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-3 py-1 bg-terminal-bg border border-terminal-green/30 rounded-full text-xs font-mono text-terminal-text"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Outcomes */}
                            <div className="border-t border-terminal-border pt-4">
                                <p className="text-terminal-cyan font-mono text-xs mb-2">
                                    Key Outcomes:
                                </p>
                                <ul className="space-y-2">
                                    {project.outcomes.map((outcome, outcomeIndex) => (
                                        <li
                                            key={outcomeIndex}
                                            className="text-terminal-text-secondary text-sm flex items-start gap-2"
                                        >
                                            <span className="text-terminal-green mt-1">✓</span>
                                            <span>{outcome}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
