// Work, school, skills, certificates and awards.
export const work = {
  title: 'Where I’ve worked',
  items: [
    ['Jan to Apr 2027', 'Teaching Assistant', 'University of Ottawa', ['Labs, tutorials, office hours and grading for Databases I'], 'starts in January'],
    ['Oct to Dec 2026', 'AI Evaluation Engineer', 'Outlier, contract', ['Built test tasks for AI agents: the situation, the data, the prompts and the scoring rules', 'Checked if the tasks were hard enough, and graded how the agents did']],
    ['Sep to Dec 2026', 'Exceptional Software Engineer', 'Mercor, contract', ['Judged code written by Claude (Anthropic): is it correct, safe, fast and clean?', 'Wrote the ideal solutions to coding problems']],
    ['Aug 2022 to Aug 2026', 'Associate Software Engineer, then Software Engineer', 'Shell, Bangalore', ['Software, data and AI for a platform that watches over equipment at 40+ sites'], null, '#shell'],
    ['Jul to Oct 2021', 'UI/UX Design Intern', 'Engineer’s Cradle, Vellore', ['Designed high-fidelity Figma prototypes for a career mentorship platform for engineering students', 'Collaborated with developers to build responsive frontend interfaces that work across devices', 'Established a design system and component library that streamlined design-to-engineering hand-off']],
  ],
};
export const school = {
  title: 'Where I’ve studied',
  items: [
    { big: '2028', cap: 'expected to finish in September', name: 'University of Ottawa', what: 'Master of Computer Science, Applied Artificial Intelligence, with co-op', years: 'Since September 2026',
      l: [['Fall 2026', 'Machine Learning, Data Management, Applications of NLP and ML in Software Engineering'], ['Winter 2027, enrolled', 'Deep Learning and Reinforcement Learning, Natural Language Processing, Ethics for AI']] },
    { big: '9.45', cap: 'CGPA out of 10', name: 'Vellore Institute of Technology', what: 'Bachelor of Technology in Computer Science and Engineering', years: 'July 2018 to May 2022',
      l: [['Software', 'Data Structures and Algorithms, Software Engineering, Java, Operating Systems, Networks'], ['Data and AI', 'Databases, Machine Learning, Artificial Intelligence, Statistics, Data Visualization, Web Mining'], ['Security', 'Cryptography, Network Security, Cyber Forensics']] },
  ],
};
// Two lists per group: used at work, and used in my studies or own projects.
export const skills = {
  title: 'What I work with',
  key: ['Used at work', 'Used in my studies and own projects'],
  groups: [
    ['Languages', ['Python', 'C#', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'HTML', 'CSS'], ['Swift', 'C', 'C++']],
    ['Web and APIs', ['.NET Core', 'React', 'Next.js', 'Spring Boot', 'FastAPI', 'GraphQL', 'REST', 'OData', 'WebSockets', 'EF Core'], ['Vite', 'SwiftUI', 'Supabase']],
    ['Data', ['Databricks', 'PySpark', 'Delta tables', 'Azure Data Factory', 'Unity Catalog', 'Microsoft Fabric', 'Great Expectations', 'Azure SQL', 'PostgreSQL', 'MongoDB', 'Event Hubs', 'pandas', 'Power BI', 'Excel'], ['DuckDB', 'dbt', 'PostGIS']],
    ['AI and machine learning', ['PyTorch', 'scikit-learn', 'SciPy', 'MLflow', 'Hugging Face', 'LoRA', 'vLLM', 'RAG', 'AI agents', 'MCP', 'LangChain', 'LangGraph', 'Microsoft Foundry', 'Azure AI Search', 'pgvector', 'RAGAS', 'Langfuse', 'Prompt engineering'], ['XGBoost', 'SHAP', 'Ollama', 'Apple Foundation Models']],
    ['Cloud', ['Azure', 'AWS', 'Amazon S3', 'AWS Lambda', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'GitHub Actions', 'Azure DevOps', 'Linux', 'OpenTelemetry'], ['Vercel', 'AWS CDK', 'DynamoDB', 'Amazon SQS', 'Amazon SES', 'EventBridge', 'CloudWatch', 'IAM']],
    ['Quality and teamwork', ['Test-driven development', 'xUnit', 'Jest', 'Cypress', 'Code reviews', 'Agile (Scrum)', 'Git', 'Figma', 'Claude', 'GitHub Copilot'], []],
  ],
};
export const learn = {
  title: 'I keep learning.',
  award: { n: '3×', name: 'Service Recognition Award', by: 'Shell, December 2023 to December 2025', t: 'For going above and beyond with new solutions.' },
  certs: [
    ['Azure Fundamentals (AZ-900)', 'Microsoft', 'Feb 2024'],
    ['Certified in Cybersecurity (CC)', 'ISC2', 'Mar 2024'],
    ['Certified Security Analyst, Gold', 'NASSCOM', 'Sep 2021'],
    ['Application Security Vulnerability Testing', 'NASSCOM', 'Aug 2021'],
  ],
  courses: [
    ['AI', [
      ['Fundamentals of MCP', 'Hugging Face', 'Jan 2026'], ['AI for Accessibility', 'Udacity', 'Jan 2026'], ['Intro to Agents', 'Hugging Face', 'Oct 2025'], ['Building a RAG Solution from Scratch', 'LinkedIn', 'Sep 2025'],
      ['PyTorch Essential Training: Deep Learning', 'LinkedIn', 'Sep 2025'], ['Essentials of Prompt Engineering', 'AWS', 'Sep 2025'], ['Discovering Ethical AI', 'Udacity', 'Aug 2025'], ['Introduction to Generative AI', 'Google', 'Aug 2025'],
      ['Introduction to Large Language Models', 'LinkedIn', 'Aug 2025'], ['Discovering AI and Machine Learning', 'Udacity', 'Jul 2025'],
    ]],
    ['Software', [
      ['Docker for the Absolute Beginner', 'Udemy', 'Jul 2025'], ['Discovering APIs', 'Udacity', 'Jul 2025'], ['Introduction to Python', 'Udacity', 'Jul 2025'], ['Green Software for Practitioners', 'Linux Foundation', 'May 2025'],
      ['Next.js 15 & React, 40 hours', 'Udemy', 'Oct 2024'], ['GraphQL by Example', 'Udemy', 'Oct 2024'], ['Hello React', 'Udemy', 'Oct 2024'], ['DevOps, CI/CD for Beginners', 'Udemy', 'Oct 2024'],
      ['Software Developer Bootcamp', 'Construx', 'Apr 2023'], ['Fundamentals of Parallelism', 'Coursera', 'Jun 2019'],
    ]],
  ],
};
