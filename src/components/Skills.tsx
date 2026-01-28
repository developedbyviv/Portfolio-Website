const Skills = () => {
    const skillCategories = [
        {
            category: "Cloud Platforms",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                </svg>
            ),
            skills: [
                { name: "Microsoft Azure", level: "AZ-900 Certified" },
                { name: "Azure DevOps", level: "Intermediate" },
            ],
        },
        {
            category: "CI/CD Tools",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                </svg>
            ),
            skills: [
                { name: "GitHub Actions", level: "Advanced" },
                { name: "Jenkins", level: "Intermediate" },
                { name: "Azure Pipelines", level: "Intermediate" },
            ],
        },
        {
            category: "Containers & Orchestration",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                </svg>
            ),
            skills: [
                { name: "Docker", level: "Advanced" },
                { name: "Kubernetes", level: "Intermediate" },
                { name: "Docker Compose", level: "Advanced" },
            ],
        },
        {
            category: "Infrastructure & Scripting",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                </svg>
            ),
            skills: [
                { name: "Linux Administration", level: "Advanced" },
                { name: "Bash Scripting", level: "Advanced" },
                { name: "Git & GitHub", level: "Advanced" },
                { name: "Terraform", level: "Basic" },
            ],
        },
        {
            category: "Monitoring & Observability",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
            ),
            skills: [
                { name: "Prometheus", level: "Basic" },
                { name: "Grafana", level: "Basic" },
                { name: "Azure Monitor", level: "Intermediate" },
            ],
        },
        {
            category: "Other Tools",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                </svg>
            ),
            skills: [
                { name: "Nginx", level: "Intermediate" },
                { name: "Ansible", level: "Basic" },
                { name: "VS Code", level: "Advanced" },
            ],
        },
    ];

    return (
        <section id="skills" className="terminal-section">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="terminal-heading text-3xl md:text-4xl font-bold mb-4">
                        Technical Skills
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan"></div>
                    <p className="text-terminal-text-secondary mt-4 font-mono">
                        <span className="text-terminal-cyan">~$</span> cat skills.txt
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="glass-card group"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="text-terminal-green group-hover:text-terminal-cyan transition-colors">
                                    {category.icon}
                                </div>
                                <h3 className="font-mono text-terminal-green text-lg font-semibold">
                                    {category.category}
                                </h3>
                            </div>
                            <ul className="space-y-3">
                                {category.skills.map((skill, skillIndex) => (
                                    <li key={skillIndex} className="flex items-center justify-between">
                                        <span className="text-terminal-text flex items-center gap-2">
                                            <span className="text-terminal-cyan text-xs">▹</span>
                                            {skill.name}
                                        </span>
                                        <span className="text-terminal-text-muted text-xs font-mono px-2 py-1 bg-terminal-bg rounded">
                                            {skill.level}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Additional Skills as Badges */}
                <div className="mt-12">
                    <h3 className="font-mono text-terminal-green mb-6 flex items-center gap-2">
                        <span className="text-terminal-cyan">{">"}</span>
                        Quick Reference
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {[
                            "Linux",
                            "Azure",
                            "Docker",
                            "Kubernetes",
                            "Git",
                            "Bash",
                            "CI/CD",
                            "GitHub Actions",
                            "Jenkins",
                            "Terraform",
                            "Ansible",
                            "Prometheus",
                            "Grafana",
                            "Nginx",
                            "Azure DevOps",
                        ].map((skill, index) => (
                            <span key={index} className="skill-badge">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
