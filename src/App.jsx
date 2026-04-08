import React, { useEffect, useState, useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Briefcase, GraduationCap, Award, CheckCircle2, ChevronRight, Download, Trophy, Cpu, Code2, Database, BarChart3, Cloud, Settings, Hexagon, Globe, ExternalLink, Languages } from 'lucide-react';

// Specialized Icon Component to handle multiple sources (Simple Icons, Direct URLs, Fallbacks)
const TechIcon = ({ skill }) => {
    const iconUrl = skill.url || `https://cdn.simpleicons.org/${skill.slug}`;

    return (
        <div className="flex flex-col items-center gap-0.5 group">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center p-1 shadow-sm border border-slate-100 group-hover:border-blue-500 transition-all">
                <img
                    src={iconUrl}
                    alt={skill.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${skill.name}&backgroundColor=f1f5f9&fontSize=40`;
                    }}
                />
            </div>
            <span className="text-[5.5px] font-black text-slate-500 group-hover:text-blue-600 text-center uppercase leading-none truncate w-full">{skill.name}</span>
        </div>
    );
};

// Sophisticated Multi-Peak Area Chart for Languages (Inspired by Streamgraphs/Music Sales Charts)
const LanguageAreaChart = ({ languages }) => {
    // Palette inspired by the user's reference image
    const palettes = [
        { fill: "#004a8f", label: "Malayalam" }, // Deep Blue (Compact Disc)
        { fill: "#278e82", label: "English" },   // Teal (Cassette)
        { fill: "#de7c4c", label: "Hindi" },     // Terracotta (Vinyl)
        { fill: "#8a7db3", label: "Tamil" }      // Soft Purple (Streaming/Other)
    ];

    return (
        <div className="relative mt-2 w-full">
            <div className="h-28 w-full bg-slate-50/50 rounded-lg p-1 border border-slate-200/50 shadow-inner overflow-hidden">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 200 100" preserveAspectRatio="none">
                    {languages.map((lang, idx) => {
                        const color = palettes[idx % palettes.length].fill;
                        const peakHeight = lang.level * 0.9;
                        const xBase = 30 + idx * 45; // Spread horizontally
                        const width = 60 + (lang.level / 10); // Wider base for higher level

                        // Organic Bezier Mountain Path
                        const path = `M ${xBase - width},100 
                                      C ${xBase - width / 2},100 ${xBase - width / 4},${100 - peakHeight} ${xBase},${100 - peakHeight}
                                      C ${xBase + width / 4},${100 - peakHeight} ${xBase + width / 2},100 ${xBase + width},100 Z`;

                        return (
                            <g key={idx} className="mix-blend-multiply opacity-90 transition-all duration-700 hover:opacity-100">
                                <path
                                    d={path}
                                    fill={color}
                                    className="drop-shadow-sm"
                                />
                                {/* Internal Label for Peaks */}
                                {lang.level >= 50 && (
                                    <text
                                        x={xBase}
                                        y={102 - peakHeight / 2}
                                        fontSize="5"
                                        fontWeight="900"
                                        fill="white"
                                        textAnchor="middle"
                                        className="uppercase tracking-widest pointer-events-none drop-shadow-md select-none"
                                    >
                                        {lang.name}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>

            {/* Strategic Labels & Notes */}
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 px-1">
                {languages.map((lang, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b border-slate-100 pb-0.5">
                        <div className="flex items-center gap-1.5 leading-none">
                            <div className="w-2 h-2 rounded-sm rotate-45" style={{ backgroundColor: palettes[idx % palettes.length].fill }} />
                            <span className="text-[8px] font-black text-navy-900 uppercase tracking-tighter">{lang.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-[7.5px] font-black text-blue-600 italic leading-none">{lang.level}%</span>
                            {lang.note && <span className="text-[6.5px] font-bold text-slate-400 italic leading-none">({lang.note})</span>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const App = () => {
    const containerRef = useRef(null);
    const [scale, setScale] = useState(1);

    // Responsive Scaling Logic
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 850) {
                const padding = 20;
                const availableWidth = window.innerWidth - padding;
                const newScale = availableWidth / 794;
                setScale(newScale);
            } else {
                setScale(1);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const data = {
        name: "ALAN SABU JOHN",
        title: "AI/ML ENGINEER | GENAI DEVELOPER",
        contact: {
            phone: "8590790018",
            email: "alansabujohn@gmail.com",
            location: "Thiruvalla, Kerala",
            linkedin: "alan-sabu-john",
            portfolio: "portfolio-git-main-alen-s-js-projects.vercel.app"
        },
        summary: "I architect intelligent, autonomous systems that drive operational efficiency. With experience leading AI initiatives for both fast-scaling startups and Nationally Important Research at NIT Calicut , I specialize in fine-tuning LLMs and building agentic workflows. I am dedicated to creating context-aware AI that integrates seamlessly into complex technical and urban environments",
        languages: [
            { name: "Malayalam", level: 100 },
            { name: "English", level: 98 },
            { name: "Hindi", level: 82 },
            { name: "Tamil", level: 55, note: "Spoken Only" }
        ],
        experience: [
            {
                title: "AI ENGINEER (PART-TIME)",
                company: "Raftel Technologies Pvt. Ltd.",
                period: "Jun 2025 - Present",
                location: "Kochi (Remote)",
                logo: "/images/Raftel_technologies.png",
                points: [
                    "Contributed to cutting-edge AI product development at a fast-scaling startup, building RAG systems and LLM-powered conversational agents.",
                    "Built and deployed production-grade RAG pipelines using OpenAI GPT-4, Claude, and open-source LLMs — improving response accuracy by 70%.",
                    "Developed Agentic RAG systems with Modular Code Planning (MCP) for autonomous tool orchestration, reducing manual intervention by 60%.",
                    "Engineered multimodal RAG pipelines integrating text, images, and tabular data for advanced cross-modal Q&A, achieving 90% user satisfaction.",
                    "Leveraged LangChain, LLamaIndex, and FastAPI to build context-aware conversational agents with memory continuity.",
                    "Applied prompt engineering and domain-specific retrieval tuning to enhance query relevance by 60%.",
                    "Collaborated with leadership on AI architecture design and product roadmap, ensuring scalable, production-level deployments.",

                ]
            },
            {
                title: "PROJECT ASSOCIATE",
                company: "NIT Calicut (COEAI - SAMUDRA)",
                period: "Aug 2024 - Dec 2024",
                location: "Kozhikode (On-site)",
                logo: "/images/nit_calicut.png",
                points: [
                    "Contributed to COEAI (SAMUDRA), a Ministry of Education (GOI) project focused on AI for smart cities and infrastructure resilience.",
                    "Spearheaded AI-based inspection systems using YOLO and photogrammetry, reducing manual inspection time by 40%.",
                    "Engineered OCR pipelines digitizing 3,000+ pages of engineering documents, improving data retrieval for digital twin modeling.",
                    "Developed a generative AI prototype for civil engineers to auto-generate structural assessment reports, cutting drafting time by 30–50%.",
                    "Fine-tuned Large Language Models (LLMs) for domain-specific Q&A tasks, achieving 85% accuracy on custom datasets.",
                    "Worked under the supervision of Dr. Prateek Negi; recognized as part of the AI Centre of Excellence (Sustainable Cities) at IIT Kanpur."
                ]
            }
        ],
        education: [
            {
                degree: "B.Tech, Computer Science and Engineering",
                school: "College of Engineering, Aranmula",
                year: "2020 - 2024",
                logo: "/images/college_name.png"
            },
            {
                degree: "Diploma in Data Analytics",
                school: "Edure Learning",
                year: "2025 - Present",
                logo: "/images/edure.png"
            }
        ],
        achievements: [
            {
                title: "Techathon 2023",
                rank: "6th Place Nationally",
                theme: "AI Gyration",
                description: "Focused on innovative AI solutions for personal finance. Securing 6th place nationally out of numerous participants.",
                points: [
                    "Led a team to secure 6th place nationally at Techathon 2023",
                    "Developed an AI-Driven Personal Finance Tracker App (AI Gyration theme)",
                    "Mastered teamwork, project management, and advanced AI applications"
                ]
            }
        ],
        skills: {
            techCategorized: [
                {
                    category: "Programming",
                    icon: <Code2 size={12} />,
                    skills: [
                        { name: "Python", slug: "python" },
                        { name: "C", slug: "c" },
                        { name: "C++", slug: "cplusplus" },
                        { name: "JS", slug: "javascript" },
                        { name: "SQL", slug: "mysql" }
                    ]
                },
                {
                    category: "AI / ML",
                    icon: <Cpu size={12} />,
                    skills: [
                        { name: "PyTorch", slug: "pytorch" },
                        { name: "TF", slug: "tensorflow" },
                        { name: "sklearn", slug: "scikitlearn" },
                        { name: "Transformers", slug: "huggingface" },
                        { name: "spaCy", slug: "spacy" },
                        { name: "OpenCV", slug: "opencv" },
                        { name: "FastAPI", slug: "fastapi" },
                        { name: "NLTK", url: "images/slug icons/nltk.webp" }
                    ]
                },
                {
                    category: "LLM & RAG Stack",
                    icon: <Database size={12} />,
                    skills: [
                        { name: "OpenAI", url: "images/slug icons/openai.webp" },
                        { name: "LangChain", slug: "langchain" },
                        { name: "LlamaIndex", url: "/images/slug icons/llamaindex.jpg" },
                        { name: "ChromaDB", url: "/images/slug icons/chromadb.png" },
                        { name: "FAISS", url: "/images/slug icons/faiss.png" },
                        { name: "MongoDB", slug: "mongodb" },
                        { name: "Hugging Face", url: "/images/slug icons/Hugging face.png" }
                    ]
                },
                {
                    category: "Data Science",
                    icon: <BarChart3 size={12} />,
                    skills: [
                        { name: "Pandas", slug: "pandas" },
                        { name: "NumPy", slug: "numpy" },
                        { name: "Plotly", slug: "plotly" },
                        { name: "Excel", url: "/images/slug icons/excel.png" },
                        { name: "Power BI", url: "/images/slug icons/powerbi.png" },
                        { name: "Tableau", url: "/images/slug icons/tableau.webp" }
                    ]
                },
                {
                    category: "Tools & DevOps",
                    icon: <Settings size={12} />,
                    skills: [
                        { name: "Docker", slug: "docker" },
                        { name: "Git", slug: "git" },
                        { name: "Tesseract", url: "/images/slug icons/tesseract-ocr_1-1-30.jpg" },
                        { name: "ollama", url: "/images/slug icons/ollama.webp" }
                    ]
                },
                {
                    category: "Cloud & Edge Computing",
                    icon: <Cloud size={12} />,
                    skills: [
                        { name: "GCP", slug: "googlecloud" },
                        { name: "AWS", url: "/images/slug icons/aws.png" },
                        { name: "Jetson", slug: "nvidia" },
                        { name: "RaspPi", slug: "raspberrypi" }
                    ]
                }
            ]
        }
    };

    return (
        <div className="min-h-screen bg-slate-200 py-6 px-0 print:p-0 print:bg-white font-sans text-slate-800 flex flex-col items-center">

            {/* Print Trigger Button */}
            <div className="w-[210mm] max-w-full flex justify-end px-4 mb-4 print:hidden" style={{ transform: `scale(${scale > 1 ? 1 : scale})`, transformOrigin: 'top center' }}>
                <button
                    onClick={() => window.print()}
                    className="bg-navy-800 text-white px-6 py-2 rounded-full shadow-lg hover:bg-navy-900 transition-all flex items-center gap-2 font-bold"
                >
                    <Download size={18} />
                    Download PDF
                </button>
            </div>

            {/* CV Wrapper for Responsive Scaling */}
            <div
                style={{
                    transform: `scale(${scale})`,
                    transformOrigin: 'top center',
                    width: '210mm',
                    height: '297mm',
                    marginBottom: scale < 1 ? `-${297 * (1 - scale)}mm` : '0'
                }}
                className="bg-white shadow-2xl relative flex flex-col overflow-hidden border border-slate-300 print:shadow-none print:border-0 print:transform-none"
            >

                {/* Header Section */}
                <header className="flex justify-between items-center p-6 border-b-2 border-slate-100 bg-white relative z-10">
                    <div className="flex-[1.2]">
                        <h1 className="text-2xl font-black text-navy-900 tracking-tight leading-none mb-1">{data.name}</h1>
                        <h2 className="text-[10px] font-bold text-blue-500 tracking-[0.2em] uppercase">{data.title}</h2>
                    </div>

                    <div className="flex-1 flex justify-center">
                        <div className="relative w-28 h-28 flex items-center justify-center">
                            {/* Technical Frame Accents (Static) */}
                            <div className="absolute inset-0 border-[1.5px] border-slate-200" />
                            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-blue-600" />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-blue-600" />

                            {/* Static AI Type Indicators */}
                            <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col items-center">
                                <span className="text-[6px] font-black text-blue-600 uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">AI Specialist</span>
                                <div className="w-[1px] h-4 bg-blue-600/30 mt-1" />
                            </div>
                            <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col items-center">
                                <div className="w-[1px] h-4 bg-navy-900/30 mb-1" />
                                <span className="text-[6px] font-black text-navy-900 uppercase tracking-widest [writing-mode:vertical-lr]">RAG Architect</span>
                            </div>

                            {/* Crisp Square Avatar */}
                            <div className="w-24 h-24 bg-white p-1 border border-slate-100 shadow-sm relative z-10">
                                <img
                                    src="/images/Profile.jpg"
                                    alt="Alan Sabu John"
                                    className="w-full h-full object-cover grayscale-[15%]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-end gap-1 text-[8.5px] font-bold text-slate-600">
                        <div className="flex items-center gap-1.5 leading-none"><Phone size={10} className="text-blue-500" /> {data.contact.phone}</div>
                        <div className="flex items-center gap-1.5 leading-none"><Mail size={10} className="text-blue-500" /> {data.contact.email}</div>
                        <div className="flex items-center gap-1.5 leading-none"><Linkedin size={10} className="text-blue-500" /> {data.contact.linkedin}</div>
                        <div className="flex items-center gap-1.5 leading-none"><ExternalLink size={10} className="text-blue-500" /> {data.contact.portfolio}</div>
                        <div className="flex items-center gap-1.5 leading-none"><MapPin size={10} className="text-blue-500" /> {data.contact.location}</div>
                    </div>
                </header>

                {/* Body Grid */}
                <div className="flex flex-1 overflow-hidden">

                    {/* Left Column */}
                    <div className="w-2/2 p-6 pt-4 border-r border-slate-100 flex flex-col gap-4 overflow-hidden" style={{ width: '65%' }}>

                        {/* Compact Bio */}
                        <div className="bg-slate-50/80 p-2 rounded border-l-2 border-blue-600 mb-1">
                            <p className="text-[9px] leading-[1.3] text-slate-700 font-bold italic uppercase opacity-90">
                                {data.summary}
                            </p>
                        </div>

                        {/* Experience Section */}
                        <section>
                            <div className="flex items-center gap-3 mb-2 border-b-2 border-navy-900 pb-1">
                                <Briefcase className="text-navy-900" size={18} />
                                <h3 className="text-sm font-black text-navy-900 tracking-wider uppercase">EXPERIENCE</h3>
                            </div>

                            <div className="space-y-4 relative">
                                <div className="absolute left-[7px] top-2 bottom-0 w-[2.5px] bg-blue-500 opacity-20" />

                                {data.experience.map((exp, idx) => (
                                    <div key={idx} className="relative pl-8">
                                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm z-10" />

                                        <div className="flex justify-between items-start mb-0.5">
                                            <div className="flex items-start gap-3">
                                                {exp.logo && (
                                                    <div className="w-8 h-8 shrink-0 bg-white rounded border border-slate-100 p-1 flex items-center justify-center overflow-hidden shadow-sm">
                                                        <img src={exp.logo} alt={exp.company} className="max-w-full max-h-full object-contain" />
                                                    </div>
                                                )}
                                                <div>
                                                    <h4 className="text-blue-600 font-black text-xs uppercase leading-tight">{exp.title}</h4>
                                                    <p className="text-navy-900 font-extrabold text-[10px]">{exp.company}</p>
                                                </div>
                                            </div>
                                            <span className="text-[9px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full whitespace-nowrap uppercase tracking-tighter shrink-0">
                                                {exp.period}
                                            </span>
                                        </div>

                                        <ul className="space-y-0.5 mt-1">
                                            {exp.points.map((pt, pIdx) => (
                                                <li key={pIdx} className="flex gap-2 text-[10px] text-slate-700 leading-[1.25] font-medium text-justify pr-2">
                                                    <ChevronRight size={10} className="text-blue-500 mt-0.5 shrink-0" />
                                                    <span>{pt}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education Section */}
                        <section>
                            <div className="flex items-center gap-3 mb-2 border-b-2 border-navy-900 pb-1">
                                <GraduationCap className="text-navy-900" size={18} />
                                <h3 className="text-sm font-black text-navy-900 tracking-wider uppercase">EDUCATION</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                                {data.education.map((edu, idx) => (
                                    <div key={idx} className="flex justify-between items-start bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-2">
                                            {edu.logo && (
                                                <div className="w-7 h-7 shrink-0 bg-white rounded border border-slate-100 p-1 flex items-center justify-center overflow-hidden shadow-sm">
                                                    <img src={edu.logo} alt={edu.school} className="max-w-full max-h-full object-contain" />
                                                </div>
                                            )}
                                            <div>
                                                <h4 className="font-bold text-blue-600 text-[10px] uppercase leading-none mb-0.5">{edu.degree}</h4>
                                                <p className="text-navy-900 font-extrabold text-[9px] leading-tight">{edu.school}</p>
                                            </div>
                                        </div>
                                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter shrink-0">{edu.year}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Achievements Section */}
                        <section>
                            <div className="flex items-center gap-3 mb-2 border-b-2 border-navy-900 pb-1">
                                <Trophy className="text-navy-900" size={18} />
                                <h3 className="text-sm font-black text-navy-900 tracking-wider uppercase">KEY ACHIEVEMENTS</h3>
                            </div>
                            <div className="space-y-2">
                                {data.achievements.map((ach, idx) => (
                                    <div key={idx} className="bg-blue-50/30 p-2 rounded-lg border border-blue-100/50 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />

                                        <div className="flex justify-between items-start mb-1.5 relative z-10">
                                            <div>
                                                <h4 className="font-black text-navy-900 text-[11px] leading-none">{ach.title}</h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider">{ach.rank}</span>
                                                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                                    <span className="text-[9px] font-bold text-slate-500 uppercase">Theme: {ach.theme}</span>
                                                </div>
                                            </div>
                                            <Award className="text-blue-500 opacity-20 group-hover:opacity-100 transition-opacity" size={18} />
                                        </div>

                                        <ul className="space-y-1 relative z-10">
                                            {ach.points.map((pt, pIdx) => (
                                                <li key={pIdx} className="flex gap-2 text-[10px] text-slate-700 leading-tight font-medium">
                                                    <CheckCircle2 size={10} className="text-green-500 mt-0.5 shrink-0" />
                                                    <span>{pt}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="p-6 flex flex-col gap-5 bg-slate-50 overflow-hidden" style={{ width: '35%' }}>

                        {/* Languages Section */}
                        <section>
                            <div className="flex items-center gap-2 mb-2 border-b border-slate-300 pb-1">
                                <Languages size={14} className="text-navy-900" />
                                <h3 className="text-[10px] font-black text-navy-900 uppercase tracking-widest">Languages Known</h3>
                            </div>
                            <LanguageAreaChart languages={data.languages} />
                        </section>

                        {/* Technical Proficiency Categorized */}
                        <section className="flex-1 overflow-hidden flex flex-col min-h-0">
                            <div className="flex items-center gap-2 mb-2 border-b border-slate-300 pb-1 shrink-0">
                                <Github size={14} className="text-navy-900" />
                                <h3 className="text-[10px] font-black text-navy-900 uppercase tracking-widest">Tech Stack</h3>
                            </div>
                            <div className="space-y-2.5 px-0.5 overflow-y-auto pr-1 flex-1 scrollbar-thin scrollbar-thumb-slate-200">
                                {data.skills.techCategorized.map((cat, i) => (
                                    <div key={i} className="bg-white/60 p-1.5 rounded-lg border border-slate-100 shadow-sm transition-all hover:bg-white hover:shadow-md">
                                        <div className="flex items-center gap-1.5 mb-1.5 text-blue-700">
                                            {cat.icon}
                                            <span className="text-[8px] font-black uppercase tracking-tight">{cat.category}</span>
                                        </div>
                                        <div className="grid grid-cols-5 gap-1.5">
                                            {cat.skills.map((skill, j) => (
                                                <TechIcon key={j} skill={skill} />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                {/* Footer Timeline */}
                <footer className="h-16 bg-white border-t-2 border-slate-100 px-8 flex flex-col justify-center relative bg-gradient-to-r from-white via-blue-50/20 to-white">
                    <div className="relative h-1.5 bg-slate-200 rounded-full mb-3">
                        <div className="absolute left-[0%] right-[0%] h-full bg-blue-600/10 rounded-full" />
                        <div className="absolute left-[0%] w-full h-[1px] top-[2px] bg-blue-600 opacity-40" />

                        {[
                            { year: 2020, left: 0, icons: [<GraduationCap size={14} className="text-blue-600" />] },
                            { year: 2021, left: 16.6 },
                            { year: 2022, left: 33.3 },
                            { year: 2023, left: 50, icons: [<Trophy size={14} className="text-amber-500" />] },
                            { year: 2024, left: 66.6, icons: [<Briefcase size={14} className="text-navy-900" />, <GraduationCap size={14} className="text-blue-600" />] },
                            { year: 2025, left: 83.3, icons: [<Briefcase size={14} className="text-blue-600" />, <GraduationCap size={14} className="text-indigo-600" />] },
                            { year: 2026, left: 100 }
                        ].map((point, i) => (
                            <div key={i} style={{ left: `${point.left}%` }} className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center">
                                {/* Pathway Icons */}
                                <div className="absolute bottom-4 flex gap-0.5 animate-bounce-slow">
                                    {point.icons?.map((Icon, iconIdx) => (
                                        <div key={iconIdx} className="bg-white rounded-full p-0.5 shadow-md border border-slate-100">
                                            {Icon}
                                        </div>
                                    ))}
                                </div>
                                {/* Dot */}
                                <div className="w-3 h-3 bg-white border-[2.5px] border-blue-600 rounded-full shadow-sm z-10" />
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between text-[8px] font-black text-slate-400 tracking-widest uppercase px-0">
                        <span>2020</span>
                        <span>2021</span>
                        <span>2022</span>
                        <span>2023</span>
                        <span>2024</span>
                        <span>2025</span>
                        <span>2026</span>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default App;
