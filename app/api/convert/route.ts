import { NextResponse } from 'next/server';
import { convertFileToStructuredResult, serializeResult } from '@/lib/converters';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 20 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ message: 'A file is required.' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ message: 'File exceeds the 20MB limit.' }, { status: 400 });
    }

    const limitRaw = formData.get('sampleLimit');
    const sampleLimit = Number(limitRaw) || 5000;
    const datasetName = (formData.get('datasetName') as string) || file.name.replace(/\.[^.]+$/, '');

    const structured = await convertFileToStructuredResult(file, sampleLimit);
    const serialized = serializeResult(structured);

    return NextResponse.json(
      {
        fileName: datasetName,
        detectedMime: structured.detectedMime,
        jsonPayload: serialized.jsonPayload,
        csvPayload: serialized.csvPayload,
        metrics: {
          parseMs: structured.parseMs,
          recordCount: serialized.recordCount,
          columnCount: serialized.columnCount
        }
      },
      {
        headers: {
          'Cache-Control': 'no-store'
        }
      }
    );
  } catch (error) {
    console.error('Conversion error', error);
    const message = error instanceof Error ? error.message : 'Unknown conversion failure';
    return NextResponse.json({ message }, { status: 500 });
  }
}
