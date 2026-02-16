'use client'
import { Box, Text, Flex, Button } from "@chakra-ui/react"
import { useSurveyStore } from "@/store/survey-store"
import { useState } from "react"
import { FaCalendarAlt, FaLock, FaShieldAlt } from "react-icons/fa"
import Link from 'next/link'

const DateField = ({ label }: { label: string }) => (
    <Box>
        <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5}>{label}</Text>
        <Flex align="center" gap={2} px={3} py={2.5} border="1.5px solid var(--border)" borderRadius="var(--radius-sm)" bg="var(--bg-input)">
            <Box color="var(--text-400)"><FaCalendarAlt /></Box>
            <input type="date" style={{ border: 'none', outline: 'none', padding: 0, fontSize: '14px', color: 'var(--text-900)', flex: 1, background: 'transparent' }} />
        </Flex>
    </Box>
)

export const Step4Launch = () => {
    const { setStep } = useSurveyStore()
    const [isLaunched, setIsLaunched] = useState(false)

    const handleLaunch = () => {
        setIsLaunched(true)
    }

    if (isLaunched) {
        return (
            <Flex direction="column" align="center" justify="center" py={12} textAlign="center">
                <Box
                    w={20} h={20} borderRadius="full" bg="var(--success-light)" color="var(--success)"
                    display="flex" alignItems="center" justifyContent="center" fontSize="4xl" mb={6}
                    boxShadow="0 8px 32px rgba(5,150,105,.2)"
                >
                    <FaShieldAlt />
                </Box>
                <Text fontSize="2xl" fontWeight="800" color="var(--text-900)" mb={2}>¡Evaluación Creada con Éxito!</Text>
                <Text fontSize="sm" color="var(--text-500)" maxW="md" mb={8} lineHeight="1.6">
                    La evaluación ha sido programada y las notificaciones se enviarán a los colaboradores en la fecha de inicio establecida.
                </Text>

                <Flex gap={3}>
                    <Link href="/surveys" passHref>
                        <Button variant="outline" borderColor="var(--border)" color="var(--text-700)">
                            Volver al Listado
                        </Button>
                    </Link>
                    <Button bg="var(--primary)" color="white" _hover={{ bg: "var(--primary-hover)" }}>
                        Ver Dashboard
                    </Button>
                </Flex>
            </Flex>
        )
    }

    return (
        <Box w="full" maxW="3xl" mx="auto">
            <Box mb={8}>
                <Text fontSize="16px" fontWeight="700" color="var(--text-900)" mb={4}>📅 Periodo de Evaluación</Text>
                <Box display="grid" gridTemplateColumns="1fr 1fr" gap={5}>
                    <DateField label="Fecha de Inicio" />
                    <DateField label="Fecha de Cierre" />
                </Box>
            </Box>

            <Box mb={8} p={5} bg="var(--bg)" borderRadius="var(--radius)" border="1px solid var(--border)">
                <Flex gap={3}>
                    <Box fontSize="xl" color="var(--text-500)" mt={1}><FaLock /></Box>
                    <Box>
                        <Text fontSize="14px" fontWeight="700" color="var(--text-900)" mb={1}>Privacidad y Confidencialidad</Text>
                        <Text fontSize="13px" color="var(--text-500)" lineHeight="1.5">
                            Esta evaluación está configurada como <strong>Confidencial</strong>. Los resultados individuales solo serán visibles para el equipo de RRHH y la Jefatura Directa (si corresponde).
                        </Text>
                    </Box>
                </Flex>
            </Box>

            <Flex justify="space-between" mt={8} pt={5} borderTop="1px solid var(--border)">
                <Button variant="ghost" color="var(--text-500)" onClick={() => setStep(3)}>← Atrás</Button>
                <Button
                    size="lg" bg="var(--success)" color="white" onClick={handleLaunch}
                    _hover={{ bg: "var(--success)" }} px={10}
                    boxShadow="0 4px 12px rgba(5,150,105,.3)"
                >
                    🚀 Lanzar Evaluación
                </Button>
            </Flex>
        </Box>
    )
}
