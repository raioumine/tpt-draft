'use client'
import { VStack, Text, Box, Slider, Flex } from "@chakra-ui/react"

// Helper components moved outside
const ConfigRow = ({ label, children }: { label: string, children: React.ReactNode }) => (
    <Flex align="center" gap={4} mb={3}>
        <Text fontSize="13px" fontWeight="500" w="180px" flexShrink={0}>{label}</Text>
        <Box flex={1}>{children}</Box>
    </Flex>
)

const Pill = ({ label, val, selected, onClick }: { label: string, val: number, selected: boolean, onClick: () => void }) => (
    <Box
        px={4} py={1.5} borderRadius="20px" fontSize="12px" fontWeight="600" cursor="pointer" border="1.5px solid" transition="all 0.15s" userSelect="none"
        borderColor={selected ? "var(--primary)" : "var(--border)"}
        bg={selected ? "var(--primary)" : "transparent"}
        color={selected ? "white" : "inherit"}
        _hover={{ borderColor: 'var(--primary)' }}
        onClick={onClick}
    >
        {label}
    </Box>
)

export const GenerationConfig = ({
    count, setCount, difficulty, setDifficulty
}: {
    count: number, setCount: (n: number) => void,
    difficulty: number, setDifficulty: (n: number) => void
}) => {

    return (
        <Box mt={6} p={5} bg="var(--bg)" borderRadius="var(--radius)" border="1px solid var(--border)">
            <Text fontSize="sm" fontWeight="700" color="var(--text-900)" mb={4}>⚙️ Configuración de Generación</Text>

            <ConfigRow label="Cantidad de Preguntas">
                <Flex align="center" gap={3}>
                    <Slider.Root width="full" value={[count]} min={5} max={50} step={5} onValueChange={(e) => setCount(e.value[0])}>
                        <Slider.Control>
                            <Slider.Track bg="var(--border)">
                                <Slider.Range bg="var(--primary)" />
                            </Slider.Track>
                            <Slider.Thumb index={0} boxSize={5} bg="var(--primary)" borderColor="var(--primary)" boxShadow="0 2px 8px rgba(79,70,229,.3)" />
                        </Slider.Control>
                    </Slider.Root>
                    <Text fontFamily="var(--font-mono)" fontSize="14px" fontWeight="600" color="var(--primary)" minW="30px" textAlign="center">{count}</Text>
                </Flex>
            </ConfigRow>

            <ConfigRow label="Dificultad">
                <Flex gap={2}>
                    <Pill label="Fácil" val={1} selected={difficulty === 1} onClick={() => setDifficulty(1)} />
                    <Pill label="Media" val={2} selected={difficulty === 2} onClick={() => setDifficulty(2)} />
                    <Pill label="Difícil" val={3} selected={difficulty === 3} onClick={() => setDifficulty(3)} />
                </Flex>
            </ConfigRow>

            <ConfigRow label="Tipos de Pregunta">
                <Flex gap={2} flexWrap="wrap">
                    <Box px={3.5} py={1.5} borderRadius="20px" fontSize="12px" fontWeight="600" border="1.5px solid var(--ai-purple)" bg="var(--ai-purple)" color="white" cursor="pointer">Opción Múltiple</Box>
                    <Box px={3.5} py={1.5} borderRadius="20px" fontSize="12px" fontWeight="600" border="1.5px solid var(--border)" cursor="pointer" _hover={{ borderColor: 'var(--ai-purple)' }}>Escala 1-5</Box>
                    <Box px={3.5} py={1.5} borderRadius="20px" fontSize="12px" fontWeight="600" border="1.5px solid var(--border)" cursor="pointer" _hover={{ borderColor: 'var(--ai-purple)' }}>Abiertas</Box>
                </Flex>
            </ConfigRow>
        </Box>
    )
}
