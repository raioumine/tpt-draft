'use client'
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Grid } from "@chakra-ui/react"
import { mockAreas, mockUsers } from "@/services/mockOrganization"

export default function AreasPage() {
  return (
    <AppShell>
      <Box maxW="1100px">
        <Box mb={6}>
          <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">Áreas</Heading>
          <Text fontSize="sm" color="fg.muted" mt={1}>Colaboradores agrupados por área organizacional</Text>
        </Box>

        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
          {mockAreas.map((area) => {
            const areaUsers = mockUsers.filter((u) => u.areaId === area.id)
            const activeCount = areaUsers.filter((u) => u.isActive).length
            return (
              <GlassPanel key={area.id} p={5}>
                <Flex justify="space-between" align="center" mb={4}>
                  <Box>
                    <Heading size="md" fontWeight="700" fontFamily="heading" color="heading.primary">{area.name}</Heading>
                    <Text fontSize="xs" color="fg.muted">{activeCount} activos de {areaUsers.length} colaboradores</Text>
                  </Box>
                  <Flex
                    w={10}
                    h={10}
                    borderRadius="xl"
                    bg="brand.primary/10"
                    color="brand.primary"
                    align="center"
                    justify="center"
                    fontSize="lg"
                    fontWeight="800"
                  >
                    {areaUsers.length}
                  </Flex>
                </Flex>

                <Flex direction="column" gap={1}>
                  {areaUsers.map((u) => (
                    <Flex
                      key={u.id}
                      justify="space-between"
                      align="center"
                      p={2}
                      borderRadius="lg"
                      _hover={{ bg: "bg.muted/50" }}
                      transition="all 0.15s"
                      opacity={u.isActive ? 1 : 0.4}
                    >
                      <Box>
                        <Text fontSize="sm" fontWeight="500" color="fg.default">{u.name}</Text>
                        <Text fontSize="xs" color="fg.muted">{u.role}</Text>
                      </Box>
                      <Text
                        fontSize="10px"
                        fontWeight="600"
                        color={u.isActive ? "status.success" : "status.error"}
                      >
                        {u.isActive ? 'Activo' : 'Inactivo'}
                      </Text>
                    </Flex>
                  ))}
                </Flex>
              </GlassPanel>
            )
          })}
        </Grid>
      </Box>
    </AppShell>
  )
}
