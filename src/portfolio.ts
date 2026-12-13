export const intro = {
  greeting: "Hi, I’m Vinayaka.",
  headline: "I build software.",
  summary:
    "I’m a Senior Staff Software Engineer at True Fit. I build shopping assistants, personalization systems and tools that help retailers bring them to their stores.",
  outdoors:
    "I grew up in the Western Ghats. I still head back with a camera and write about the mountains, forests and wildlife I find there.",
}
export const resume =
  "https://github.com/vinayakakv/resume/releases/latest/download/resume.pdf"
export const experience = [
  {
    company: "True Fit",
    logo: "/true-fit.png",
    roles: [
      {
        title: "Senior Staff Software Engineer - 1",
        dates: "Feb 2026 - Present",
        location: "Remote",
        highlights: [
          "Coding Agent-Driven SDLC: Introduced and guided the adoption of a rapid, agent-driven software development lifecycle. Designed AGENTS.md and supporting guidelines, integrated developer tooling through MCP, and established protocols to maintain high code quality while accelerating software delivery.",
          "AI Product Features: Continuously improved the shopping assistant agent by enriching its toolset, introducing behavioral guardrails, establishing automated evaluations, and building an analytics layer. Implemented AI-powered virtual product try-on features.",
          "Configuration-Driven UI Rollout: Designed and implemented A2A workflows to inspect retailer websites, understand existing widget styles, and configure the new UI to achieve pixel-perfect matches. Enabled parallel execution and human-in-the-loop validation, completing 80% of the migration work within a week.",
          "SDK Migration: Modernized the mobile app SDK without requiring any code changes on the retailers’ end by designing and implementing NGINX redirects and backward-compatible server-side shims. Conducted extensive testing across mobile applications to ensure backward compatibility and functional correctness.",
          "Cross-Platform Personalization: Designed and implemented cross-platform identity mapping and fine-grained, role-based access controls using declarative JSON-based policies, enabling consistent personalization and controlled data access across platforms.",
          "Reliability Engineering: Created SigNoz dashboards and alerts using its MCP integration to monitor system performance. Actively participated in incident triage and resolution, and implemented long-term solutions, including distributed cache invalidation. Proactive reliability measures contributed to a relatively incident-free year.",
        ],
      },
      {
        title: "Staff Software Engineer - 1",
        dates: "Jan 2025 - Feb 2026",
        location: "Remote",
        highlights: [
          "MCP: Built an MCP server for True Fit to improve product discovery and size guidance.",
          "Configuration-Driven UI: Actively designing, managing, and implementing a UI that can be configured via JSON, Liquid, and State Machines according to diverse customer needs.",
          "Data Processing Pipelines: Developed LLM-driven pipelines for rich, structured product data extraction and self-hosted an Elasticsearch cluster to store and serve the data.",
          "Multi-Dimensional Recommendations: Improving the core size and fit recommendation engine.",
          "Pipeline Modernization: Led the migration from custom-built data pipelines to a generic, stream-based architecture, reducing cloud costs and increasing processing efficiency.",
        ],
      },
      {
        title: "Senior Software Engineer",
        dates: "Feb 2024 - Jan 2025",
        location: "Remote",
        highlights: [
          "FIG - Client-Side Data Collection Platform: Designed and implemented a JavaScript-based client-side data collection platform to gather real-time data on product availability and attributes from product pages. Achieved deduplication on ~5M events per day using Redis Bloom filters, ensuring accurate and timely data insights.",
          "Embeddable Chatbot for Product Search: Developed an embeddable chat-based personalized product search experience powered by OpenAI GPT-4o, Clickhouse Vector Search, and the CLIP multi-modal embedding model. Employed rank fusion techniques to enhance search relevance and user engagement.",
          "LLM-Driven Data Transformation: Developed data transformation processes using LLMs (OpenAI GPT, Gemini) to extract size charts and taxonomy from product data, reducing manual mapping to a review-only process.",
          "Multi-Dimensional Recommendations:  Core contributor to the design and development of a size and fit recommendation engine that takes into account various product dimensions, including material and fit. Utilized tensor-based matrix libraries in Node.js for efficient computations, and ScyllaDB for fast, horizontally scalable data access.",
          "FluxCD for Kubernetes Deployments: Integrated FluxCD in a GitOps model, replacing custom scripts, to simplify Kubernetes deployments, improving reliability and reducing deployment time from weeks to just one day.",
          "Mentorship and Code Quality: Mentored junior developers by providing guidance, feedback, and support, and conducted regular code reviews to maintain code quality and adherence to best practices. Assisted in onboarding new developers, ensuring a smooth transition into the team and fostering a culture of continuous learning and improvement.",
          "On-Call Support and Incident Management: Actively participated in on-call rotations, providing support and resolving production issues swiftly. Led escalation fixes in a Kaizen manner to ensure that the issues won't repeat.",
        ],
      },
      {
        title: "Software Engineer",
        dates: "Jun 2022 - Feb 2024",
        location: "",
        highlights: [
          "Project Connect - Data Onboarding Platform: Core contributor to Project Connect, a data onboarding platform allowing users to define mapping rules and filters for incoming customer data. This innovation reduced the onboarding timeline from 2-3 weeks to approximately 30 minutes, eliminating the need for intermediate databases and custom shell scripts or SQL for each customer.",
          "Webhook Integration for Returns: Designed and implemented a webhook integration with Loop Returns, enabling the real-time receipt of return data. Leveraging the foundations of Project Connect, this solution provided a seamless onboarding experience requiring only a shared secret, streamlining the process significantly.",
          "Shopify App Implementation: Led the rapid development of a Shopify app for True Fit using a Node.js + TypeScript backend, React frontend, and GKE infrastructure. Expanded market reach to SMEs, increased the customer base from hundreds to thousands, and reduced onboarding time from 3-4 months to 5 minutes.",
          "Developer Tooling and Experience: Enhanced developer productivity by implementing local development environments for real-time feedback and organizing code with monorepos for easier artifact sharing and maintenance.",
          "Infrastructure Contributions: Contributed to the creation and management of Jenkins jobs for ad-hoc tasks. Implemented Terraform modules for efficient log routing to BigQuery and IP reservations. Additionally, deployed several critical services in Kubernetes (K8s) infrastructure, ensuring scalable and reliable service operation.",
        ],
      },
    ],
  },
  {
    company: "Professional development",
    logo: "/vinayaka.png",
    roles: [
      {
        title: "Career break",
        dates: "May 2022",
        location: "Mangaluru, Karnataka, India",
        highlights: [
          "Built my developer portfolio and wrote technical articles at https://vinayakakv.com",
          "Implemented ISR for e-commerce website https://benakastores.com",
          "Developed and Open-Sourced a GraphCMS UI Extension to trigger a remote POST API",
          "Implemented dynamic list item loading for the same e-commerce website, thus improving web metrics",
        ],
      },
    ],
  },
  {
    company: "Mainteny",
    logo: "/mainteny.png",
    roles: [
      {
        title: "Backend and DevOps Engineer",
        dates: "Aug 2021 - Apr 2022",
        location: "",
        highlights: [
          "Infrastructure as Code Migration: Led the successful migration of the company's entire AWS infrastructure -- including VPC, RDS, EKS, Lambda, Route53, and S3—to Infrastructure as Code using Pulumi and TypeScript. The migration was executed with zero downtime, ensuring seamless continuity for the business operations.",
          "Automated Data Onboarding Tool: Developed a robust and configurable Node.js script for onboarding customer data onto the platform. This tool streamlined the process, eliminating the need for custom logic for each customer, significantly reducing the time and effort required for onboarding.",
          "Full-Stack Development: Contributed to both frontend and backend development across the stack. Played a key role in UI design review and implementation of specific features using React, and supported backend services written in Kotlin.",
          "CI/CD Pipeline Optimization: Spearheaded the configuration and optimization of CI/CD pipelines in GitLab for multiple projects, including infrastructure projects. Enabled the ability to preview and apply infrastructure changes through a merge process, enhancing the efficiency and reliability of deployments.",
          "Cross-Functional Collaboration: Worked closely with the CTO and other software developers to design, build, and deploy these projects. Facilitated open communication and regular feedback loops, ensuring alignment with company goals and technical standards.",
        ],
      },
    ],
  },
]
export const mountain =
  import.meta.env.PUBLIC_TOP_MOUNTAIN_URL ||
  "https://top-mountain.vinayakakv.com/"
