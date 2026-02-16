'use client'
import { useSurveyStore } from "@/store/survey-store"
import { Step1BasicInfo } from "./Step1BasicInfo"
import { Step2Generation } from "./Step2Generation"
import { Step3Transfer } from "./Step3Transfer"
import { Step4Launch } from "./Step4Launch"
import { Box, Text, Flex } from "@chakra-ui/react"
import { GlassPanel } from "@/components/atoms/GlassPanel"

const CustomStepper = ({ current }: { current: number }) => {
    return (
        <Flex mb={8} justify="center" align="center" w="full" px={4} overflowX="auto">
            {[1, 2, 3, 4].map((step, idx) => (
                <Flex key={step} align="center" flex={1} maxW="180px" minW="140px">
                    <Flex align="center" gap={2} position="relative">
                        <Flex
                            w={8} h={8} borderRadius="full"
                            bg={current >= step ? "brand.primary" : "bg.surface"}
                            border="2px solid"
                            borderColor={current >= step ? "brand.primary" : "border.subtle"}
                            color={current >= step ? "white" : "fg.muted"}
                            align="center" justify="center" fontWeight="bold"
                            fontSize="sm"
                            transition="all 0.3s"
                            flexShrink={0}
                        >
                            {current > step ? "✓" : step}
                        </Flex>
                        <Text
                            fontSize="xs" fontWeight="600"
                            color={current >= step ? "heading.primary" : "fg.muted"}
                            whiteSpace="nowrap"
                            display={{ base: "none", sm: "block" }}
                        >
                            {step === 1 && "Info + Cursos"}
                            {step === 2 && "Eval. Contenidos"}
                            {step === 3 && "Enc. Transferencia"}
                            {step === 4 && "Plazos y Lanzar"}
                        </Text>
                    </Flex>
                    {idx < 3 && (
                        <Box flex={1} h="2px" bg="border.subtle" mx={2} minW="20px" />
                    )}
                </Flex>
            ))}
        </Flex>
    )
}

export const StepWizard = () => {
    const step = useSurveyStore((state) => state.step)

    return (
        <GlassPanel p={0}>
            <Box borderBottom="1px solid" borderColor="border.subtle" p={6} pb={0}>
                <Text fontSize="2xl" fontWeight="800" color="heading.primary" mb={6} letterSpacing="-0.5px">
                    Nueva Evaluación TPT con IA
                </Text>
                <CustomStepper current={step} />
            </Box>

            <Box p={8} minH="440px">
                {step === 1 && <Step1BasicInfo />}
                {step === 2 && <Step2Generation />}
                {step === 3 && <Step3Transfer />}
                {step === 4 && <Step4Launch />}
            </Box>
        </GlassPanel>
    )
}
