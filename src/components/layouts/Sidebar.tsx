'use client'
import { Box, VStack, Text, Flex, Heading, IconButton, Tooltip, Button } from "@chakra-ui/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslation } from "react-i18next"
import {
  LayoutDashboard,
  Sparkles,
  ClipboardList,
  BookOpen,
  GraduationCap,
  Users,
  Building2,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { ThemeToggle } from "../atoms/ThemeToggle"
import { LanguageSwitcher } from "../atoms/LanguageSwitcher"
import { useState } from "react"

interface NavItemProps {
  href: string
  icon: React.ReactNode
  label: string
  currentPath: string
  collapsed?: boolean
}

interface NavGroupProps {
  icon: React.ReactNode
  label: string
  currentPath: string
  collapsed?: boolean
  children: { href: string; icon: React.ReactNode; label: string }[]
}

const NavItem = ({ href, icon, label, currentPath, collapsed }: NavItemProps) => {
  const isActive = currentPath === href || (href !== '/' && currentPath.startsWith(href))

  const link = (
    <Link href={href} style={{ textDecoration: 'none', width: '100%' }}>
      <Button
        variant="ghost"
        width="full"
        justifyContent={collapsed ? 'center' : 'flex-start'}
        gap={collapsed ? '0' : '3'}
        px={collapsed ? '2' : '4'}
        py="6"
        borderRadius="xl"
        bg={isActive ? "brand.primary" : "transparent"}
        color={isActive ? "white" : "fg.default"}
        boxShadow={isActive ? "md" : "none"}
        _hover={{
          bg: isActive ? "brand.primary" : "brand.primary/10",
          transform: collapsed ? "none" : "translateX(4px)",
          color: isActive ? "white" : "brand.primary",
        }}
        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      >
        <Box
          fontSize="lg"
          display="flex"
          alignItems="center"
          color={isActive ? "white" : "fg.default"}
          transition="color 0.2s"
        >
          {icon}
        </Box>
        {!collapsed && <Text fontWeight="bold" fontSize="sm">{label}</Text>}
      </Button>
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip.Root openDelay={0} closeDelay={0} positioning={{ placement: 'right' }}>
        <Tooltip.Trigger asChild>
          <Box w="full">{link}</Box>
        </Tooltip.Trigger>
        <Tooltip.Positioner>
          <Tooltip.Content
            bg="gray.900"
            color="white"
            px="3"
            py="1.5"
            borderRadius="md"
            fontSize="sm"
            fontWeight="medium"
            boxShadow="lg"
          >
            {label}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
    )
  }

  return link
}

const NavGroup = ({ icon, label, currentPath, collapsed, children }: NavGroupProps) => {
  const isAnyChildActive = children.some(c => currentPath === c.href || currentPath.startsWith(c.href))
  const [open, setOpen] = useState(isAnyChildActive)

  const trigger = (
    <Button
      variant="ghost"
      width="full"
      justifyContent={collapsed ? 'center' : 'flex-start'}
      gap={collapsed ? '0' : '3'}
      px={collapsed ? '2' : '4'}
      py="6"
      borderRadius="xl"
      bg={isAnyChildActive && collapsed ? "brand.primary" : "transparent"}
      color={isAnyChildActive && collapsed ? "white" : "fg.default"}
      _hover={{
        bg: "brand.primary/10",
        transform: collapsed ? "none" : "translateX(4px)",
        color: "brand.primary",
      }}
      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      onClick={() => !collapsed && setOpen(!open)}
    >
      <Box
        fontSize="lg"
        display="flex"
        alignItems="center"
        color={isAnyChildActive && collapsed ? "white" : "fg.default"}
        transition="color 0.2s"
      >
        {icon}
      </Box>
      {!collapsed && (
        <>
          <Text fontWeight="bold" fontSize="sm" flex={1} textAlign="left">{label}</Text>
          <Box
            transition="transform 0.2s"
            transform={open ? "rotate(0deg)" : "rotate(-90deg)"}
            color="fg.muted"
          >
            <ChevronDown size={14} />
          </Box>
        </>
      )}
    </Button>
  )

  if (collapsed) {
    return (
      <Tooltip.Root openDelay={0} closeDelay={0} positioning={{ placement: 'right' }}>
        <Tooltip.Trigger asChild>
          <Box w="full">
            <Link href={children[0]?.href || '#'} style={{ textDecoration: 'none', width: '100%' }}>
              {trigger}
            </Link>
          </Box>
        </Tooltip.Trigger>
        <Tooltip.Positioner>
          <Tooltip.Content
            bg="gray.900" color="white" px="3" py="1.5"
            borderRadius="md" fontSize="sm" fontWeight="medium" boxShadow="lg"
          >
            {label}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
    )
  }

  return (
    <Box>
      {trigger}
      {open && (
        <VStack gap="0.5" align="stretch" pl="6" mt="-1" mb="1">
          {children.map((child) => {
            const isActive = currentPath === child.href || currentPath.startsWith(child.href)
            return (
              <Link key={child.href} href={child.href} style={{ textDecoration: 'none', width: '100%' }}>
                <Button
                  variant="ghost"
                  width="full"
                  justifyContent="flex-start"
                  gap="2.5"
                  px="3"
                  py="5"
                  borderRadius="lg"
                  bg={isActive ? "brand.primary/15" : "transparent"}
                  color={isActive ? "brand.primary" : "fg.muted"}
                  fontWeight={isActive ? "700" : "500"}
                  _hover={{
                    bg: "brand.primary/10",
                    color: "brand.primary",
                  }}
                  transition="all 0.2s"
                  fontSize="sm"
                >
                  <Box fontSize="md" display="flex" alignItems="center">{child.icon}</Box>
                  {child.label}
                </Button>
              </Link>
            )
          })}
        </VStack>
      )}
    </Box>
  )
}

