'use client';

import { useCallback, useRef, useState } from 'react';
import { Box, Button, Group, Stack, Text, TextInput } from '@mantine/core';
import { IconUpload, IconX } from '@tabler/icons-react';

interface DropzoneProps {
  onFileSelected: (file: File, desiredName?: string) => void;
  disabled?: boolean;
}

export function Dropzone({ onFileSelected, disabled }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [customName, setCustomName] = useState('');

  const openFileDialog = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || !files.length) return;
      const file = files[0];
      onFileSelected(file, customName || undefined);
      setCustomName('');
    },
    [customName, onFileSelected]
  );

  return (
    <Stack gap="md">
      <Box
        onDragEnter={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setDragActive(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setDragActive(false);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setDragActive(false);
          handleFiles(event.dataTransfer.files);
        }}
        className={`dropzone ${dragActive ? 'drag-over' : ''}`}
      >
        <Stack align="center" gap="xs">
          <IconUpload size={48} stroke={1.5} />
          <Text size="lg" fw={600}>
            Drop your document here
          </Text>
          <Text size="sm" c="dimmed">
            Supports PDF, DOCX, TXT, Markdown, CSV, JSON and TSV. Max 20MB.
          </Text>
          <Button onClick={openFileDialog} disabled={disabled} leftSection={<IconUpload size={18} />}>
            Browse files
          </Button>
        </Stack>
        <input
          type="file"
          ref={inputRef}
          hidden
          disabled={disabled}
          accept=".pdf,.docx,.txt,.md,.markdown,.csv,.json,.tsv,.xlsx,.xls,.xml"
          onChange={(event) => handleFiles(event.target.files)}
        />
      </Box>
      <Group align="flex-end" gap="md" justify="space-between">
        <TextInput
          label="Optional: rename your dataset"
          placeholder="e.g. q2-sales-report"
          value={customName}
          onChange={(event) => setCustomName(event.currentTarget.value)}
          flex={1}
        />
        <Button
          variant="subtle"
          color="red"
          disabled={disabled}
          leftSection={<IconX size={16} />}
          onClick={() => {
            setCustomName('');
            if (inputRef.current) inputRef.current.value = '';
          }}
        >
          Reset
        </Button>
      </Group>
    </Stack>
  );
}
