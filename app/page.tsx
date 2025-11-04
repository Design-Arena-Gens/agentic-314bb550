'use client';

import { useCallback, useState } from 'react';
import {
  Alert,
  Anchor,
  AppShell,
  Badge,
  Button,
  Center,
  Container,
  Grid,
  Group,
  List,
  NumberInput,
  Paper,
  rem,
  Stack,
  Table,
  Text,
  ThemeIcon,
  Title
} from '@mantine/core';
import { IconAlertTriangle, IconBrandGithub, IconCheck, IconCloud, IconFileText } from '@tabler/icons-react';
import { Dropzone } from './components/Dropzone';
import { ConversionResult } from './components/ConversionResult';

interface ConversionResponse {
  jsonPayload: string;
  csvPayload: string;
  detectedMime: string;
  fileName: string;
  metrics: {
    parseMs: number;
    recordCount: number;
    columnCount: number;
  };
}

export default function Page() {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ConversionResponse | null>(null);
  const [samplingLimit, setSamplingLimit] = useState(5000);

  const handleUpload = useCallback(
    async (file: File, customName?: string) => {
      setIsUploading(true);
      setError(null);
      setResult(null);

      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('sampleLimit', String(samplingLimit));
        if (customName) formData.append('datasetName', customName);

        const response = await fetch('/api/convert', {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error(await response.text());
        }

        const payload: ConversionResponse = await response.json();
        setResult(payload);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Conversion failed';
        setError(message);
      } finally {
        setIsUploading(false);
      }
    },
    [samplingLimit]
  );

  return (
    <AppShell
      header={{ height: 80 }}
      padding="xl"
      styles={{
        main: {
          background:
            'radial-gradient(circle at 15% 20%, rgba(126, 198, 255, 0.16) 0%, transparent 45%), radial-gradient(circle at 85% 10%, rgba(76, 201, 240, 0.16) 0%, transparent 43%), radial-gradient(circle at 80% 80%, rgba(105, 219, 124, 0.12) 0%, transparent 45%)'
        }
      }}
    >
      <AppShell.Header withBorder={false}>
        <Container size="lg" h="100%">
          <Group justify="space-between" align="center" h="100%">
            <Group gap="md">
              <ThemeIcon variant="filled" color="blue" size={44} radius="md">
                <IconCloud size={26} />
              </ThemeIcon>
              <Stack gap={0}>
                <Title order={2} size={30} fw={800}>
                  DocMorph
                </Title>
                <Text c="dimmed" size="sm">
                  Universal document to JSON & CSV SaaS
                </Text>
              </Stack>
            </Group>
            <Button
              component="a"
              href="https://github.com/"
              target="_blank"
              variant="light"
              leftSection={<IconBrandGithub size={18} />}
            >
              View source
            </Button>
          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <Container size="lg">
          <Grid gutter="xl">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="xl">
                <Stack gap="sm">
                  <Badge size="lg" color="blue" variant="light" radius="lg" maw={160}>
                    No-code conversions
                  </Badge>
                  <Title order={1} size={40} fw={800}>
                    Convert any document into machine-ready datasets
                  </Title>
                  <Text size="lg" c="dimmed">
                    Upload your PDFs, Word docs, CSVs, spreadsheets or raw text. Our structured pipelines
                    detect tables, key-value pairs and bullet insights to deliver export-ready JSON and CSV formats in seconds.
                  </Text>
                </Stack>

                <Paper radius="lg" p="xl" shadow="md" withBorder>
                  <Stack gap="lg">
                    <Dropzone disabled={isUploading} onFileSelected={handleUpload} />
                    <Stack>
                      <Group justify="space-between" align="center">
                        <Text fw={600}>Sampling limit</Text>
                        <Text size="sm" c="dimmed">
                          Restrict rows processed for massive datasets to keep conversions fast.
                        </Text>
                      </Group>
                      <NumberInput
                        value={samplingLimit}
                        onChange={(value) => {
                          if (typeof value === 'number') {
                            setSamplingLimit(value);
                          }
                        }}
                        min={100}
                        max={20000}
                        step={100}
                        thousandSeparator=","
                      />
                    </Stack>
                    {error && (
                      <Alert icon={<IconAlertTriangle size={20} />} color="red" title="Conversion failed">
                        {error}
                      </Alert>
                    )}
                    {isUploading && (
                      <Alert color="blue" title="Processing" variant="light">
                        Crunching your document. This usually takes a few seconds.
                      </Alert>
                    )}
                  </Stack>
                </Paper>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="lg">
                <Paper radius="lg" p="xl" shadow="md" withBorder>
                  <Stack gap="md">
                    <Group>
                      <ThemeIcon variant="light" color="green">
                        <IconCheck size={18} />
                      </ThemeIcon>
                      <Text fw={600}>Why DocMorph?</Text>
                    </Group>
                    <List spacing="sm" size="sm">
                      <List.Item icon={<IconFileText size={16} />}>AI assisted signals for narrative documents</List.Item>
                      <List.Item icon={<IconFileText size={16} />}>Table extraction for CSV/TSV/Spreadsheet files</List.Item>
                      <List.Item icon={<IconFileText size={16} />}>Validation metrics and row sampling controls</List.Item>
                    </List>
                    <Table striped withTableBorder highlightOnHover>
                      <Table.Thead>
                        <Table.Tr>
                          <Table.Th>Format</Table.Th>
                          <Table.Th>Strategy</Table.Th>
                        </Table.Tr>
                      </Table.Thead>
                      <Table.Tbody>
                        <Table.Tr>
                          <Table.Td>JSON</Table.Td>
                          <Table.Td>Validate & normalize to arrays for downstream tooling</Table.Td>
                        </Table.Tr>
                        <Table.Tr>
                          <Table.Td>CSV / TSV</Table.Td>
                          <Table.Td>Autodetect header rows & emit consistent column schema</Table.Td>
                        </Table.Tr>
                        <Table.Tr>
                          <Table.Td>DOCX / PDF / TXT</Table.Td>
                          <Table.Td>Semantic chunking & key-value extraction</Table.Td>
                        </Table.Tr>
                      </Table.Tbody>
                    </Table>
                  </Stack>
                </Paper>
                {!result && (
                  <Paper radius="lg" p="xl" shadow="sm">
                    <Stack gap="xs">
                      <Text fw={600}>No conversion yet</Text>
                      <Text size="sm" c="dimmed">
                        Upload a document to see the structured JSON and CSV previews here.
                      </Text>
                    </Stack>
                  </Paper>
                )}
                {result && (
                  <Stack gap="md">
                    <ConversionResult
                      fileName={result.fileName}
                      jsonPayload={result.jsonPayload}
                      csvPayload={result.csvPayload}
                      detectedMime={result.detectedMime}
                    />
                    <Paper radius="md" p="lg" withBorder>
                      <Group justify="space-between">
                        <Stack gap={2}>
                          <Text fw={600}>Conversion metrics</Text>
                          <Text size="sm" c="dimmed">
                            Quality signals generated during the transformation pipeline
                          </Text>
                        </Stack>
                        <Group gap="lg">
                          <Stack gap={2} align="center">
                            <Text size="xs" c="dimmed">
                              Rows
                            </Text>
                            <Text fw={700} size="lg">
                              {result.metrics.recordCount}
                            </Text>
                          </Stack>
                          <Stack gap={2} align="center">
                            <Text size="xs" c="dimmed">
                              Columns
                            </Text>
                            <Text fw={700} size="lg">
                              {result.metrics.columnCount}
                            </Text>
                          </Stack>
                          <Stack gap={2} align="center">
                            <Text size="xs" c="dimmed">
                              Parse time
                            </Text>
                            <Text fw={700} size="lg">
                              {result.metrics.parseMs.toFixed(1)} ms
                            </Text>
                          </Stack>
                        </Group>
                      </Group>
                    </Paper>
                  </Stack>
                )}
              </Stack>
            </Grid.Col>
          </Grid>
          <Center mt={rem(120)}>
            <Text size="sm" c="dimmed">
              Need custom enterprise connectors or private deployments?{' '}
              <Anchor href="mailto:sales@docmorph.ai">Reach out to sales@docmorph.ai</Anchor>
            </Text>
          </Center>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
