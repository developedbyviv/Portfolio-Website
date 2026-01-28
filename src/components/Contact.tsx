const Contact = () => {
    const contactMethods = [
        {
            name: "Email",
            value: "your.email@example.com",
            href: "mailto:your.email@example.com",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                </svg>
            ),
            description: "Send me an email",
        },
        {
            name: "LinkedIn",
            value: "linkedin.com/in/yourusername",
            href: "https://linkedin.com/in/yourusername",
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            description: "Connect on LinkedIn",
        },
        {
            name: "GitHub",
            value: "github.com/yourusername",
            href: "https://github.com/yourusername",
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
            ),
            description: "View my projects",
        },
    ];

    return (
        <section id="contact" className="terminal-section">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        <span className="text-gradient">Get In Touch</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-terminal-green to-terminal-cyan mx-auto mb-4"></div>
                    <p className="text-terminal-text-secondary font-mono">
                        <span className="text-terminal-cyan">~$</span> contact --mode=professional
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Introduction */}
                    <div className="glass-card mb-8 text-center">
                        <p className="text-terminal-text leading-relaxed mb-4">
                            I'm currently open to new DevOps Engineer opportunities in the{" "}
                            <span className="text-terminal-green font-semibold">₹10-12 LPA</span> range.
                        </p>
                        <p className="text-terminal-text-secondary leading-relaxed">
                            Whether you have a question, want to discuss a potential opportunity, or just want to
                            connect, feel free to reach out. I'll get back to you as soon as possible!
                        </p>
                    </div>

                    {/* Contact Methods */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {contactMethods.map((method, index) => (
                            <a
                                key={index}
                                href={method.href}
                                target={method.name !== "Email" ? "_blank" : undefined}
                                rel={method.name !== "Email" ? "noopener noreferrer" : undefined}
                                className="glass-card group text-center hover:border-terminal-cyan"
                            >
                                <div className="flex justify-center mb-4 text-terminal-green group-hover:text-terminal-cyan transition-colors">
                                    {method.icon}
                                </div>
                                <h3 className="text-terminal-text font-mono font-semibold mb-2">
                                    {method.name}
                                </h3>
                                <p className="text-terminal-text-secondary text-sm mb-2 break-all">
                                    {method.value}
                                </p>
                                <p className="text-terminal-cyan text-xs font-mono">
                                    {method.description} →
                                </p>
                            </a>
                        ))}
                    </div>

                    {/* Resume Download Button */}
                    <div className="text-center mb-8">
                        <a
                            href="/resume.pdf"
                            download
                            className="btn-primary inline-flex items-center gap-3 text-lg px-8 py-4"
                        >
                            <svg
                                className="w-6 h-6"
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
                    </div>

                    {/* Additional Info */}
                    <div className="glass-card border-terminal-green/50">
                        <div className="flex items-start gap-4">
                            <svg
                                className="w-6 h-6 text-terminal-green flex-shrink-0 mt-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <div>
                                <h4 className="text-terminal-green font-mono mb-2">
                                    Quick Response Guaranteed
                                </h4>
                                <p className="text-terminal-text-secondary text-sm leading-relaxed">
                                    I typically respond to emails within 24 hours. For urgent inquiries, please
                                    mention "URGENT" in the subject line, and I'll prioritize your message.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
