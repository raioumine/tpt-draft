'use client'
import { Box, Text, Flex, Button } from "@chakra-ui/react"
import { useSurveyStore } from "@/store/survey-store"
import { FaRobot, FaPlus } from "react-icons/fa"

const TransferCard = ({ title, sub, example }: { title: string, sub: string, example: string }) => (
    <Box bg="var(--bg-card)" border="1px solid var(--border)" borderRadius="var(--radius-sm)" p={3.5} mb={2.5}>
        <Text fontSize="13px" fontWeight="700" color="var(--text-900)" mb={1}>{title}</Text>
        <Text fontSize="12px" color="var(--text-500)" mb={1.5} lineHeight="1.4">{sub}</Text>
        <Box mt={1.5} p={2} bg="var(--bg)" borderRadius="6px" fontSize="11px" color="var(--text-500)" fontFamily="var(--font-mono)">
            {example}
        </Box>
    </Box>
)

const TransferQuestion = ({ text, filled }: { text: string, filled: number }) => (
    <Flex
        align="center" gap={2.5} p={2.5} bg="var(--bg-card)" border="1px solid var(--border)" borderRadius="var(--radius-sm)" mb={2} fontSize="13px" color="var(--text-900)"
    >
        <Text flex={1}>{text}</Text>
        <Flex gap={1}>
            {[1, 2, 3, 4, 5].map(n => (
                <Flex
                    key={n} w={6} h={6} borderRadius="full" border="1.5px solid" align="center" justify="center" fontSize="10px" fontWeight="700" transition="all 0.15s" cursor="pointer"
                    borderColor={n === filled ? "var(--ai-purple)" : "var(--border)"}
                    bg={n === filled ? "var(--ai-purple)" : "transparent"}
                    color={n === filled ? "white" : "var(--text-400)"}
                    _hover={{ borderColor: 'var(--ai-purple)', color: n === filled ? 'white' : 'var(--ai-purple)' }}
                >
                    {n}
                </Flex>
            ))}
        </Flex>
    </Flex>
)

export const Step3Transfer = () => {
    const { setStep } = useSurveyStore()

    return (
        <Box w="full" maxW="3xl" mx="auto">
            {/* Intro Section */}
            <Box p={5} bg="var(--ai-purple-light)" border="1.5px solid var(--border)" borderRadius="var(--radius)" mb={5}>
                <Text fontSize="14px" fontWeight="700" color="var(--ai-purple)" mb={1.5}>🔄 Encuesta de Transferencia al Puesto — Nivel 3 ROI</Text>
                <Text fontSize="13px" color="var(--text-500)" mb={3.5}>Mide si lo aprendido se aplica en el trabajo real. 2 evaluadores: colaborador (autoevaluación) + jefe directo (360°).</Text>

                <TransferCard
                    title="👤 Autoevaluación del Colaborador"
                    sub="El participante evalúa su propia capacidad PRE y POST el curso"
                    example='Ej: "¿Puedes hacer tablas dinámicas?" → PRE: 2/5 → POST: 4/5 = +40%'
                />
                <TransferCard
                    title="👔 Evaluación del Jefe Directo"
                    sub="El jefe valida si el colaborador aplica lo aprendido en su desempeño"
                    example='Ej: "¿Ray aplica BuscarV en reportes?" → PRE: No → POST: Sí'
                />
            </Box>

            {/* Questions Section */}
            <Box mb={6}>
                <Text fontSize="14px" fontWeight="700" color="var(--text-900)" mb={3}>📝 Preguntas de Transferencia (Escala 1-5)</Text>
                <TransferQuestion text="¿Puedo crear tablas dinámicas en Excel de forma autónoma?" filled={3} />
                <TransferQuestion text="¿Utilizo BuscarV para cruzar datos entre planillas?" filled={2} />
                <TransferQuestion text="¿Aplico dashboards interactivos en mis reportes?" filled={4} />
                <TransferQuestion text="¿Implemento seguridad a nivel de fila (RLS) cuando corresponde?" filled={1} />

                <Flex gap={2.5} mt={3}>
                    <Button
                        size="sm" bg="linear-gradient(135deg, var(--ai-purple), var(--primary))" color="white"
                        _hover={{ boxShadow: '0 6px 24px rgba(124,58,237,.35)' }}
                    >
                        <FaRobot style={{ marginRight: 6 }} /> Generar con IA
                    </Button>
                    <Button
                        size="sm" bg="transparent" border="1.5px dashed var(--border)" color="var(--text-500)"
                        _hover={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
                    >
                        <FaPlus style={{ marginRight: 6 }} /> Agregar Pregunta
                    </Button>
                </Flex>
            </Box>

            {/* Config Grid */}
            <Box display="grid" gridTemplateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5} mt={4}>
                <Box>
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5}>Asignar Evaluadores (Jefe ↔ Colaborador)</Text>
                    <Box px={3} py={2} border="1.5px solid var(--border)" borderRadius="var(--radius-sm)" bg="var(--bg-input)">
                        <select style={{ width: '100%', outline: 'none', background: 'transparent', fontSize: '14px', color: 'var(--text-900)' }}>
                            <option>Vincular automáticamente por estructura</option>
                            <option>Asignar manualmente</option>
                        </select>
                    </Box>
                </Box>
                <Box>
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5}>Nivel de Anonimato</Text>
                    <Box px={3} py={2} border="1.5px solid var(--border)" borderRadius="var(--radius-sm)" bg="var(--bg-input)">
                        <select style={{ width: '100%', outline: 'none', background: 'transparent', fontSize: '14px', color: 'var(--text-900)' }}>
                            <option>Completamente anónimo</option>
                            <option>Visible solo para RRHH</option>
                            <option>Visible para jefatura</option>
                        </select>
                    </Box>
                </Box>
            </Box>

            {/* Actions */}
            <Flex justify="space-between" mt={8} pt={5} borderTop="1px solid var(--border)">
                <Button variant="ghost" color="var(--text-500)" onClick={() => setStep(2)}>← Atrás</Button>
                <Button bg="var(--primary)" color="white" onClick={() => setStep(4)} _hover={{ bg: "var(--primary-hover)" }}>
                    Siguiente →
                </Button>
            </Flex>
        </Box>
    )
}
