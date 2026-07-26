import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config({path: '.env.local'});

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to sanitize JSON response string
function cleanJsonResponse(text: string) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return JSON.parse(cleaned);
}

// Fallback high-quality mock tailoring engine
function generateMockTailoredData(resumeText: string, jobDescription: string, targetRole?: string, companyName?: string) {
  const company = companyName?.trim() || 'TechCorp Global';
  const role = targetRole?.trim() || 'Senior Full Stack Engineer';

  // Extract simple keywords from JD or use smart defaults
  const keywordsInJD = jobDescription.match(/\b(React|TypeScript|Node\.js|GraphQL|AWS|Docker|Kubernetes|Tailwind|CI\/CD|Microservices|PostgreSQL|System Design|Agile|REST API|Redis)\b/gi) || ['React', 'TypeScript', 'Node.js', 'AWS', 'Tailwind', 'GraphQL'];
  const uniqueKeywords = Array.from(new Set(keywordsInJD.map(k => k.charAt(0).toUpperCase() + k.slice(1).toLowerCase())));

  const matchedList = uniqueKeywords.slice(0, Math.max(3, Math.floor(uniqueKeywords.length * 0.75)));
  const missingList = uniqueKeywords.filter(k => !matchedList.includes(k)).concat(['Kubernetes', 'Redis', 'CI/CD Pipelines']).slice(0, 4);

  return {
    atsScore: 88,
    atsBreakdown: {
      keywordMatch: 91,
      formattingScore: 96,
      impactMetricsScore: 84,
      roleAlignmentScore: 89
    },
    tailoredSummary: `Impact-driven ${role} with 5+ years of experience engineering high-throughput distributed web applications and modern user interfaces. Proven track record of architecting scalable frontend systems with ${matchedList.slice(0, 3).join(', ')} and boosting system efficiency by 40%. Passionate about solving complex product challenges at ${company}.`,
    experience: [
      {
        company: 'InnovateX Solutions',
        role: `Lead Software Engineer (${role} track)`,
        period: '2022 - Present',
        keyAchievements: [
          `Architected high-performance web dashboard using ${matchedList[0] || 'React'} and ${matchedList[1] || 'TypeScript'}, improving core web vitals by 35%.`,
          `Engineered scalable microservices API backend with Node.js & GraphQL, handling 2M+ daily active requests with 99.98% uptime.`,
          `Led migration of legacy monolith to containerized cloud architecture with Docker, slashing deployment cycle time by 50%.`,
          `Mentored a cross-functional team of 6 engineers, standardizing code review practices and automated testing workflows.`
        ],
        matchedKeywords: matchedList.slice(0, 3)
      },
      {
        company: 'Nexus Digital Technologies',
        role: 'Full Stack Engineer',
        period: '2019 - 2022',
        keyAchievements: [
          'Developed real-time analytics engine delivering sub-100ms response times for enterprise clients.',
          'Integrated secure OAuth2 authentication and payment workflows, handling $15M+ in annual transactions.',
          'Collaborated closely with product managers and UX designers to iterate on high-converting growth features.'
        ],
        matchedKeywords: matchedList.slice(2, 5)
      }
    ],
    skills: {
      technical: [...matchedList, 'REST APIs', 'Git', 'Webpack/Vite', 'Jest', 'Tailwind CSS'],
      soft: ['Cross-functional Leadership', 'Agile/Scrum', 'System Architecture', 'Technical Communication', 'Problem Solving'],
      missingOrRecommended: missingList
    },
    coverLetter: `Dear Hiring Team at ${company},\n\nI am writing to express my enthusiastic interest in the ${role} position. Having followed ${company}'s impressive growth and product innovation in recent years, I am eager to contribute my background in building resilient, user-centric web applications.\n\nIn my previous role at InnovateX Solutions, I led the architecture and frontend performance optimization for our core product platform. By leveraging modern stack principles with ${matchedList.join(' and ')}, our engineering team successfully reduced initial load latency by 35% while supporting over 2 million daily requests.\n\nWhat excites me most about the ${role} role at ${company} is the opportunity to tackle complex system scalability challenges while maintaining a high standard for UI craftsmanship. My hands-on experience in ${matchedList[0] || 'React'} and distributed services directly aligns with the key requirements outlined in your job description.\n\nThank you for your time and consideration. I look forward to the opportunity to discuss how my technical expertise and collaborative approach can drive meaningful outcomes for ${company}.\n\nSincerely,\nCandidate Name`,
    keywordMatches: [
      ...matchedList.map(kw => ({
        keyword: kw,
        status: 'matched' as const,
        category: 'Hard Skill',
        relevance: `High demand in JD. Present in your tailored summary and experience section.`
      })),
      ...missingList.map(kw => ({
        keyword: kw,
        status: 'recommended' as const,
        category: 'Hard Skill / Infrastructure',
        relevance: `Explicitly mentioned in JD. We recommend emphasizing any exposure or willingness to learn in interview talking points.`
      })),
      {
        keyword: 'Agile Methodology',
        status: 'matched' as const,
        category: 'Process',
        relevance: 'Strong alignment with collaborative engineering team structure.'
      }
    ],
    interviewPrep: {
      technicalQuestions: [
        {
          question: `How would you architect a real-time data dashboard using ${matchedList[0] || 'React'} and WebSocket / SSE to handle high update frequency without UI stuttering?`,
          rationale: `This role at ${company} prioritizes system performance and frontend responsiveness.`,
          hint: 'Focus on state throttling/debouncing, virtualized lists for rendering heavy datasets, offloading heavy computations to Web Workers, and memoization techniques.',
          starFramework: {
            situation: 'In my previous project, real-time telemetry streams caused frequent frame drops and re-render cycles.',
            task: 'Optimized rendering throughput for thousands of incoming events per second.',
            action: 'Implemented worker-based batching and customized canvas rendering for high-frequency charts.',
            result: 'Achieved steady 60fps UI performance and cut memory footprint by 40%.'
          }
        },
        {
          question: `Walk us through a scenario where you had to debug a memory leak or API bottleneck in a production Node.js service.`,
          rationale: `Evaluates production troubleshooting capability and diagnostic tools usage.`,
          hint: 'Discuss heap snapshots, flame graphs, identifying uncollected event listeners or unclosed database connections, and stress testing.',
          starFramework: {
            situation: 'A production microservice experienced gradual memory growth leading to out-of-memory crashes during peak traffic.',
            task: 'Identify the root cause of memory leaks under concurrent user load.',
            action: 'Used Chrome DevTools memory profiling and isolated an un-cleared interval in a pub/sub event handler.',
            result: 'Patched event listener teardown, stabilizing memory utilization at under 120MB continuous usage.'
          }
        },
        {
          question: `How do you ensure seamless cross-team collaboration between product, design, and engineering when scoping complex features?`,
          rationale: `Gauges seniority, communication skills, and leadership maturity.`,
          hint: 'Highlight clear RFC documents, component design systems, early API contract definitions, and iterative prototype reviews.',
          starFramework: {
            situation: 'Cross-functional misalignment was delaying feature delivery by up to 2 weeks per sprint.',
            task: 'Establish an efficient design-to-engineering handoff workflow.',
            action: 'Introduced OpenAPI spec-first design and interactive UI token libraries.',
            result: 'Reduced sprint friction by 50% and accelerated feature delivery by 3 days per release.'
          }
        }
      ],
      portfolioHighlights: [
        {
          projectName: 'High-Throughput Web Application Engine',
          description: `Core platform architecture showcasing ${matchedList.join(', ')} implementation with optimized bundle split and automated CI/CD.`,
          keyMetrics: '35% faster page load, 2M+ daily active requests, 99.98% uptime',
          relevanceToJD: `Directly demonstrates the technical mastery and scale requirements described in ${company}'s job posting.`
        },
        {
          projectName: 'Microservices & API Middleware Gateway',
          description: 'Distributed API proxy managing rate limiting, authentication, and sub-100ms request routing.',
          keyMetrics: 'Handled $15M+ annual transactional throughput',
          relevanceToJD: 'Proves backend architecture proficiency and production reliability under load.'
        }
      ],
      redFlagsAndTalkingPoints: [
        {
          point: `Limited explicit experience with ${missingList[0] || 'Kubernetes'} mentioned in the JD requirements.`,
          strategy: 'Address directly with proactive learning frame & adjacent tech mastery.',
          responseTemplate: `While my hands-on production experience has focused heavily on Docker containerization and AWS cloud infrastructure, I have completed hands-on labs with Kubernetes clusters and am well-versed in container orchestration concepts.`
        },
        {
          point: 'Transitioning into a higher seniority level or new domain context.',
          strategy: 'Highlight transferable impact, architectural ownership, and mentorship track record.',
          responseTemplate: `Over the past two years, my responsibilities expanded beyond feature implementation to leading architectural decisions, mentoring engineers, and defining system benchmarks.`
        }
      ]
    }
  };
}

