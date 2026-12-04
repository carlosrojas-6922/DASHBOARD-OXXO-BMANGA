const spreadsheet = '2PACX-1vQC6txoGi383PuR3RB3QRFO3O9Jp2XeqQ2aJKSSp2igwkNEYhSQgntpm0LYW6XvUWcwKNZPg5iI0GPc';

async function readPublishedCsv(gid) {
  const url = `https://docs.google.com/spreadsheets/d/e/${spreadsheet}/pub?gid=${gid}&single=true&output=csv&_=${Date.now()}`;
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Google Sheets respondió ${response.status}.`);
  return response.text();
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Método no permitido.' });
  }

  try {
    const [dataCsv, capacityCsv] = await Promise.all([
      readPublishedCsv('1421789609'),
      readPublishedCsv('488424050'),
    ]);
    return response.status(200).json({
      dataCsv,
      capacityCsv,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    return response.status(502).json({ error: error.message || 'No se pudo consultar Google Sheets.' });
  }
}
