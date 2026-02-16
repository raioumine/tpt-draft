'use client'
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Button } from "@chakra-ui/react"
import { useRouter } from "next/navigation"
import { mockSurveys } from "@/services/mockSurveys"

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  draft: { label: 'Borrador', color: 'fg.muted', bg: 'bg.muted' },
  active_pre: { label: 'PRE activa', color: 'brand.primary', bg: 'status.bg.info' },
  waiting: { label: 'En espera', color: 'status.warning', bg: 'status.bg.warning' },
  active_post: { label: 'POST activa', color: 'brand.secondary', bg: 'brand.secondary/10' },
  completed: { label: 'Completada', color: 'status.success', bg: 'status.bg.success' },
}

const typeLabels: Record<string, string> = {
  PRE: 'Solo PRE',
  POST: 'Solo POST',
  PRE_POST: 'PRE + POST',
}

export default function SurveysPage() {
  const router = useRouter()

  return (
    <AppShell>
      <Box maxW="1100px">
        <Flex justify="space-between" align="center" mb={6}>
          <Box>
            <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">Evaluaciones</Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>Listado de evaluaciones TPT creadas</Text>
          </Box>
          <Button
            onClick={() => router.push('/surveys/create')}
            bg="brand.primary"
            color="white"
            borderRadius="xl"
            px={6}
            fontWeight="700"
            _hover={{ opacity: 0.9, transform: "translateY(-1px)", shadow: "lg" }}
            transition="all 0.2s"
          >
            + Nueva Evaluación
          </Button>
        </Flex>

        <GlassPanel>
          {/* Table Header */}
          <Flex px={5} py={3} borderBottom="1px solid" borderColor="border.subtle" bg="bg.muted/30">
            <Text flex={2} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Nombre</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Tipo</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Estado</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Avance</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Cursos</Text>
            <Text w="80px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="right">Fecha</Text>
          </Flex>

          {/* Rows */}
          {mockSurveys.map((s) => {
            const st = statusConfig[s.status]
            const pct = s.participantsTotal > 0 ? Math.round((s.participantsCompleted / s.participantsTotal) * 100) : 0
            return (
              <Flex
                key={s.id}
                px={5}
                py={4}
                align="center"
                borderBottom="1px solid"
                borderColor="border.subtle"
                _hover={{ bg: "bg.muted/30" }}
                transition="all 0.15s"
                cursor="pointer"
              >
                <Box flex={2}>
                  <Text fontSize="sm" fontWeight="600" color="heading.primary">{s.name}</Text>
                </Box>
                <Box flex={1}>
                  <Text fontSize="xs" color="fg.muted" fontWeight="500">{typeLabels[s.type]}</Text>
                </Box>
                <Box flex={1}>
                  <Text fontSize="xs" fontWeight="600" color={st.color} bg={st.bg} display="inline-block" px={2} py={0.5} borderRadius="md">
                    {st.label}
                  </Text>
                </Box>
                <Flex flex={1} align="center" gap={2}>
                  <Box flex={1} h="6px" bg="bg.muted" borderRadius="full" overflow="hidden">
                    <Box h="full" w={`${pct}%`} bg={pct === 100 ? "status.success" : "brand.primary"} borderRadius="full" />
                  </Box>
                  <Text fontSize="xs" fontWeight="600" color="fg.muted" w="36px" textAlign="right">{pct}%</Text>
                </Flex>
                <Box flex={1}>
                  <Text fontSize="xs" color="fg.muted">{s.coursesCount} curso{s.coursesCount !== 1 ? 's' : ''}</Text>
                </Box>
                <Box w="80px" textAlign="right">
                  <Text fontSize="xs" color="fg.muted">{s.createdAt}</Text>
                </Box>
              </Flex>
            )
          })}
        </GlassPanel>
      </Box>
    </AppShell>
  )
}
