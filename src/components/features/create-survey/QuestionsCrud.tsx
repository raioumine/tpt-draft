'use client'
import { Box, IconButton, Text, Flex, Button } from "@chakra-ui/react"
import { Question } from "@/types/survey"
import { FaTrash, FaEdit, FaPlus, FaRedo } from "react-icons/fa"
import { QuestionEditor } from "./QuestionEditor"
import { useState } from "react"

export const QuestionsCrud = ({ questions, onRemove, onUpdate, onAdd, onRegenerate }: {
    questions: Question[],
    onRemove: (id: string) => void,
    onUpdate: (id: string, q: Partial<Question>) => void,
    onAdd: (q: Question) => void,
    onRegenerate: () => void
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const onOpen = () => setIsOpen(true)
    const onClose = () => setIsOpen(false)
    const [editingQ, setEditingQ] = useState<Question | undefined>(undefined)

    const handleEdit = (q: Question) => {
        setEditingQ(q)
        onOpen()
    }

    const handleAdd = () => {
        setEditingQ(undefined)
        onOpen()
    }

    const handleSave = (q: Question) => {
        if (editingQ) {
            onUpdate(q.id, q)
        } else {
            onAdd(q)
        }
    }

    const toggleSelect = (id: string, current: boolean) => {
        onUpdate(id, { isSelected: !current })
    }

    const toggleAll = () => {
        const allSelected = questions.every(q => q.isSelected)
        questions.forEach(q => onUpdate(q.id, { isSelected: !allSelected }))
    }

    const handleBulkDelete = () => {
        const selected = questions.filter(q => q.isSelected)
        selected.forEach(q => onRemove(q.id))
    }

    const selectedCount = questions.filter(q => q.isSelected).length

    // Styles
    const thStyle = { background: "var(--bg)", padding: "10px 14px", textAlign: "left" as const, fontSize: "11px", fontWeight: "700", textTransform: "uppercase" as const, letterSpacing: ".5px", color: "var(--text-500)", borderBottom: "1px solid var(--border)" }
    const tdStyle = { padding: "12px 14px", borderBottom: "1px solid var(--border)", fontSize: "13px", verticalAlign: "middle" as const, color: "var(--text-900)" }

    const Badge = ({ type, children }: { type: string, children: React.ReactNode }) => {
        let bg = "rgba(99, 102, 241, 0.15)", color = "#818cf8" // Default mc
        if (type === 'scale_5') { bg = "rgba(245, 158, 11, 0.15)"; color = "#fbbf24" }
        if (type === 'open') { bg = "rgba(16, 185, 129, 0.15)"; color = "#34d399" }
        if (type === 'easy') { bg = "rgba(16, 185, 129, 0.15)"; color = "#34d399" }
        if (type === 'medium') { bg = "rgba(245, 158, 11, 0.15)"; color = "#fbbf24" }
        if (type === 'hard') { bg = "rgba(239, 68, 68, 0.15)"; color = "#f87171" }
        if (type === 'ai') { bg = "rgba(139, 92, 246, 0.15)"; color = "#a78bfa" }
        if (type === 'user') { bg = "rgba(59, 130, 246, 0.15)"; color = "#60a5fa" }

        return <Box as="span" px={2.5} py={0.5} borderRadius="20px" fontSize="11px" fontWeight="600" bg={bg} color={color}>{children}</Box>
    }

    return (
        <Box>
            {/* Toolbar */}
            <Flex align="center" gap={3} mb={4} wrap="wrap" color="var(--text-900)">
                <Flex align="center" gap={1.5} fontSize="13px" fontWeight="500" cursor="pointer" onClick={toggleAll}>
                    <input type="checkbox" checked={selectedCount > 0 && selectedCount === questions.length} readOnly style={{ width: 16, height: 16 }} />
                    Seleccionar todas
                </Flex>
                <Flex ml="auto" gap={2}>
                    <Button size="xs" variant="ghost" color="var(--text-500)">✏️ Editar seleccionadas</Button>
                    <Button size="xs" variant="ghost" color="var(--danger)" onClick={handleBulkDelete}>🗑️ Eliminar seleccionadas</Button>
                </Flex>
            </Flex>

            {/* Table */}
            <Box border="1px solid var(--border)" borderRadius="var(--radius)" overflow="hidden" mb={4}>
                <Box as="table" w="full" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
                    <thead>
                        <tr>
                            <th style={{ ...thStyle, width: 36 }}></th>
                            <th style={thStyle}>Pregunta</th>
                            <th style={thStyle}>Tipo</th>
                            <th style={thStyle}>Dificultad</th>
                            <th style={thStyle}>Origen</th>
                            <th style={{ ...thStyle, width: 100 }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {questions.map((q) => (
                            <Box as="tr" key={q.id} _hover={{ bg: "var(--primary-light)" }}>
                                <td style={tdStyle}>
                                    <input
                                        type="checkbox"
                                        checked={q.isSelected}
                                        onChange={() => toggleSelect(q.id, q.isSelected)}
                                        style={{ width: 16, height: 16, cursor: 'pointer' }}
                                    />
                                </td>
                                <td style={{ ...tdStyle, maxWidth: 300 }}>
                                    <Text fontSize="sm" fontWeight="500" lineClamp={2} color="var(--text-900)">{q.text}</Text>
                                </td>
                                <td style={tdStyle}>
                                    <Badge type={q.type}>
                                        {q.type === 'multiple_choice' ? 'Opción Múltiple' : q.type === 'scale_5' ? 'Escala 1-5' : 'Abierta'}
                                    </Badge>
                                </td>
                                <td style={tdStyle}>
                                    <Badge type={q.difficulty}>
                                        {q.difficulty === 'easy' ? 'Fácil' : q.difficulty === 'medium' ? 'Media' : 'Difícil'}
                                    </Badge>
                                </td>
                                <td style={tdStyle}>
                                    <Badge type={q.generatedBy}>
                                        {q.generatedBy === 'ai' ? '🤖 IA' : '👤 Custom'}
                                    </Badge>
                                </td>
                                <td style={tdStyle}>
                                    <Flex gap={1}>
                                        <IconButton aria-label="Edit" size="xs" variant="ghost" color="var(--text-500)" onClick={() => handleEdit(q)}>
                                            <FaEdit />
                                        </IconButton>
                                        <IconButton aria-label="Delete" size="xs" variant="ghost" color="var(--danger)" onClick={() => onRemove(q.id)}>
                                            <FaTrash />
                                        </IconButton>
                                    </Flex>
                                </td>
                            </Box>
                        ))}
                    </tbody>
                </Box>
            </Box>

            {/* Actions */}
            <Flex gap={2.5} mt={4}>
                <Button
                    size="sm" bg="linear-gradient(135deg, var(--ai-purple), var(--primary))" color="white"
                    _hover={{ transform: 'translateY(-1px)', boxShadow: '0 6px 24px rgba(124,58,237,.35)' }}
                    onClick={onRegenerate}
                >
                    <FaRedo style={{ marginRight: 6 }} /> Volver a Generar
                </Button>
                <Button
                    size="sm" bg="transparent" border="1.5px dashed var(--border)" color="var(--text-500)"
                    _hover={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
                    onClick={handleAdd}
                >
                    <FaPlus style={{ marginRight: 6 }} /> Agregar Pregunta Custom
                </Button>
            </Flex>

            {/* Summary */}
            <Flex mt={4} p={3} bg="var(--bg)" borderRadius="var(--radius-sm)" fontSize="13px" align="center" gap={4} color="var(--text-700)">
                <Text>Total: <Text as="span" fontFamily="var(--font-mono)" fontWeight="700" color="var(--primary)">{questions.length}</Text></Text>
                <Text>Seleccionadas: <Text as="span" fontFamily="var(--font-mono)" fontWeight="700" color="var(--primary)">{selectedCount}</Text></Text>
            </Flex>

            <QuestionEditor isOpen={isOpen} onClose={onClose} question={editingQ} onSave={handleSave} />
        </Box>
    )
}
