import { Question } from "@/types/survey"
// uuid import removed

const generateId = () => Math.random().toString(36).substr(2, 9)

export const generateMockQuestions = async (count: number, difficulty: string): Promise<Question[]> => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 3000))

    const mockQuestions: Question[] = Array.from({ length: count }).map((_, i) => ({
        id: generateId(),
        text: `Mock generated question ${i + 1} about the document topic. This is a placeholder text to demonstrate the UI layout.`,
        type: i % 4 === 0 ? 'multiple_choice' : i % 4 === 1 ? 'scale_5' : i % 4 === 2 ? 'open' : 'scale_10',
        difficulty: difficulty === '1' ? 'easy' : difficulty === '2' ? 'medium' : 'hard',
        isSelected: true,
        generatedBy: 'ai',
        options: i % 4 === 0 ? [
            { id: generateId(), text: "Option A", isCorrect: true },
            { id: generateId(), text: "Option B", isCorrect: false },
            { id: generateId(), text: "Option C", isCorrect: false }
        ] : undefined
    }))

    return mockQuestions
}
