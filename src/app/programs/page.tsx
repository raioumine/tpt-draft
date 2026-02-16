'use client'
import { AppShell } from "@/components/layouts/Shell"
import { GlassPanel } from "@/components/atoms/GlassPanel"
import { Heading, Text, Box, Flex, Button, IconButton } from "@chakra-ui/react"
import { useTranslation } from "react-i18next"
import { mockPrograms, mockCourses } from "@/services/mockPrograms"
import { useState } from "react"
import { FaChevronDown, FaChevronRight, FaPlus, FaEdit, FaTrash, FaUpload } from "react-icons/fa"
import { BookOpen } from "lucide-react"
import type { Program } from "@/types/survey"

const ProgramRow = ({ program }: { program: Program }) => {
  const [expanded, setExpanded] = useState(false)
  const { t } = useTranslation()
  const totalHours = program.courses.reduce((sum, c) => sum + parseInt(c.duration), 0)

  return (
    <Box borderBottom="1px solid" borderColor="border.subtle">
      {/* Program header row */}
      <Flex
        px={5} py={4} align="center" cursor="pointer"
        _hover={{ bg: "bg.muted/30" }}
        transition="all 0.15s"
        onClick={() => setExpanded(!expanded)}
      >
        <Box color="fg.muted" mr={3} fontSize="sm" transition="transform 0.2s" transform={expanded ? "rotate(0)" : "rotate(0)"}>
          {expanded ? <FaChevronDown /> : <FaChevronRight />}
        </Box>
        <Box flex={2}>
          <Text fontSize="sm" fontWeight="700" color="heading.primary">{program.name}</Text>
          <Text fontSize="xs" color="fg.muted" mt={0.5} lineClamp={1}>{program.description}</Text>
        </Box>
        <Box flex={1} textAlign="center">
          <Flex align="center" justify="center" gap={1.5}>
            <Box color="brand.primary" fontSize="sm"><BookOpen size={14} /></Box>
            <Text fontSize="sm" fontWeight="600" color="fg.default">{program.courses.length}</Text>
          </Flex>
        </Box>
        <Box flex={1} textAlign="center">
          <Text fontSize="sm" color="fg.muted">{totalHours}hrs</Text>
        </Box>
        <Box w="100px" textAlign="right">
          <Flex gap={1} justify="end">
            <IconButton
              aria-label={t('common.edit')}
              size="xs" variant="ghost" color="fg.muted"
              onClick={(e) => { e.stopPropagation() }}
            >
              <FaEdit />
            </IconButton>
            <IconButton
              aria-label={t('common.delete')}
              size="xs" variant="ghost" color="red.400"
              onClick={(e) => { e.stopPropagation() }}
            >
              <FaTrash />
            </IconButton>
          </Flex>
        </Box>
      </Flex>

      {/* Nested courses */}
      {expanded && (
        <Box bg="bg.muted/20" borderTop="1px solid" borderColor="border.subtle">
          {program.courses.map((course) => (
            <Flex
              key={course.id} px={5} py={3} pl={14} align="center"
              borderBottom="1px solid" borderColor="border.subtle"
              _hover={{ bg: "bg.muted/40" }}
              transition="all 0.15s"
              _last={{ borderBottom: "none" }}
            >
              <Box flex={2}>
                <Text fontSize="sm" fontWeight="500" color="fg.default">{course.name}</Text>
                <Text fontSize="xs" color="fg.muted">{course.description}</Text>
              </Box>
              <Box flex={1}>
                <Text fontSize="xs" color="fg.muted">{course.instructor}</Text>
              </Box>
              <Box flex={1}>
                <Text fontSize="xs" color="fg.muted">{course.duration}</Text>
              </Box>
              <Box w="100px" textAlign="right">
                <Text fontSize="xs" color="fg.muted">{course.date}</Text>
              </Box>
            </Flex>
          ))}
          <Flex px={5} py={2.5} pl={14} align="center">
            <Button size="xs" variant="ghost" color="brand.primary" gap={1.5} _hover={{ bg: "brand.primary/10" }}>
              <FaPlus size={10} /> {t('programs.addCourse')}
            </Button>
          </Flex>
        </Box>
      )}
    </Box>
  )
}

const StandaloneCourseRow = ({ course }: { course: typeof mockCourses[0] }) => (
  <Flex
    px={5} py={4} align="center"
    borderBottom="1px solid" borderColor="border.subtle"
    _hover={{ bg: "bg.muted/30" }}
    transition="all 0.15s"
  >
    <Box w={7} mr={3} />
    <Box flex={2}>
      <Text fontSize="sm" fontWeight="600" color="heading.primary">{course.name}</Text>
      <Text fontSize="xs" color="fg.muted" mt={0.5}>{course.description}</Text>
    </Box>
    <Box flex={1}>
      <Text fontSize="sm" color="fg.default">{course.instructor}</Text>
    </Box>
    <Box flex={1}>
      <Text fontSize="sm" color="fg.muted">{course.duration}</Text>
    </Box>
    <Box w="100px" textAlign="right">
      <Flex gap={1} justify="end">
        <IconButton aria-label="Edit" size="xs" variant="ghost" color="fg.muted"><FaEdit /></IconButton>
        <IconButton aria-label="Delete" size="xs" variant="ghost" color="red.400"><FaTrash /></IconButton>
      </Flex>
    </Box>
  </Flex>
)

