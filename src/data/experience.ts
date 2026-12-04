export type ExperienceItem = {
    title: string
    company: string
    startDate: string
    endDate: string
    description: string[]
    skills: string[]
}

export const experience: ExperienceItem[] = [
    {
        title: "QA Automation Engineer",
        company: "Duagon Iberia",
        startDate: "Oct 2026",
        endDate: "Present",
        description: [
            "Test automation and quality assurance, working with Python and JIRA.",
        ],
        skills: ["Python", "JIRA", "Test Automation", "QA"]
    },
    {
        title: "AI & Test Automation Engineer (Intern)",
        company: "Duagon Iberia",
        startDate: "Jun 2026",
        endDate: "Sep 2026",
        description: [
            "Internship focused on AI and test automation.",
        ],
        skills: ["Python", "JIRA", "Test Automation", "AI"]
    },
    {
        title: "Software Developer (Intern)",
        company: "Siemens",
        startDate: "Sep 2025",
        endDate: "Jun 2026",
        description: [
            "Designed, developed and maintained backend APIs using Python and Flask, supporting internal tools and automation workflows used across the team.",
            "Worked in an international corporate environment following modern software engineering practices."
        ],
        skills: ["Python", "Flask", "Streamlit", "Kubernetes", "Software Development"]
    },
    {
        title: "Software Developer Intern",
        company: "Siemens Mobility S.L.U.",
        startDate: "Mar 2025",
        endDate: "Jun 2025",
        description: [
            "Supported software development tasks with a focus on front-end technologies.",
            "Designed and implemented user interface components.",
            "Collaborated with multidisciplinary teams in a hybrid working environment.",
            "Gained experience working on real-world software projects within a corporate setting."
        ],
        skills: ["Front-End Development", "Software Development", "UI Development", "Teamwork"]
    }
]