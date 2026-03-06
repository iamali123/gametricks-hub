/**
 * Airtable API client – low-level wrapper for Airtable REST API.
 * Uses env: VITE_AIRTABLE_API_KEY, VITE_AIRTABLE_BASE_ID
 */

const AIRTABLE_API_BASE = 'https://api.airtable.com/v0';

function getConfig(): { apiKey: string; baseId: string } | null {
  const apiKey = import.meta.env.VITE_AIRTABLE_API_KEY;
  const baseId = import.meta.env.VITE_AIRTABLE_BASE_ID;
  if (!apiKey || !baseId || typeof apiKey !== 'string' || typeof baseId !== 'string') {
    return null;
  }
  return { apiKey, baseId };
}

export function isAirtableConfigured(): boolean {
  return getConfig() !== null;
}

export interface AirtableListParams {
  maxRecords?: number;
  pageSize?: number;
  filterByFormula?: string;
  sort?: { field: string; direction?: 'asc' | 'desc' }[];
}

export interface AirtableListResponse<T> {
  records: Array<{
    id: string;
    createdTime: string;
    fields: T;
  }>;
  offset?: string;
}

/**
 * GET records from an Airtable table with optional params.
 */
export async function airtableFetch<T>(
  tableName: string,
  params: AirtableListParams = {}
): Promise<AirtableListResponse<T>> {
  const config = getConfig();
  if (!config) {
    throw new Error('Airtable is not configured. Set VITE_AIRTABLE_API_KEY and VITE_AIRTABLE_BASE_ID.');
  }

  const searchParams = new URLSearchParams();
  if (params.maxRecords != null) searchParams.set('maxRecords', String(params.maxRecords));
  if (params.pageSize != null) searchParams.set('pageSize', String(params.pageSize));
  if (params.filterByFormula) searchParams.set('filterByFormula', params.filterByFormula);
  if (params.sort?.length) {
    params.sort.forEach((s, i) => {
      searchParams.append(`sort[${i}][field]`, s.field);
      searchParams.append(`sort[${i}][direction]`, s.direction ?? 'asc');
    });
  }

  const url = `${AIRTABLE_API_BASE}/${config.baseId}/${encodeURIComponent(tableName)}?${searchParams.toString()}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Airtable API error ${res.status}: ${text || res.statusText}`);
  }

  return res.json();
}

/**
 * Fetch all pages of records (handles offset pagination).
 */
export async function airtableFetchAll<T>(
  tableName: string,
  params: Omit<AirtableListParams, 'maxRecords'> & { maxRecords?: number } = {}
): Promise<AirtableListResponse<T>['records']> {
  const all: AirtableListResponse<T>['records'] = [];
  let offset: string | undefined;
  const pageSize = params.pageSize ?? 100;

  do {
    const response = await airtableFetch<T>(tableName, {
      ...params,
      pageSize,
      ...(offset ? {} : { maxRecords: params.maxRecords }),
    });
    all.push(...response.records);
    offset = response.offset;
  } while (offset);

  return all;
}