export default function ProgramsPage() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<'programs' | 'courses'>('programs')

  // Courses that don't belong to any program
  const programCourseIds = mockPrograms.flatMap(p => p.courses.map(c => c.id))
  const standaloneCourses = mockCourses.filter(c => !programCourseIds.includes(c.id))

  return (
    <AppShell>
      <Box maxW="1100px">
        <Flex justify="space-between" align="center" mb={6}>
          <Box>
            <Heading size="xl" fontWeight="800" fontFamily="heading" color="heading.primary">
              {t('programs.title')}
            </Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>{t('programs.subtitle')}</Text>
          </Box>
          <Flex gap={2}>
            <Button variant="outline" borderRadius="xl" px={5} fontWeight="600" borderColor="border.subtle" color="fg.default" gap={2}>
              <FaUpload size={12} /> {t('programs.bulkUpload')}
            </Button>
            <Button bg="brand.primary" color="white" borderRadius="xl" px={6} fontWeight="700" _hover={{ opacity: 0.9 }} gap={2}>
              <FaPlus size={12} /> {t('programs.newProgram')}
            </Button>
          </Flex>
        </Flex>

        {/* Tabs */}
        <Flex gap={1} mb={4} bg="bg.surface" borderRadius="xl" p={1} border="1px solid" borderColor="border.subtle" w="fit-content">
          <Button
            size="sm" borderRadius="lg" px={5} fontWeight="600"
            bg={tab === 'programs' ? 'brand.primary' : 'transparent'}
            color={tab === 'programs' ? 'white' : 'fg.muted'}
            _hover={{ bg: tab === 'programs' ? 'brand.primary' : 'brand.primary/10' }}
            onClick={() => setTab('programs')}
          >
            {t('programs.programsTab')} ({mockPrograms.length})
          </Button>
          <Button
            size="sm" borderRadius="lg" px={5} fontWeight="600"
            bg={tab === 'courses' ? 'brand.primary' : 'transparent'}
            color={tab === 'courses' ? 'white' : 'fg.muted'}
            _hover={{ bg: tab === 'courses' ? 'brand.primary' : 'brand.primary/10' }}
            onClick={() => setTab('courses')}
          >
            {t('programs.standaloneTab')} ({standaloneCourses.length})
          </Button>
        </Flex>

        {tab === 'programs' && (
          <GlassPanel>
            {/* Header */}
            <Flex px={5} py={3} borderBottom="1px solid" borderColor="border.subtle" bg="bg.muted/30">
              <Box w={7} mr={3} />
              <Text flex={2} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                {t('programs.program')}
              </Text>
              <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="center">
                {t('programs.coursesCount')}
              </Text>
              <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="center">
                {t('programs.totalHours')}
              </Text>
              <Text w="100px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="right">
                {t('programs.actions')}
              </Text>
            </Flex>

            {/* Programs */}
            {mockPrograms.map((program) => (
              <ProgramRow key={program.id} program={program} />
            ))}

            {/* Add program */}
            <Flex px={5} py={3} justify="center">
              <Button size="sm" variant="ghost" color="fg.muted" gap={2} _hover={{ color: 'brand.primary' }}>
                <FaPlus size={10} /> {t('programs.newProgram')}
              </Button>
            </Flex>
          </GlassPanel>
        )}

        {tab === 'courses' && (
          <GlassPanel>
            {/* Header */}
            <Flex px={5} py={3} borderBottom="1px solid" borderColor="border.subtle" bg="bg.muted/30">
              <Box w={7} mr={3} />
              <Text flex={2} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                {t('courses.course')}
              </Text>
              <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                {t('courses.instructor')}
              </Text>
              <Text flex={1} fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider">
                {t('courses.duration')}
              </Text>
              <Text w="100px" fontSize="xs" fontWeight="700" color="fg.muted" textTransform="uppercase" letterSpacing="wider" textAlign="right">
                {t('programs.actions')}
              </Text>
            </Flex>

            {standaloneCourses.length === 0 ? (
              <Flex py={8} justify="center">
                <Text fontSize="sm" color="fg.muted">{t('programs.noStandalone')}</Text>
              </Flex>
            ) : (
              standaloneCourses.map((course) => (
                <StandaloneCourseRow key={course.id} course={course} />
              ))
            )}

            <Flex px={5} py={3} justify="center">
              <Button size="sm" variant="ghost" color="fg.muted" gap={2} _hover={{ color: 'brand.primary' }}>
                <FaPlus size={10} /> {t('courses.newCourse')}
              </Button>
            </Flex>
          </GlassPanel>
        )}

        {/* Summary */}
        <Flex mt={4} gap={4} fontSize="13px" color="fg.muted" px={2}>
          <Text>
            {t('programs.totalPrograms')}: <Text as="span" fontFamily="var(--font-mono)" fontWeight="700" color="brand.primary">{mockPrograms.length}</Text>
          </Text>
          <Text>
            {t('programs.totalCoursesAll')}: <Text as="span" fontFamily="var(--font-mono)" fontWeight="700" color="brand.primary">{mockCourses.length}</Text>
          </Text>
          <Text>
            {t('programs.standalone')}: <Text as="span" fontFamily="var(--font-mono)" fontWeight="700" color="brand.primary">{standaloneCourses.length}</Text>
          </Text>
        </Flex>
      </Box>
    </AppShell>
  )
}
