'use client'
import { useState } from "react"
import { useSurveyStore } from "@/store/survey-store"
import { DocumentUploader } from "./DocumentUploader"
import { GenerationConfig } from "./GenerationConfig"
import { QuestionsCrud } from "./QuestionsCrud"
import { generateMockQuestions } from "@/services/mockApi"
import { Box, Button, VStack, Heading, Text, Flex } from "@chakra-ui/react"
import { FaArrowLeft } from "react-icons/fa"

export const Step2Generation = () => {
    const { poolQuestions, setPoolQuestions, removeQuestion, updateQuestion, addQuestion, setStep } = useSurveyStore()
    const [view, setView] = useState<'upload' | 'config' | 'generating' | 'crud'>('upload')
    const [file, setFile] = useState<File | null>(null)
    const [count, setCount] = useState(15)
    const [difficulty, setDifficulty] = useState(2)

    // Animation logs
    const [logs, setLogs] = useState<{ msg: string, done: boolean, active: boolean }[]>([])
    const [progress, setProgress] = useState(0)

    const handleUpload = (f: File) => {
        setFile(f)
        setView('config')
    }

    const startGeneration = async () => {
        setView('generating')
        setLogs([])
        setProgress(0)

        const steps = [
            { t: '📄 Descargando documento de S3...', p: 10, d: 600 },
            { t: '📖 Extrayendo texto del PDF...', p: 25, d: 800 },
            { t: '✂️ Procesando contenido (4,200 tokens)...', p: 35, d: 600 },
            { t: '🧠 Construyendo prompt optimizado...', p: 45, d: 500 },
            { t: '🤖 Enviando a IA para análisis...', p: 55, d: 1200 },
            { t: '🤖 IA analizando contenido del curso...', p: 70, d: 1500 },
            { t: '🤖 Generando preguntas...', p: 85, d: 1000 },
            { t: '✅ Validando preguntas generadas...', p: 92, d: 600 },
            { t: '💾 Guardando en base de datos...', p: 98, d: 500 },
            { t: '🎉 ¡Preguntas generadas!', p: 100, d: 400 }
        ];

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i]
            setLogs(prev => [
                ...prev.map(l => ({ ...l, active: false, done: true })),
                { msg: step.t, active: true, done: false }
            ])
            setProgress(step.p)
            await new Promise(r => setTimeout(r, step.d))
        }

        const results = await generateMockQuestions(count, String(difficulty))
        setPoolQuestions(results)
        setView('crud')
    }

    const handleNext = () => {
        setStep(3)
    }

    if (view === 'generating') {
        return (
            <Flex direction="column" align="center" justify="center" py={12} textAlign="center">
                <Flex
                    w={16} h={16} borderRadius="20px" bg="linear-gradient(135deg, var(--ai-purple), var(--primary))"
                    align="center" justify="center" fontSize="3xl" mb={5} boxShadow="0 8px 32px rgba(124,58,237,.3)"
                    animation="pulse 1.5s infinite"
                >
                    🤖
                </Flex>
                <Heading size="md" mb={2}>Generando preguntas con IA...</Heading>
                <Text fontSize="sm" color="var(--text-500)" mb={6}>Analizando &quot;{file?.name}&quot;</Text>

                <Box w="280px" h="6px" bg="var(--border)" borderRadius="3px" overflow="hidden" mb={6}>
                    <Box h="full" w={`${progress}%`} bg="linear-gradient(90deg, var(--ai-purple), var(--primary))" transition="width 0.3s" />
                </Box>

                <VStack align="start" fontSize="xs" fontFamily="var(--font-mono)" color="var(--text-500)" maxW="300px">
                    {logs.map((l, idx) => (
                        <Text key={idx} color={l.done ? "var(--success)" : l.active ? "var(--ai-purple)" : "inherit"}>
                            {l.msg}
                        </Text>
                    ))}
                </VStack>
            </Flex>
        )
    }

    if (view === 'crud') {
        return (
            <VStack align="stretch" gap={6} w="full">
                <QuestionsCrud
                    questions={poolQuestions}
                    onRemove={removeQuestion}
                    onUpdate={updateQuestion}
                    onAdd={addQuestion}
                    onRegenerate={startGeneration}
                />
                <Flex justify="end" gap={4} py={4} borderTop="1px solid var(--border)">
                    <Button bg="var(--primary)" color="white" onClick={handleNext} _hover={{ bg: "var(--primary-hover)" }}>
                        Siguiente →
                    </Button>
                </Flex>
            </VStack>
        )
    }

    return (
        <Box w="full" maxW="3xl" mx="auto">
            {view === 'config' && (
                <Button size="sm" variant="ghost" mb={4} onClick={() => setView('upload')} color="var(--text-500)">
                    <FaArrowLeft style={{ marginRight: '8px' }} /> Volver
                </Button>
            )}

            {view === 'upload' ? (
                <DocumentUploader onUpload={handleUpload} />
            ) : (
                <VStack align="stretch" gap={6}>
                    <GenerationConfig
                        count={count} setCount={setCount}
                        difficulty={difficulty} setDifficulty={setDifficulty}
                    />
                    <Flex justify="end">
                        <Button
                            size="lg" bg="linear-gradient(135deg, var(--ai-purple), var(--primary))" color="white"
                            _hover={{ boxShadow: '0 6px 24px rgba(124,58,237,.35)' }}
                            onClick={startGeneration}
                        >
                            ✨ Generar Preguntas con IA
                        </Button>
                    </Flex>
                </VStack>
            )}
        </Box>
    )
}
