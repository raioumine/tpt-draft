'use client'
import { Box, Text, Flex } from "@chakra-ui/react"
import { useDropzone } from 'react-dropzone'
import { FaCloudUploadAlt } from "react-icons/fa"

export const DocumentUploader = ({ onUpload }: { onUpload: (f: File) => void }) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) onUpload(acceptedFiles[0])
        },
        accept: {
            'application/pdf': ['.pdf'],
            'application/msword': ['.doc'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'text/plain': ['.txt']
        },
        maxFiles: 1
    })

    return (
        <Box
            {...getRootProps()}
            border="2px dashed" borderColor={isDragActive ? "var(--primary)" : "var(--border)"}
            borderRadius="var(--radius)"
            bg={isDragActive ? "var(--primary-light)" : "var(--bg)"}
            p={10} textAlign="center" cursor="pointer" transition="all 0.2s"
            _hover={{ borderColor: 'var(--primary)', bg: 'var(--primary-light)' }}
        >
            <input {...getInputProps()} />
            <Flex justify="center" mb={2}>
                <Box fontSize="4xl" color={isDragActive ? "var(--primary)" : "var(--text-400)"}>
                    <FaCloudUploadAlt />
                </Box>
            </Flex>
            <Text fontSize="sm" fontWeight="700" color="var(--text-900)" mb={1}>
                {isDragActive ? "Drop the file here" : "Arrastra tu PDF o Word aquí, o haz clic para subir"}
            </Text>
            <Text fontSize="xs" color="var(--text-500)">
                Sube el contenido del curso para generar preguntas automáticamente
            </Text>
        </Box>
    )
}