const SectionTitle = ({ title, collapsed }: { title: string; collapsed: boolean }) => {
  if (collapsed) return null
  return (
    <Text
      fontSize="10px"
      fontWeight="700"
      textTransform="uppercase"
      letterSpacing="widest"
      color="fg.muted"
      px={4}
      mb={2}
      mt={4}
      whiteSpace="nowrap"
    >
      {title}
    </Text>
  )
}

export const Sidebar = ({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) => {
  const pathname = usePathname()
  const { t } = useTranslation()

  const navSections = [
    { section: t('sections.general'), items: [
      { type: 'link' as const, href: '/', icon: <LayoutDashboard size={18} />, label: t('nav.dashboard') },
    ]},
    { section: t('sections.tpt'), items: [
      { type: 'link' as const, href: '/surveys/create', icon: <Sparkles size={18} />, label: t('nav.createSurvey') },
      { type: 'link' as const, href: '/surveys', icon: <ClipboardList size={18} />, label: t('nav.surveys') },
      { type: 'group' as const, icon: <GraduationCap size={18} />, label: t('nav.programs'), children: [
        { href: '/programs', icon: <GraduationCap size={16} />, label: t('nav.programs') },
        { href: '/courses', icon: <BookOpen size={16} />, label: t('nav.courses') },
      ]},
    ]},
    { section: t('sections.organization'), items: [
      { type: 'link' as const, href: '/users', icon: <Users size={18} />, label: t('nav.users') },
      { type: 'link' as const, href: '/areas', icon: <Building2 size={18} />, label: t('nav.areas') },
    ]},
  ]

  return (
    <Box
      as="nav"
      width={collapsed ? '16' : '72'}
      h="100vh"
      flexShrink={0}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      borderRight="1px solid"
      borderColor="border.subtle"
      bg="bg.surface"
      backdropFilter="blur(20px)"
      zIndex="20"
      transition="width 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      overflow="hidden"
    >
      {/* Top: Logo + Nav */}
      <Box overflowY="auto" overflowX="hidden">
        {/* Logo */}
        <Flex p={collapsed ? '4' : '8'} align="center" gap="4" justify={collapsed ? 'center' : 'flex-start'}>
          <Flex
            w={10}
            h={10}
            borderRadius="xl"
            bg="brand.primary"
            shadow="xl"
            align="center"
            justify="center"
            color="white"
            fontWeight="bold"
            fontSize="xl"
            fontFamily="heading"
            border="1px solid"
            borderColor="brand.primary/50"
            flexShrink={0}
          >
            U
          </Flex>
          {!collapsed && (
            <Heading
              size="lg"
              fontWeight="800"
              fontFamily="heading"
              letterSpacing="tight"
              color="brand.primary"
              whiteSpace="nowrap"
            >
              Umine
            </Heading>
          )}
        </Flex>

        {/* Nav Items */}
        <Box px={collapsed ? '2' : '4'} py="2">
          {navSections.map((group) => (
            <Box key={group.section}>
              <SectionTitle title={group.section} collapsed={collapsed} />
              <VStack gap="1" align="stretch" px={collapsed ? '0' : '2'}>
                {group.items.map((item) => {
                  if (item.type === 'group' && 'children' in item) {
                    return (
                      <NavGroup
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        currentPath={pathname}
                        collapsed={collapsed}
                        children={item.children}
                      />
                    )
                  }
                  if (item.type === 'link' && 'href' in item) {
                    return (
                      <NavItem
                        key={item.href}
                        href={item.href}
                        icon={item.icon}
                        label={item.label}
                        currentPath={pathname}
                        collapsed={collapsed}
                      />
                    )
                  }
                  return null
                })}
              </VStack>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Bottom: Controls + User */}
      <Box p={collapsed ? '2' : '4'} borderTop="1px solid" borderColor="border.subtle" bg="bg.surface">
        {/* Collapse toggle */}
        <Flex justify="center" mb="2">
          <IconButton
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            variant="ghost"
            size="sm"
            color="fg.muted"
            onClick={onToggle}
            _hover={{ color: 'brand.primary' }}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </IconButton>
        </Flex>

        {/* Theme + Language */}
        {!collapsed && (
          <Flex gap="2" mb="3" justify="center">
            <ThemeToggle />
            <LanguageSwitcher />
          </Flex>
        )}

        {/* User */}
        {!collapsed ? (
          <Flex align="center" gap="3" px="3" py="3" borderRadius="xl">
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
              flexShrink={0}
            >
              RB
            </Flex>
            <VStack align="start" gap={0} overflow="hidden" flex={1}>
              <Text fontSize="sm" fontWeight="bold" truncate w="full" color="fg.default">
                Raimundo Burchardt
              </Text>
              <Text fontSize="xs" color="fg.muted" truncate w="full">
                raimundo@umine.com
              </Text>
            </VStack>
            <IconButton
              aria-label={t('auth.signOut')}
              variant="ghost"
              size="sm"
              color="fg.muted"
              _hover={{ color: 'red.500' }}
            >
              <LogOut size={16} />
            </IconButton>
          </Flex>
        ) : (
          <Flex direction="column" align="center" gap="2">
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
              RB
            </Flex>
            <IconButton
              aria-label={t('auth.signOut')}
              variant="ghost"
              size="xs"
              color="fg.muted"
              _hover={{ color: 'red.500' }}
            >
              <LogOut size={14} />
            </IconButton>
          </Flex>
        )}
      </Box>
    </Box>
  )
}
