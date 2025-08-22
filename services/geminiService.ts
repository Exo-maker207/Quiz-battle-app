import { GoogleGenAI, Type } from "@google/genai";
import { TOTAL_QUESTIONS, LANGUAGES } from '../constants';
import { QuizQuestion, Subject, Level, LanguageCode } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: {
            type: Type.STRING,
            description: "The quiz question."
        },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 4 multiple-choice options."
        },
        correctAnswer: {
            type: Type.STRING,
            description: "The correct answer from the options array."
        },
        explanation: {
            type: Type.STRING,
            description: "A brief explanation for why the answer is correct."
        }
    },
    required: ["question", "options", "correctAnswer", "explanation"]
};

const quizSchema = {
    type: Type.ARRAY,
    items: quizQuestionSchema,
};

const languageMap = new Map(LANGUAGES.map(lang => [lang.code, lang.name]));

export const generateQuizQuestions = async (subject: Subject, level: Level, languageCode: LanguageCode): Promise<QuizQuestion[]> => {
    const languageName = languageMap.get(languageCode) || 'English';
    try {
        const prompt = `Generate ${TOTAL_QUESTIONS} unique, multiple-choice quiz questions about ${subject}. The questions should be tailored for someone at a ${level} level of expertise. The questions should be challenging for that level. There must be exactly 4 options for each question. Ensure the options are plausible but only one is correct. Provide a brief explanation for the correct answer. The entire quiz (question, options, correctAnswer, and explanation) must be in ${languageName}.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            },
        });

        const jsonText = response.text.trim();
        const questions = JSON.parse(jsonText) as QuizQuestion[];
        
        // Basic validation
        if (!Array.isArray(questions) || questions.length === 0) {
            throw new Error("API did not return a valid array of questions.");
        }
        
        return questions.map(q => ({...q, options: q.options.sort(() => Math.random() - 0.5)}));

    } catch (error) {
        console.error("Error generating quiz questions:", error);
        throw new Error("Failed to generate quiz. Please try a different subject or check your API key.");
    }
};