export const projects = [
  {
    id: "search",
    title: "Conversational search",
    category: "True Fit · AI & search",
    summary: "Helping shoppers describe what they want in their own words.",
    approach:
      "I built an embeddable chat experience for product discovery. GPT-4o interprets the conversation, and CLIP embeddings let us compare a description with catalog images. We store and search the vectors in ClickHouse.",
    decision:
      "A product can be a strong visual match and a poor fit for a shopper’s preferences. I used rank fusion to combine results from different signals without assuming their raw scores were comparable.",
    links: [["Building a Search Engine", "/blog/hybrid-serch/"]],
  },
  {
    id: "shopify",
    title: "True Fit for Shopify",
    category: "True Fit · Commerce",
    summary:
      "Getting merchants from installation to size recommendations in minutes.",
    approach:
      "I led development of a Shopify app that brought True Fit to smaller retailers. We built the merchant interface in React and ran the Node.js and TypeScript backend on Google Kubernetes Engine.",
    decision:
      "The earlier integration took three to four months. Packaging the setup as an app brought onboarding down to five minutes and let thousands of merchants use the service.",
    links: [["Engineering retrospectives", "/blog/"]],
  },
  {
    id: "top-mountain",
    title: "Top Mountain",
    category: "Independent · WebGL & geospatial",
    summary:
      "Explore a ridge in the Western Ghats as the light and weather change.",
    approach:
      "I built a 3D landscape in Three.js using elevation samples and satellite imagery. A detailed mesh covers the summit, while lower-resolution terrain extends the view across 200 km of the Western Ghats.",
    decision:
      "I wanted the mountain to feel familiar at any hour. The sky follows the local positions of the sun, moon and stars. Regional forecasts guide the wind and cloud layers. You can also choose a date and time, then share the view with a link.",
    links: [
      ["Open the playground ↗", mountain],
      ["Source on GitHub ↗", "https://github.com/vinayakakv/top-mountain"],
      [
        "Read the Mountainology story ↗",
        "https://me.vinayakakv.com/p/the-top-mountain",
      ],
    ],
  },
  {
    id: "benaka",
    title: "Benaka Malnad Stores",
    category: "Independent · Storefront",
    summary:
      "Rebuilding our online store and giving editors control over product updates.",
    approach:
      "I moved the shop from a no-code platform to Next.js. In this version, GraphCMS held product content and MongoDB stored orders. Static pages kept the catalog fast, but publishing a change needed another step.",
    decision:
      "I built a GraphCMS extension that let an editor regenerate a product page directly from the CMS. That kept routine catalog changes independent of a full site deployment.",
    links: [
      ["Visit the store ↗", "https://benakastores.com"],
      ["From No-Code to Code", "/blog/no-code-migration/"],
      ["Exploring NextJS ISR", "/blog/nextjs-isr/"],
    ],
  },
  {
    id: "connect",
    title: "Project Connect",
    category: "True Fit · Data platform",
    summary:
      "Turning weeks of retailer data onboarding into a half-hour setup.",
    approach:
      "Each new data feed used to need custom SQL or shell scripts. I helped build a platform where users could define mapping rules and filters for incoming data.",
    decision:
      "Moving those transformations into configuration removed intermediate databases and cut setup from two or three weeks to around 30 minutes. I reused the same foundation to integrate return events from Loop Returns.",
    links: [],
  },
  {
    id: "cloud",
    title: "Infrastructure as code",
    category: "Mainteny · Infrastructure",
    summary: "Moving existing AWS infrastructure into Pulumi without downtime.",
    approach:
      "I led the migration of our AWS environment to TypeScript and Pulumi. The scope included networking, Kubernetes, databases, DNS and serverless functions.",
    decision:
      "We brought infrastructure changes into GitLab CI so reviewers could see a preview before merging. The existing services stayed online throughout the migration.",
    links: [["Read about Pulumi", "/blog/pulumification/"]],
  },
  {
    id: "pi",
    title: "Self-hosting with a Pi",
    category: "Personal · Home lab",
    summary:
      "Exploring what it takes to run services from home on a Raspberry Pi.",
    approach:
      "My home lab gives me a place to experiment with networking and deployment on hardware I manage myself.",
    decision:
      "Running services at home means taking responsibility for their availability. I’ve documented my setup and how it has evolved in my engineering notes.",
    links: [
      ["Self-hosting with a Pi", "/blog/self-hosting-with-pi/"],
      ["2026 in review", "/blog/2026-review/"],
    ],
  },
]
export const selectedWriting = [
  "hybrid-serch",
  "splitting-microservice",
  "dear-sir-you-have-built-kubernetes",
  "2026-review",
]
