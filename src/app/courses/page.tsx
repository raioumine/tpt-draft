'use client'
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Button } from "@chakra-ui/react"
import { useTranslation } from "react-i18next"
import { mockCourses, mockPrograms } from "@/services/mockPrograms"

export default function CoursesPage() {
  const { t } = useTranslation()

  const getProgramName = (courseId: string) => {
    const program = mockPrograms.find(p => p.courses.some(c => c.id === courseId))
    return program?.name || null
  }

  return (
    <AppShell>
      <Box maxW="1100px">
        <Flex justify="space-between" align="center" mb={6}>
          <Box>
            <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">{t('courses.title')}</Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>{t('courses.subtitle')}</Text>
          </Box>
          <Flex gap={2}>
            <Button variant="outline" borderRadius="xl" px={5} fontWeight="600" borderColor="border.subtle" color="fg.default">
              {t('courses.bulkUpload')}
            </Button>
            <Button bg="brand.primary" color="white" borderRadius="xl" px={6} fontWeight="700" _hover={{ opacity: 0.9 }}>
              {t('courses.newCourse')}
            </Button>
          </Flex>
        </Flex>

        <GlassPanel>
          <Flex px={5} py={3} borderBottom="1px solid" borderColor="border.subtle" bg="bg.muted/30">
            <Text flex={2} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">{t('courses.course')}</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">{t('courses.instructor')}</Text>
            <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">{t('courses.duration')}</Text>
            <Text w="100px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="right">{t('courses.date')}</Text>
          </Flex>

          {mockCourses.map((c) => {
            const programName = getProgramName(c.id)
            return (
              <Flex
                key={c.id}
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
                  <Text fontSize="sm" fontWeight="600" color="heading.primary">{c.name}</Text>
                  <Flex align="center" gap={2} mt={0.5}>
                    <Text fontSize="xs" color="fg.muted">{c.description}</Text>
                    {programName && (
                      <Box as="span" px={2} py={0.5} borderRadius="full" fontSize="10px" fontWeight="600" bg="brand.primary/10" color="brand.primary" whiteSpace="nowrap">
                        {programName}
                      </Box>
                    )}
                  </Flex>
                </Box>
                <Box flex={1}>
                  <Text fontSize="sm" color="fg.default">{c.instructor}</Text>
                </Box>
                <Box flex={1}>
                  <Text fontSize="sm" color="fg.muted">{c.duration}</Text>
                </Box>
                <Box w="100px" textAlign="right">
                  <Text fontSize="xs" color="fg.muted">{c.date}</Text>
                </Box>
              </Flex>
            )
          })}
        </GlassPanel>
      </Box>
    </AppShell>
  )
}
