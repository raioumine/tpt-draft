'use client'
import { useState } from "react"
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Button, Input } from "@chakra-ui/react"
import { mockUsers } from "@/services/mockOrganization"

export default function UsersPage() {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState(mockUsers)

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.area.toLowerCase().includes(search.toLowerCase())
  )

  const handleDeactivate = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isActive: false } : u))
  }

  const handleActivate = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isActive: true } : u))
  }

  return (
    <AppShell>
      <Box maxW="1100px">
        <Flex justify="space-between" align="center" mb={6}>
          <Box>
            <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">Colaboradores</Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>Gestión de usuarios, áreas y cargos</Text>
          </Box>
          <Flex gap={2}>
            <Button variant="outline" borderRadius="xl" px={5} fontWeight="600" borderColor="border.subtle" color="fg.default">
              Carga Masiva (Excel/PDF)
            </Button>
            <Button bg="brand.primary" color="white" borderRadius="xl" px={6} fontWeight="700" _hover={{ opacity: 0.9 }}>
              + Nuevo Colaborador
            </Button>
          </Flex>
        </Flex>

        {/* Search + Stats */}
        <Flex gap={4} mb={4}>
          <Input
            placeholder="Buscar por nombre, email o área..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            bg="bg.surface"
            borderColor="border.subtle"
            borderRadius="xl"
            _focus={{ borderColor: "brand.primary", boxShadow: "0 0 0 1px var(--chakra-colors-brand-primary)" }}
          />
          <GlassPanel px={5} py={2} display="flex" alignItems="center" gap={2} flexShrink={0}>
            <Text fontSize="xs" color="fg.muted">Activos:</Text>
            <Text fontSize="sm" fontWeight="700" color="status.success">{users.filter(u => u.isActive).length}</Text>
            <Text fontSize="xs" color="fg.muted" ml={2}>Inactivos:</Text>
            <Text fontSize="sm" fontWeight="700" color="status.error">{users.filter(u => !u.isActive).length}</Text>
          </GlassPanel>
        </Flex>

        <GlassPanel>
          <Flex px={5} py={3} borderBottom="1px solid" borderColor="border.subtle" bg="bg.muted/30">
            <Text flex={2} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Nombre</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Área</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Cargo</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">Jefe</Text>
            <Text w="100px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="center">Estado</Text>
            <Text w="100px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="right">Acción</Text>
          </Flex>

          {filtered.map((u) => (
            <Flex
              key={u.id}
              px={5}
              py={3}
              align="center"
              borderBottom="1px solid"
              borderColor="border.subtle"
              _hover={{ bg: "bg.muted/30" }}
              transition="all 0.15s"
              opacity={u.isActive ? 1 : 0.5}
            >
              <Box flex={2}>
                <Text fontSize="sm" fontWeight="600" color="heading.primary">{u.name}</Text>
                <Text fontSize="xs" color="fg.muted">{u.email}</Text>
              </Box>
              <Box flex={1}>
                <Text fontSize="sm" color="fg.default">{u.area}</Text>
              </Box>
              <Box flex={1}>
                <Text fontSize="sm" color="fg.muted">{u.role}</Text>
              </Box>
              <Box flex={1}>
                <Text fontSize="sm" color="fg.muted">{u.bossName || '—'}</Text>
              </Box>
              <Box w="100px" textAlign="center">
                <Text
                  fontSize="xs"
                  fontWeight="600"
                  color={u.isActive ? "status.success" : "status.error"}
                  bg={u.isActive ? "status.bg.success" : "status.bg.error"}
                  display="inline-block"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                >
                  {u.isActive ? 'Activo' : 'Inactivo'}
                </Text>
              </Box>
              <Box w="100px" textAlign="right">
                {u.isActive ? (
                  <Button
                    size="xs"
                    variant="ghost"
                    color="status.error"
                    onClick={() => handleDeactivate(u.id)}
                    _hover={{ bg: "status.bg.error" }}
                  >
                    Desvincular
                  </Button>
                ) : (
                  <Button
                    size="xs"
                    variant="ghost"
                    color="status.success"
                    onClick={() => handleActivate(u.id)}
                    _hover={{ bg: "status.bg.success" }}
                  >
                    Reactivar
                  </Button>
                )}
              </Box>
            </Flex>
          ))}
        </GlassPanel>
      </Box>
    </AppShell>
  )
}
