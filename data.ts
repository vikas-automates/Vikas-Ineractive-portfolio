import { ResumeData } from './types';

export const RESUME: ResumeData = {
  personal: {
    name: "VIKAS KUMAR",
    role: "QA Automation Analyst | AI-Assisted Testing & CI/CD",
    location: "London, ON (Open to Remote)",
    email: "vkvikaskumar447@gmail.com",
    summary: "QA Automation Analyst with 8+ years in software testing. I build test automation with Playwright, TypeScript and Selenium, and the AI-assisted workflows around it: agents that help design, write, run and triage tests, with a person reviewing their output before it counts. Shortened the testing cycle by 70–75%, cut CI pipeline code by 62% across 5 repositories, and improved team efficiency by 35%."
  },
  skills: [
    { name: "Test automation", items: ["Playwright", "Selenium", "Cucumber / Serenity BDD", "API testing (Postman, REST, SOAP)"] },
    { name: "Languages", items: ["TypeScript", "Java", "Python", "SQL"] },
    { name: "CI/CD & cloud", items: ["GitLab CI", "Jenkins", "GitHub Actions", "Docker", "AWS"] },
    { name: "AI tooling", items: ["Claude Code", "Model Context Protocol (MCP)", "GitHub Copilot", "Agent workflows"] },
  ],
  projects: [
    {
      name: "Sketchpad MCP",
      summary: "An MCP server that gives AI chats a whiteboard. You sketch a system design, the AI receives it as structured components and connections instead of a blurry image, and draws its feedback back onto your sketch.",
      highlights: [
        "Turns freehand drawings, including finger-drawn ones on a phone, into components, boundaries and connections, plus a Mermaid version.",
        "Renders inside the chat in clients that support MCP Apps, and falls back to a browser page for terminal clients like Claude Code.",
        "Lets the AI draw full diagrams itself, auto-laid-out with ELK, with layout warnings and a PNG preview.",
        "Tested in CI with Vitest plus Playwright end-to-end runs on desktop, mobile and the hosted Cloudflare Worker.",
      ],
      tech: ["TypeScript", "MCP SDK", "React", "Excalidraw", "ELK", "Vitest", "Playwright", "Cloudflare Workers"],
      repoUrl: "https://github.com/vikas-automates/sketchpad-mcp",
      image: {
        src: "./projects/sketchpad-mcp.webp",
        alt: "A hand-drawn chat backend diagram, and below it the same diagram with the AI's feedback: a sticky note asking where messages wait when the receiver is offline, and a suggested message store drawn in dashed purple.",
      },
    },
    {
      name: "This portfolio's quality gates",
      summary: "The site you're reading runs through the same checks I'd put on a production app before any change goes live.",
      highlights: [
        "Every pull request runs a dependency audit, a type check and a production build.",
        "A script scans the built files for anything that looks like an API key, because a static site has no server to hide secrets on.",
        "Playwright tests run on desktop and mobile Chromium against the production build, with axe-core checks against WCAG 2.1 AA.",
        "A Content-Security-Policy limits the page to its own scripts.",
      ],
      tech: ["Playwright", "axe-core", "GitHub Actions", "TypeScript", "Vite"],
      repoUrl: "https://github.com/vikas-automates/Vikas-Ineractive-portfolio",
    },
  ],
  experience: [
    {
      company: "J.D. Power",
      role: "QA Automation Analyst",
      location: "London, ON (Remote)",
      period: "March 2022 – Present",
      tech: ["Playwright", "TypeScript", "Serenity BDD", "Cucumber", "Selenium", "Java", "Docker", "AWS", "GitLab CI", "Jenkins", "SQL", "Claude", "GitHub Copilot"],
      details: [
        "Build and maintain test automation frameworks (Playwright, TypeScript, Serenity BDD, Cucumber) covering 500+ scenarios for automotive intelligence products.",
        "Work in an AI-first delivery workflow where agents help design tests, generate automation code, run suites and triage failures. I review what the agents produce and verify findings before they become defects.",
        "Shortened the testing cycle by 70–75% with AI-assisted test design, scripting and triage.",
        "Consolidated CI pipelines across 5 repositories, cutting pipeline code by 62%.",
        "Use Claude and GitHub Copilot to speed up automation scripting, reaching up to 3x faster test development.",
        "Maintain GitLab CI/CD pipelines with Docker and AWS, and improved team efficiency by 35% through process changes tracked with JIRA metrics.",
        "Presented \"Practical prompting for testers\" as part of an internal, organization-wide AI training program.",
        "Help 2–3 QA teammates adopt AI tools in their day-to-day testing.",
        "Validate data with SQL against MS SQL Server and NoSQL stores.",
        "Started on Selenium, Java, Maven and Jenkins, covering integration, system and acceptance testing for B2B web applications and triaging defects from UAT, regression and smoke runs."
      ]
    },
    {
      company: "CGI (Financial Services Client)",
      role: "Automation Tester",
      location: "Remote",
      period: "April 2021 – February 2022",
      tech: ["Java", "Selenium", "Cucumber BDD", "Maven", "Jenkins"],
      details: [
        "Designed and implemented test automation frameworks using Java, Selenium, Cucumber BDD.",
        "Reduced regression testing time by 60% by converting 100+ manual test cases into reusable automated scripts.",
        "Configured and maintained Jenkins CI/CD pipelines for continuous integration.",
        "Collaborated with development teams to implement shift-left testing practices."
      ]
    },
    {
      company: "The Peer Group (Manufacturing Client)",
      role: "Automation Tester",
      location: "Remote",
      period: "May 2019 – March 2021",
      tech: ["Java", "Selenium", "BDD", "SoapUI", "Postman"],
      details: [
        "Built automation frameworks using Java, Selenium, and BDD methodology (200+ scenarios).",
        "Reduced manual testing efforts by 70% through Jenkins-integrated automated execution.",
        "Executed comprehensive API testing using Postman and SoapUI for RESTful/SOAP services.",
        "Implemented cross-browser testing strategies and mobile testing on iOS and Android."
      ]
    },
    {
      company: "Echo Exit Webcorner",
      role: "QA Analyst",
      location: "India",
      period: "2015 – 2016",
      tech: ["Manual Testing", "Regression", "Web/Mobile"],
      details: [
        "Executed functional, regression, and integration testing across web and mobile platforms.",
        "Reduced manual testing time by 50% through automation initiatives."
      ]
    }
  ],
  education: [
    {
      degree: "Post-Graduate Diploma",
      school: "Conestoga College, Ontario",
      year: "2016 – 2019"
    },
    {
      degree: "Bachelor of Engineering in Mechanical Engineering",
      school: "Graduated",
      year: "June 2015"
    }
  ],
  certifications: [
    { 
        name: "ISTQB® Certified Tester", 
        issuer: "Foundation Level | iSQI",
        url: "https://app.skillsclub.com/credential/58652-b436e6c4706431e857fadc98ba6fec8674377c89904264bcb94e1e8362a912f2"
    },
    { 
        name: "AWS Certified Cloud Practitioner", 
        issuer: "Amazon Web Services",
        url: "https://www.credly.com/badges/1713094d-ad9c-415e-973e-529e7520be7d/linked_in_profile"
    },
    { 
        name: "Intro to Gen AI & LLMs", 
        issuer: "Google Cloud",
        url: "https://www.coursera.org/account/accomplishments/specialization/G1Q0YLAU7AXA"
    },
    { 
        name: "MCP Servers and Automation", 
        issuer: "ShiftSync",
        url: "https://credsverse.com/credentials/74ba4580-56c7-42a8-87e6-e0053fb19e62"
    }
  ],
  // The first four are featured in the highlights grid; all appear under Key Achievements.
  achievements: [
    { title: "Shorter Testing Cycle", figure: "70–75%", description: "Shortened the testing cycle by 70–75% with AI-assisted test design, scripting and triage." },
    { title: "Leaner Pipelines", figure: "62%", description: "Cut CI pipeline code by 62% across 5 repositories." },
    { title: "Velocity Increase", figure: "3X", description: "3X faster test development with AI." },
    { title: "Efficiency Boost", figure: "35%", description: "Improved team efficiency by 35%." },
    { title: "Regression Cut", figure: "60%", description: "Reduced regression testing time by 60%." },
    { title: "Test Migration", figure: "200+", description: "Migrated 200+ tests to automation." }
  ]
};