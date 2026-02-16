'use client'
import { AppShell } from "@/components/layouts/Shell"
import { StepWizard } from "@/components/features/create-survey/StepWizard"
import { Box } from "@chakra-ui/react"

export default function CreateSurveyPage() {
    return (
        <AppShell>
            <Box maxW="900px">
                <StepWizard />
            </Box>
        </AppShell>
    )
}
