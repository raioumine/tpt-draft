'use client'
import { Button, Text, Box, Flex } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { useSurveyStore } from "@/store/survey-store"
import { BasicInfo, ComponentType, EvaluatorType, EvaluationLevel } from "@/types/survey"
import { useTranslation } from "react-i18next"
import { FaChartBar, FaClipboardList, FaPlus } from "react-icons/fa"
import { GraduationCap, BookOpen } from "lucide-react"
import { mockPrograms, mockCourses } from "@/services/mockPrograms"

// Helper Styles
const inputStyle = { padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', fontSize: '14px', width: '100%', outline: 'none', background: 'var(--bg-input)', color: 'var(--text-900)' }

const RadioItem = ({ label, val, recommended, currentType, onClick }: { label: string, val: string, recommended?: boolean, currentType: string, onClick: (val: string) => void }) => {
    const isSelected = currentType === val
    return (
        <Flex
            flex={1} py={3} px={4} borderRadius="var(--radius-sm)" border="1.5px solid" fontSize="13px" fontWeight="500" cursor="pointer" transition="all 0.15s" position="relative" justify="center"
            borderColor={isSelected ? "var(--primary)" : "var(--border)"}
            bg={isSelected ? "var(--primary-light)" : "transparent"}
            color={isSelected ? "var(--primary)" : "inherit"}
            onClick={() => onClick(val)}
        >
            {recommended && <Box position="absolute" top="-8px" right="12px" bg="var(--primary)" color="white" fontSize="9px" fontWeight="700" px={2} borderRadius="4px">Recomendado</Box>}
            {label}
        </Flex>
    )
}

const CheckItem = ({ label, checked, onClick }: { label: string, checked: boolean, onClick: () => void }) => (
    <Flex
        align="center" gap={2} px={4} py={2.5} borderRadius="var(--radius-sm)" border="1.5px solid" cursor="pointer" fontSize="13px" fontWeight="500" transition="all 0.15s"
        borderColor={checked ? "var(--primary)" : "var(--border)"}
        bg={checked ? "var(--primary-light)" : "transparent"}
        color={checked ? "var(--primary)" : "inherit"}
        onClick={onClick}
    >
        <Flex w="18px" h="18px" borderRadius="4px" border="2px solid" borderColor={checked ? "var(--primary)" : "var(--border)"} align="center" justify="center" bg={checked ? "var(--primary)" : "transparent"} color="white" fontSize="11px">
            {checked && "✓"}
        </Flex>
        {label}
    </Flex>
)

const CourseMethodBtn = ({ label, icon, val, courseMethod, onClick }: { label: string, icon: React.ReactNode, val: string, courseMethod: string, onClick: (val: string) => void }) => {
    const isSelected = courseMethod === val
    return (
        <Flex
            flex={1} direction="column" align="center" p={3} border="1.5px solid" borderRadius="var(--radius-sm)" cursor="pointer" fontSize="12px" fontWeight="500" transition="all 0.15s" gap={1}
            borderColor={isSelected ? "var(--primary)" : "var(--border)"}
            bg={isSelected ? "var(--primary-light)" : "transparent"}
            color={isSelected ? "var(--primary)" : "inherit"}
            onClick={() => onClick(val)}
        >
            <Box fontSize="xl">{icon}</Box>
            {label}
        </Flex>
    )
}

const EvalLevelCard = ({ icon, label, description, val, current, onClick }: { icon: React.ReactNode, label: string, description: string, val: EvaluationLevel, current: EvaluationLevel, onClick: (v: EvaluationLevel) => void }) => {
    const isSelected = current === val
    return (
        <Flex
            flex={1} direction="column" align="center" p={4} border="2px solid" borderRadius="var(--radius-sm)" cursor="pointer" transition="all 0.2s" gap={2} textAlign="center"
            borderColor={isSelected ? "var(--primary)" : "var(--border)"}
            bg={isSelected ? "var(--primary-light)" : "transparent"}
            color={isSelected ? "var(--primary)" : "inherit"}
            _hover={{ borderColor: 'var(--primary)', transform: 'translateY(-2px)' }}
            onClick={() => onClick(val)}
        >
            <Box fontSize="2xl" color={isSelected ? "var(--primary)" : "var(--text-400)"}>{icon}</Box>
            <Text fontSize="14px" fontWeight="700" color={isSelected ? "var(--primary)" : "var(--text-900)"}>{label}</Text>
            <Text fontSize="11px" color="var(--text-500)" lineHeight="1.4">{description}</Text>
        </Flex>
    )
}

export const Step1BasicInfo = () => {
    const { updateBasicInfo, setStep, basicInfo } = useSurveyStore()
    const { t } = useTranslation()
    const { register, handleSubmit, setValue, watch } = useForm<BasicInfo>({
        defaultValues: {
            name: basicInfo.name || "Evaluación Power BI — Febrero 2026",
            program: basicInfo.program || "",
            audience: basicInfo.audience || "COLLABORATORS",
            type: basicInfo.type || "PRE_POST",
            evaluators: basicInfo.evaluators || ['COLLABORATORS', 'MANAGERS'],
            components: basicInfo.components || ['CONTENTS', 'TRANSFER'],
            courseMethod: basicInfo.courseMethod || 'UPLOAD',
            evaluationLevel: basicInfo.evaluationLevel || 'course',
            selectedProgram: basicInfo.selectedProgram || '',
            selectedCourses: basicInfo.selectedCourses || [],
        }
    })

    const courseMethod = watch('courseMethod')
    const currentEvaluators = watch('evaluators')
    const currentComponents = watch('components')
    const currentType = watch('type')
    const evaluationLevel = watch('evaluationLevel')
    const selectedProgram = watch('selectedProgram')
    const selectedCourses = watch('selectedCourses') || []

    const toggleEvaluator = (val: EvaluatorType) => {
        const current = currentEvaluators || []
        if (current.includes(val)) setValue('evaluators', current.filter(X => X !== val))
        else setValue('evaluators', [...current, val])
    }

    const toggleComponent = (val: ComponentType) => {
        const current = currentComponents || []
        if (current.includes(val)) setValue('components', current.filter(X => X !== val))
        else setValue('components', [...current, val])
    }

    const toggleCourse = (courseId: string) => {
        if (selectedCourses.includes(courseId)) {
            setValue('selectedCourses', selectedCourses.filter(id => id !== courseId))
        } else {
            setValue('selectedCourses', [...selectedCourses, courseId])
        }
    }

    const handleProgramSelect = (programId: string) => {
        setValue('selectedProgram', programId)
        const program = mockPrograms.find(p => p.id === programId)
        if (program) {
            setValue('selectedCourses', program.courses.map(c => c.id))
        }
    }

    const onSubmit = (data: BasicInfo) => {
        updateBasicInfo(data)
        setStep(2)
    }

    const selectedProgramObj = mockPrograms.find(p => p.id === selectedProgram)

    return (
        <Box as="form" onSubmit={handleSubmit(onSubmit)} w="full">
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={5}>
                <Box gridColumn="1 / -1">
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5} display="block">{t('wizard.evalName')} *</Text>
                    <input {...register("name")} style={inputStyle} />
                </Box>

                <Box>
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5} display="block">{t('wizard.evalType')} *</Text>
                    <Flex gap={3}>
                        <RadioItem label="PRE" val="PRE" currentType={currentType} onClick={(v) => setValue('type', v as BasicInfo['type'])} />
                        <RadioItem label="POST" val="POST" currentType={currentType} onClick={(v) => setValue('type', v as BasicInfo['type'])} />
                        <RadioItem label="Ambas" val="PRE_POST" recommended currentType={currentType} onClick={(v) => setValue('type', v as BasicInfo['type'])} />
                    </Flex>
                </Box>

                <Box>
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5} display="block">{t('wizard.components')} *</Text>
                    <Flex gap={3}>
                        <CheckItem label={t('wizard.contentEval')} checked={currentComponents?.includes('CONTENTS')} onClick={() => toggleComponent('CONTENTS')} />
                        <CheckItem label={t('wizard.transferSurvey')} checked={currentComponents?.includes('TRANSFER')} onClick={() => toggleComponent('TRANSFER')} />
                    </Flex>
                </Box>

                <Box gridColumn="1 / -1">
                    <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={1.5} display="block">{t('wizard.evaluators')} *</Text>
                    <Flex gap={3}>
                        <CheckItem label={t('wizard.collaborators')} checked={currentEvaluators?.includes('COLLABORATORS')} onClick={() => toggleEvaluator('COLLABORATORS')} />
                        <CheckItem label={t('wizard.managers')} checked={currentEvaluators?.includes('MANAGERS')} onClick={() => toggleEvaluator('MANAGERS')} />
                    </Flex>
                </Box>
            </Box>

            {/* Evaluation Level Selector */}
            <Box mt={6} p={4} bg="var(--bg)" border="1px solid var(--border)" borderRadius="var(--radius)">
                <Text fontSize="13px" fontWeight="700" color="var(--text-900)" mb={3}>{t('programs.evalLevel')} *</Text>
                <Flex gap={4} mb={4}>
                    <EvalLevelCard
                        icon={<GraduationCap size={28} />}
                        label={t('programs.evalProgram')}
                        description={t('programs.evalProgramDesc')}
                        val="program"
                        current={evaluationLevel}
                        onClick={(v) => {
                            setValue('evaluationLevel', v)
                            setValue('selectedProgram', '')
                            setValue('selectedCourses', [])
                        }}
                    />
                    <EvalLevelCard
                        icon={<BookOpen size={28} />}
                        label={t('programs.evalCourse')}
                        description={t('programs.evalCourseDesc')}
                        val="course"
                        current={evaluationLevel}
                        onClick={(v) => {
                            setValue('evaluationLevel', v)
                            setValue('selectedProgram', '')
                            setValue('selectedCourses', [])
                        }}
                    />
                </Flex>

                {/* Program Level: Select Program → Auto-select courses */}
                {evaluationLevel === 'program' && (
                    <Box>
                        <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={2}>{t('programs.selectProgram')}</Text>
                        <Flex direction="column" gap={2}>
                            {mockPrograms.map((prog) => {
                                const isSelected = selectedProgram === prog.id
                                return (
                                    <Flex
                                        key={prog.id}
                                        p={3} border="1.5px solid" borderRadius="var(--radius-sm)" cursor="pointer" transition="all 0.15s"
                                        borderColor={isSelected ? "var(--primary)" : "var(--border)"}
                                        bg={isSelected ? "var(--primary-light)" : "var(--bg-input)"}
                                        onClick={() => handleProgramSelect(prog.id)}
                                        direction="column" gap={1}
                                    >
                                        <Flex align="center" gap={2}>
                                            <Flex w="18px" h="18px" borderRadius="full" border="2px solid" borderColor={isSelected ? "var(--primary)" : "var(--border)"} align="center" justify="center" bg={isSelected ? "var(--primary)" : "transparent"} color="white" fontSize="10px" flexShrink={0}>
                                                {isSelected && "✓"}
                                            </Flex>
                                            <Text fontSize="13px" fontWeight="600" color={isSelected ? "var(--primary)" : "var(--text-900)"}>{prog.name}</Text>
                                            <Box as="span" ml="auto" px={2} py={0.5} borderRadius="full" fontSize="10px" fontWeight="700" bg="var(--primary-light)" color="var(--primary)">
                                                {prog.courses.length} cursos
                                            </Box>
                                        </Flex>
                                        <Text fontSize="11px" color="var(--text-500)" pl={6}>{prog.description}</Text>
                                    </Flex>
                                )
                            })}
                        </Flex>

                        {/* Show selected program's courses */}
                        {selectedProgramObj && (
                            <Box mt={3} p={3} bg="var(--bg-input)" borderRadius="var(--radius-sm)" border="1px solid var(--border)">
                                <Text fontSize="11px" fontWeight="700" color="var(--text-500)" mb={2} textTransform="uppercase" letterSpacing="wider">
                                    Cursos incluidos ({selectedProgramObj.courses.length})
                                </Text>
                                <Flex direction="column" gap={1.5}>
                                    {selectedProgramObj.courses.map((c) => (
                                        <Flex key={c.id} align="center" gap={2} fontSize="12px" color="var(--text-700)">
                                            <Box w="6px" h="6px" borderRadius="full" bg="var(--primary)" flexShrink={0} />
                                            <Text fontWeight="500">{c.name}</Text>
                                            <Text color="var(--text-400)" ml="auto">{c.duration}</Text>
                                        </Flex>
                                    ))}
                                </Flex>
                            </Box>
                        )}
                    </Box>
                )}

                {/* Course Level: Select individual courses */}
                {evaluationLevel === 'course' && (
                    <Box>
                        <Text fontSize="13px" fontWeight="600" color="var(--text-700)" mb={2}>{t('programs.selectCourses')}</Text>

                        {/* Course method buttons */}
                        <Flex gap={3} mb={3}>
                            <CourseMethodBtn label={t('wizard.bulkUpload')} val="UPLOAD" icon={<FaChartBar />} courseMethod={courseMethod || 'UPLOAD'} onClick={(v) => setValue('courseMethod', v as BasicInfo['courseMethod'])} />
                            <CourseMethodBtn label={t('wizard.selectCourse')} val="SELECT" icon={<FaClipboardList />} courseMethod={courseMethod || 'UPLOAD'} onClick={(v) => setValue('courseMethod', v as BasicInfo['courseMethod'])} />
                            <CourseMethodBtn label={t('wizard.manualCreate')} val="CREATE" icon={<FaPlus />} courseMethod={courseMethod || 'UPLOAD'} onClick={(v) => setValue('courseMethod', v as BasicInfo['courseMethod'])} />
                        </Flex>

                        {courseMethod === 'SELECT' && (
                            <Flex direction="column" gap={1.5}>
                                {mockCourses.map((course) => {
                                    const isSelected = selectedCourses.includes(course.id)
                                    return (
                                        <Flex
                                            key={course.id}
                                            align="center" gap={2.5} px={3} py={2.5} border="1.5px solid" borderRadius="var(--radius-sm)" cursor="pointer" transition="all 0.15s"
                                            borderColor={isSelected ? "var(--primary)" : "var(--border)"}
                                            bg={isSelected ? "var(--primary-light)" : "var(--bg-input)"}
                                            onClick={() => toggleCourse(course.id)}
                                        >
                                            <Flex w="18px" h="18px" borderRadius="4px" border="2px solid" borderColor={isSelected ? "var(--primary)" : "var(--border)"} align="center" justify="center" bg={isSelected ? "var(--primary)" : "transparent"} color="white" fontSize="10px" flexShrink={0}>
                                                {isSelected && "✓"}
                                            </Flex>
                                            <Box flex={1}>
                                                <Text fontSize="13px" fontWeight="500" color={isSelected ? "var(--primary)" : "var(--text-900)"}>{course.name}</Text>
                                                <Text fontSize="11px" color="var(--text-500)">{course.instructor} — {course.duration}</Text>
                                            </Box>
                                            <Text fontSize="11px" color="var(--text-400)">{course.date}</Text>
                                        </Flex>
                                    )
                                })}
                                {selectedCourses.length > 0 && (
                                    <Text fontSize="12px" color="var(--primary)" fontWeight="600" mt={1}>
                                        {selectedCourses.length} curso{selectedCourses.length !== 1 ? 's' : ''} seleccionado{selectedCourses.length !== 1 ? 's' : ''}
                                    </Text>
                                )}
                            </Flex>
                        )}
                        {courseMethod === 'UPLOAD' && (
                            <Box p={4} border="1.5px dashed var(--border)" borderRadius="var(--radius-sm)" textAlign="center" bg="var(--bg-input)" cursor="pointer" _hover={{ borderColor: 'var(--primary)' }}>
                                <Text fontSize="sm" color="var(--text-500)">Haz clic para subir tu archivo (Excel o PDF)</Text>
                            </Box>
                        )}
                    </Box>
                )}
            </Box>

            <Flex justify="end" mt={8}>
                <Button type="submit" bg="var(--primary)" color="white" px={6} py={2.5} borderRadius="var(--radius-sm)" _hover={{ bg: "var(--primary-hover)" }}>
                    {t('wizard.nextStep')} →
                </Button>
            </Flex>
        </Box>
    )
}
