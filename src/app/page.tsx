'use client'
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Grid, Button } from "@chakra-ui/react"
import { useRouter } from "next/navigation"
import { mockDashboardStats, mockSurveys } from "@/services/mockSurveys"

const KpiCard = ({ icon, label, value, change, color }: { icon: string; label: string; value: string | number; change?: string; color: string }) => (
  <GlassPanel p={5}>
    <Flex justify="space-between" align="start" mb={3}>
      <Text fontSize="2xl">{icon}</Text>
      {change && (
        <Text fontSize="xs" fontWeight="700" color={color} bg={`${color}/10`} px={2} py={0.5} borderRadius="md">
          {change}
        </Text>
      )}
    </Flex>
    <Text fontSize="3xl" fontWeight="800" fontFamily="heading" color="heading.primary">{value}</Text>
    <Text fontSize="xs" color="fg.muted" textTransform="uppercase" letterSpacing="wider" fontWeight="600">{label}</Text>
  </GlassPanel>
)

const TransferBar = ({ label, pre, post, color }: { label: string; pre: number; post: number; color: string }) => (
  <Box mb={4}>
    <Flex justify="space-between" mb={1}>
      <Text fontSize="sm" fontWeight="600" color="fg.default">{label}</Text>
      <Text fontSize="sm" fontWeight="700" color={color}>+{post - pre}%</Text>
    </Flex>
    <Flex gap={2} align="center">
      <Box flex={1} h="8px" bg="bg.muted" borderRadius="full" overflow="hidden">
        <Box h="full" w={`${pre}%`} bg="fg.muted" borderRadius="full" opacity={0.4} />
      </Box>
      <Text fontSize="xs" color="fg.muted" w="32px" textAlign="right">{pre}%</Text>
    </Flex>
    <Flex gap={2} align="center" mt={1}>
      <Box flex={1} h="8px" bg="bg.muted" borderRadius="full" overflow="hidden">
        <Box h="full" w={`${post}%`} bg={color} borderRadius="full" />
      </Box>
      <Text fontSize="xs" color={color} fontWeight="700" w="32px" textAlign="right">{post}%</Text>
    </Flex>
  </Box>
)

const statusLabels: Record<string, { label: string; color: string }> = {
  draft: { label: 'Borrador', color: 'fg.muted' },
  active_pre: { label: 'PRE activa', color: 'brand.primary' },
  waiting: { label: 'En espera', color: 'status.warning' },
  active_post: { label: 'POST activa', color: 'brand.secondary' },
  completed: { label: 'Completada', color: 'status.success' },
}

export default function Home() {
  const router = useRouter()
  const stats = mockDashboardStats

  return (
    <AppShell>
      <Box maxW="1100px">
        <Flex justify="space-between" align="center" mb={6}>
          <Box>
            <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">Dashboard TPT</Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>Resumen de evaluaciones y transferencia</Text>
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

        {/* KPIs */}
        <Grid templateColumns="repeat(4, 1fr)" gap={4} mb={6}>
          <KpiCard icon="📋" label="Evaluaciones activas" value={stats.activeSurveys} color="brand.primary" />
          <KpiCard icon="👥" label="Participantes totales" value={stats.totalParticipants} color="brand.accent" />
          <KpiCard icon="✅" label="Tasa de finalización" value={`${stats.completionRate}%`} change="+12%" color="status.success" />
          <KpiCard icon="⏳" label="Usuarios pendientes" value={stats.pendingUsers} color="status.warning" />
        </Grid>

        <Grid templateColumns="1fr 1fr" gap={4} mb={6}>
          {/* Transfer Comparison */}
          <GlassPanel p={6}>
            <Heading size="sm" fontWeight="700" fontFamily="heading" color="heading.primary" mb={4}>
              Comparativa PRE vs POST
            </Heading>
            <TransferBar label="Autoevaluación" pre={stats.preAverageSelf} post={stats.postAverageSelf} color="brand.primary" />
            <TransferBar label="Jefaturas" pre={stats.preAverageBoss} post={stats.postAverageBoss} color="brand.secondary" />
            <Box mt={3} pt={3} borderTop="1px solid" borderColor="border.subtle">
              <Flex justify="space-between">
                <Flex align="center" gap={2}>
                  <Box w={3} h={3} borderRadius="full" bg="fg.muted" opacity={0.4} />
                  <Text fontSize="xs" color="fg.muted">PRE capacitación</Text>
                </Flex>
                <Flex align="center" gap={2}>
                  <Box w={3} h={3} borderRadius="full" bg="brand.primary" />
                  <Text fontSize="xs" color="fg.muted">POST capacitación</Text>
                </Flex>
              </Flex>
            </Box>
          </GlassPanel>

          {/* Recent Surveys */}
          <GlassPanel p={6}>
            <Flex justify="space-between" align="center" mb={4}>
              <Heading size="sm" fontWeight="700" fontFamily="heading" color="heading.primary">
                Evaluaciones Recientes
              </Heading>
              <Button variant="ghost" size="sm" color="brand.primary" onClick={() => router.push('/surveys')}>
                Ver todas
              </Button>
            </Flex>
            <Flex direction="column" gap={2}>
              {mockSurveys.map((s) => {
                const st = statusLabels[s.status]
                const pct = s.participantsTotal > 0 ? Math.round((s.participantsCompleted / s.participantsTotal) * 100) : 0
                return (
                  <Flex key={s.id} justify="space-between" align="center" p={3} borderRadius="xl" bg="bg.muted/50" _hover={{ bg: "bg.muted" }} transition="all 0.15s" cursor="pointer">
                    <Box>
                      <Text fontSize="sm" fontWeight="600" color="heading.primary">{s.name}</Text>
                      <Flex gap={2} mt={1} align="center">
                        <Text fontSize="xs" color={st.color} fontWeight="600">{st.label}</Text>
                        <Text fontSize="xs" color="fg.muted">{s.coursesCount} curso{s.coursesCount !== 1 ? 's' : ''}</Text>
                      </Flex>
                    </Box>
                    <Box textAlign="right">
                      <Text fontSize="sm" fontWeight="700" color="heading.primary">{pct}%</Text>
                      <Text fontSize="xs" color="fg.muted">{s.participantsCompleted}/{s.participantsTotal}</Text>
                    </Box>
                  </Flex>
                )
              })}
            </Flex>
          </GlassPanel>
        </Grid>

        {/* Satisfaction */}
        <GlassPanel p={5}>
          <Flex justify="space-between" align="center">
            <Flex align="center" gap={3}>
              <Text fontSize="2xl">⭐</Text>
              <Box>
                <Text fontSize="sm" fontWeight="700" color="heading.primary">Satisfacción Promedio (Nivel 1 ROI)</Text>
                <Text fontSize="xs" color="fg.muted">Encuesta de satisfacción del proveedor — todos los cursos activos</Text>
              </Box>
            </Flex>
            <Text fontSize="3xl" fontWeight="800" fontFamily="heading" color="status.success">{stats.satisfactionAvg}%</Text>
          </Flex>
        </GlassPanel>
      </Box>
    </AppShell>
  )
}
