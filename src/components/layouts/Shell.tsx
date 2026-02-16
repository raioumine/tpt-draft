'use client'
import { useState } from "react"
import { Box, Flex } from "@chakra-ui/react"
import { Sidebar } from "./Sidebar"
import { Header } from "./Header"
import { BackgroundBlobs } from "../atoms/BackgroundBlobs"

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <Flex h="100vh" bg="bg.canvas" color="fg.default" overflow="hidden" position="relative">
      <BackgroundBlobs />

      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      <Flex direction="column" flex="1" overflow="hidden" position="relative" zIndex="1" minW={0}>
        <Header />
        <Box
          flex="1"
          overflowY="auto"
          overflowX="hidden"
          px={{ base: 4, md: 8 }}
          py={{ base: 6, md: 8 }}
          css={{
            "&::-webkit-scrollbar": { width: "4px" },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            "&::-webkit-scrollbar-thumb": { background: "rgba(100, 100, 100, 0.1)", borderRadius: "10px" },
          }}
        >
          <Box maxW="1400px" mx="auto" w="100%">
            {children}
          </Box>
        </Box>
      </Flex>
    </Flex>
  )
}
