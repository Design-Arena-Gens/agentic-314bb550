'use client';

import { useMemo } from 'react';
import { Badge, Button, Card, Group, Stack, Text, Tooltip } from '@mantine/core';
import { IconDownload, IconJson, IconTable } from '@tabler/icons-react';

interface ConversionResultProps {
  fileName: string;
  jsonPayload: string;
  csvPayload: string;
  detectedMime: string;
}

const truncated = (value: string, limit = 1800) =>
  value.length > limit ? `${value.slice(0, limit)}\n...` : value;

export function ConversionResult({ fileName, jsonPayload, csvPayload, detectedMime }: ConversionResultProps) {
  const jsonBlob = useMemo(() => new Blob([jsonPayload], { type: 'application/json' }), [jsonPayload]);
  const csvBlob = useMemo(() => new Blob([csvPayload], { type: 'text/csv' }), [csvPayload]);

  const jsonUrl = useMemo(() => URL.createObjectURL(jsonBlob), [jsonBlob]);
  const csvUrl = useMemo(() => URL.createObjectURL(csvBlob), [csvBlob]);

  return (
    <Card shadow="md" radius="lg" padding="xl" withBorder>
      <Stack gap="lg">
        <Group justify="space-between">
          <Stack gap={4}>
            <Text size="lg" fw={700}>
              {fileName}
            </Text>
            <Group gap="xs">
              <Badge color="blue" variant="light">
                {detectedMime}
              </Badge>
              <Badge color="green" variant="light">
                JSON & CSV ready
              </Badge>
            </Group>
          </Stack>
          <Group gap="sm" className="download-actions">
            <Tooltip label="Download JSON" withArrow>
              <Button
                component="a"
                href={jsonUrl}
                download={`${fileName || 'document'}.json`}
                leftSection={<IconJson size={18} />}
                variant="light"
                color="blue"
              >
                JSON
              </Button>
            </Tooltip>
            <Tooltip label="Download CSV" withArrow>
              <Button
                component="a"
                href={csvUrl}
                download={`${fileName || 'document'}.csv`}
                leftSection={<IconDownload size={18} />}
                variant="light"
                color="grape"
              >
                CSV
              </Button>
            </Tooltip>
          </Group>
        </Group>
        <Group align="flex-start" gap="lg" className="preview-grid">
          <Stack gap="xs">
            <Group gap="sm">
              <IconJson size={18} />
              <Text fw={600}>JSON Preview</Text>
            </Group>
            <pre className="code-block">{truncated(jsonPayload)}</pre>
          </Stack>
          <Stack gap="xs">
            <Group gap="sm">
              <IconTable size={18} />
              <Text fw={600}>CSV Preview</Text>
            </Group>
            <pre className="code-block">{truncated(csvPayload)}</pre>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
}