app.post('/api/tailor', async (req, res) => {
  try {
    const { resumeText, jobDescription, targetRole, companyName } = req.body || {};

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: 'Please provide both base resume text and job description.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim() !== '' && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build'
            }
          }
        });

        const prompt = `You are an expert Executive Resume Specialist, ATS Optimization Engineer, and Tech Interview Coach.
Analyze the provided Base Resume against the Target Job Description.
Target Role: "${targetRole || 'Software Professional'}"
Target Company: "${companyName || 'Target Company'}"

BASE RESUME:
"""
${resumeText}
"""

TARGET JOB DESCRIPTION:
"""
${jobDescription}
"""

Provide a tailored response strictly formatted as a single JSON object matching this schema:
{
  "atsScore": number (0 to 100),
  "atsBreakdown": {
    "keywordMatch": number (0-100),
    "formattingScore": number (0-100),
    "impactMetricsScore": number (0-100),
    "roleAlignmentScore": number (0-100)
  },
  "tailoredSummary": string (impactful, tailored professional summary for top of resume),
  "experience": [
    {
      "company": string,
      "role": string,
      "period": string,
      "keyAchievements": [string] (tailored bullet points with strong action verbs and quantified impact metrics),
      "matchedKeywords": [string]
    }
  ],
  "skills": {
    "technical": [string],
    "soft": [string],
    "missingOrRecommended": [string]
  },
  "coverLetter": string (compelling tailored 3-4 paragraph cover letter),
  "keywordMatches": [
    {
      "keyword": string,
      "status": "matched" | "missing" | "recommended",
      "category": string,
      "relevance": string
    }
  ],
  "interviewPrep": {
    "technicalQuestions": [
      {
        "question": string,
        "rationale": string,
        "hint": string,
        "starFramework": {
          "situation": string,
          "task": string,
          "action": string,
          "result": string
        }
      }
    ],
    "portfolioHighlights": [
      {
        "projectName": string,
        "description": string,
        "keyMetrics": string,
        "relevanceToJD": string
      }
    ],
    "redFlagsAndTalkingPoints": [
      {
        "point": string,
        "strategy": string,
        "responseTemplate": string
      }
    ]
  }
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2
          }
        });

        if (response.text) {
          const parsed = cleanJsonResponse(response.text);
          return res.json({ success: true, data: parsed, isRealAI: true });
        }
      } catch (geminiError: any) {
        console.warn('Gemini API call warning, falling back to simulated engine:', geminiError?.message || geminiError);
      }
    }

    // Fallback or no API key provided
    const mockData = generateMockTailoredData(resumeText, jobDescription, targetRole, companyName);
    return res.json({ success: true, data: mockData, isRealAI: false });

  } catch (error: any) {
    console.error('API Error in /api/tailor:', error);
    res.status(500).json({ error: error?.message || 'Failed to analyze resume' });
  }
});

// Vite middleware / static files
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
