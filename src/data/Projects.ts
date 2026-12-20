import type { Project } from "../types/Project";

export const projects: Project[] = [

    {
        id: "1",
        title: "AI-Powered Professional Profile Assistant",
        description:
            "A Retrieval-Augmented Generation (RAG) MVP application that answers questions about my professional background using semantic search and LLM-generated responses." +
            "Built with Python and FastAPI, featuring vector embeddings, contextual retrieval, and a layered, maintainable backend architecture.",
        technologies: ["Python","FastAPI","RAG", "ChromaDB", "Ollama","LLMs","Vector Embeddings"],
        link: "https://github.com/Tocampo627/rag_app",
    },
    {
        id: "2",
        title: "AI Feedback Classifier",
        description:
            "A backend Spring Boot API that uses artificial intelligence to categorize customer feedback into several predefined categories.",
        technologies: ["Java","Spring Boot","React", "TypeScript", "Vite"],
        link: "https://github.com/Tocampo627/ai_feedback_classifier",
    },
    {
        id: "3",
        title: "College Finder",
        description:
            "A frontend application for exploring college information using NCES/IPEDS data.",
        technologies: ["Angular", "JavaScript"],
        link: "https://tocampo627.github.io/College-Finder-FrontEnd/",
    },
    {
        id: "4",
        title: "Hangman 2.0",
        description:
            "A React rebuild of an earlier vanilla JavaScript Hangman project.",
        technologies: ["React", "TypeScript", "Vite"],
        link: "https://tocampo627.github.io/hang-man-2.0/",
    },
]
