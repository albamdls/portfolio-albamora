export type CertificationStatus = "completed" | "in_progress" | "planned"

export type Certification = {
    title: string
    issuer: string
    code?: string
    status: CertificationStatus
    badgeSrc: string
    badgeAlt?: string
    skills?: string[]
    credentialUrl?: string
}

export const certifications: Certification[] = [
    {
        title: "AWS Certified Cloud Practitioner",
        code: "CLF-C02",
        issuer: "Amazon Web Services",
        status: "completed",
        badgeSrc: "/badges/aws-clf-c02.png",
        badgeAlt: "AWS Cloud Practitioner badge",
        skills: [
            "Cloud fundamentals",
            "IAM",
            "S3 / EC2 basics",
            "Pricing & Billing",
            "Well-Architected Framework",
            "Shared Responsibility Model",
        ],
    },
]