'use client'
import { Text, Flex } from "@chakra-ui/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const routeLabels: Record<string, string> = {
  '/': 'Dashboard',
  '/surveys/create': 'Crear Evaluación',
  '/surveys': 'Evaluaciones',
  '/courses': 'Cursos',
  '/users': 'Colaboradores',
  '/areas': 'Áreas',
}

export const Header = () => {
  const pathname = usePathname()
  const currentLabel = routeLabels[pathname] || 'Dashboard'

  return (
    <Flex
      h="56px"
      bg="bg.surface"
      backdropFilter="blur(16px)"
      borderBottom="1px solid"
      borderColor="border.subtle"
      align="center"
      px={7}
      flexShrink={0}
      justify="space-between"
      zIndex="10"
    >
      <Flex fontSize="sm" color="fg.muted" align="center">
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Text color="fg.muted" _hover={{ color: "brand.primary" }} transition="color 0.2s">Home</Text>
        </Link>
        <Text mx={2} color="border.subtle">/</Text>
        <Text fontWeight="600" color="heading.primary">{currentLabel}</Text>
      </Flex>

      <Flex align="center" gap={3}>
        <Flex direction="column" align="end" display={{ base: 'none', md: 'flex' }}>
          <Text fontSize="13px" fontWeight="600" color="heading.primary">Raimundo Silva</Text>
          <Text fontSize="11px" color="fg.muted">Admin</Text>
        </Flex>
        <Flex
          w={9}
          h={9}
          borderRadius="full"
          bg="brand.primary/15"
          color="brand.primary"
          align="center"
          justify="center"
          fontSize="sm"
          fontWeight="700"
          border="2px solid"
          borderColor="brand.primary"
        >
          RS
        </Flex>
      </Flex>
    </Flex>
  )
}
