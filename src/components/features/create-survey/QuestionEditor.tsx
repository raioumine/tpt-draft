'use client'
import {
    Dialog, Button, Input, VStack, Text, Box, Textarea, Flex
} from "@chakra-ui/react"
import { Question } from "@/types/survey"
import { useForm } from "react-hook-form"
import { useEffect } from "react"
// Using simple select for now to avoid NativeSelect complexity

interface QuestionEditorProps {
    isOpen: boolean
    onClose: () => void
    question?: Question // If provided, edit mode. If null, create mode.
    onSave: (q: Question) => void
}

export const QuestionEditor = ({ isOpen, onClose, question, onSave }: QuestionEditorProps) => {
    const { register, handleSubmit, reset } = useForm<Question>()

    useEffect(() => {
        if (question) {
            reset(question)
        } else {
            reset({
                id: Math.random().toString(36).substr(2, 9),
                text: "",
                type: "multiple_choice",
                difficulty: "medium",
                isSelected: true,
                generatedBy: 'user'
            })
        }
    }, [question, reset, isOpen])

    const onSubmit = (data: Question) => {
        onSave(data)
        onClose()
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} size="xl">
            <Dialog.Backdrop />
            <Dialog.Positioner>
                <Dialog.Content>
                    <Dialog.Header>
                        <Dialog.Title>{question ? "Edit Question" : "Add New Question"}</Dialog.Title>
                        <Dialog.CloseTrigger />
                    </Dialog.Header>
                    <Dialog.Body>
                        <VStack as="form" id="question-form" gap={4} align="stretch" onSubmit={handleSubmit(onSubmit)}>
                            <Box>
                                <Text mb={1} fontWeight="medium">Question Text</Text>
                                <Textarea {...register("text", { required: true })} placeholder="Enter question text here..." />
                            </Box>

                            <Flex gap={4}>
                                <Box flex={1}>
                                    <Text mb={1} fontWeight="medium">Type</Text>
                                    <Box borderWidth="1px" borderRadius="md" px={3} py={2}>
                                        <select {...register("type")} style={{ width: "100%", outline: "none" }}>
                                            <option value="multiple_choice">Multiple Choice</option>
                                            <option value="scale_5">Scale 1-5</option>
                                            <option value="scale_10">Scale 1-10</option>
                                            <option value="open">Open Text</option>
                                        </select>
                                    </Box>
                                </Box>
                                <Box flex={1}>
                                    <Text mb={1} fontWeight="medium">Difficulty</Text>
                                    <Box borderWidth="1px" borderRadius="md" px={3} py={2}>
                                        <select {...register("difficulty")} style={{ width: "100%", outline: "none" }}>
                                            <option value="easy">Easy</option>
                                            <option value="medium">Medium</option>
                                            <option value="hard">Hard</option>
                                        </select>
                                    </Box>
                                </Box>
                            </Flex>
                        </VStack>
                    </Dialog.Body>

                    <Dialog.Footer>
                        <Dialog.ActionTrigger asChild>
                            <Button variant="ghost" mr={3}>Cancel</Button>
                        </Dialog.ActionTrigger>
                        <Button colorPalette="blue" type="submit" form="question-form">Save</Button>
                    </Dialog.Footer>
                </Dialog.Content>
            </Dialog.Positioner>
        </Dialog.Root>
    )
}
