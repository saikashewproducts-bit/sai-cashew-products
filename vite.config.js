
import { access, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const workbookPath = path.resolve(
  process.env.OFFERS_WORKBOOK_PATH ||
  path.join(projectRoot, 'local-data', 'offers.xlsx')
);

const headers = [
  'Received at (UTC)',
  'Name',
  'Contact number',
  'Email',
  'Address',
  'Offers consent'
];

function addOffersWorksheet(workbook) {
  const worksheet = workbook.addWorksheet('Offers');

  worksheet.addRow(headers);
  worksheet.getRow(1).font = {
    bold: true,
    color: { argb: 'FFFFFFFF' }
  };

  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF80601E' }
  };

  worksheet.views = [{ state: 'frozen', ySplit: 1 }];
  worksheet.autoFilter = { from: 'A1', to: 'F1' };

  worksheet.columns = [
    { width: 25 },
    { width: 28 },
    { width: 22 },
    { width: 34 },
    { width: 50 },
    { width: 18 }
  ];

  return worksheet;
}

async function initializeWorkbook() {
  await mkdir(path.dirname(workbookPath), { recursive: true });

  try {
    await access(workbookPath);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;

    const workbook = new ExcelJS.Workbook();
    addOffersWorksheet(workbook);

    await workbook.xlsx.writeFile(workbookPath);
  }
}

function respond(response, status, body) {
  response.statusCode = status;
  response.setHeader(
    'Content-Type',
    'application/json; charset=utf-8'
  );
  response.end(JSON.stringify(body));
}

async function readJsonBody(request) {
  const chunks = [];
  let length = 0;

  for await (const chunk of request) {
    length += chunk.length;

    if (length > 16 * 1024) {
      const error = new Error('Request body is too large.');
      error.statusCode = 413;
      throw error;
    }

    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.statusCode = 400;
    throw error;
  }
}

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new Error('Please provide the required form details.');
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const address = typeof body.address === 'string' ? body.address.trim() : '';

  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2 || name.length > 120) {
    throw new Error('Enter a name between 2 and 120 characters.');
  }

  if (
    !/^[+()\d\s-]{7,20}$/.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    throw new Error('Enter a valid contact number.');
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    throw new Error('Enter a valid email address.');
  }

  if (address.length < 5 || address.length > 500) {
    throw new Error('Enter an address between 5 and 500 characters.');
  }

  if (body.consent !== true) {
    throw new Error('Consent is required before saving your details.');
  }

  return { name, phone, email, address };
}

async function appendToWorkbook(details) {
  const workbook = new ExcelJS.Workbook();
  let worksheet;

  try {
    await workbook.xlsx.readFile(workbookPath);
    worksheet = workbook.getWorksheet('Offers');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  if (!worksheet) {
    worksheet = addOffersWorksheet(workbook);
  } else {
    if (worksheet.rowCount === 0) {
      worksheet.addRow(headers);
      worksheet.views = [{ state: 'frozen', ySplit: 1 }];
      worksheet.autoFilter = { from: 'A1', to: 'F1' };
    }

    const existingHeaders = worksheet.getRow(1).values.slice(1);

    if (
      headers.some(
        (header, index) => existingHeaders[index] !== header
      )
    ) {
      throw new Error(
        'The Offers worksheet has unexpected columns. Keep the header row unchanged.'
      );
    }
  }

  const row = worksheet.addRow([
    new Date().toISOString(),
    details.name,
    details.phone,
    details.email,
    details.address,
    'Yes'
  ]);

  row.eachCell(cell => {
    if (typeof cell.value === 'string') {
      cell.numFmt = '@';
    }
  });

  await mkdir(path.dirname(workbookPath), { recursive: true });
  await workbook.xlsx.writeFile(workbookPath);
}

function localOffersApi() {
  let writeQueue = Promise.resolve();

  return {
    name: 'local-offers-workbook',

    async configureServer(server) {
      await initializeWorkbook();

      console.info(`[offers] Workbook location: ${workbookPath}`);

      server.middlewares.use((request, response, next) => {
        let pathname;

        try {
          pathname = decodeURIComponent(
            new URL(request.url || '/', 'http://vite.local').pathname
          );
        } catch {
          next();
          return;
        }

        if (
          pathname === '/local-data' ||
          pathname.startsWith('/local-data/')
        ) {
          respond(response, 404, {
            error: 'The local spreadsheet is not served by the website.'
          });
          return;
        }

        if (pathname !== '/api/offers') {
          next();
          return;
        }

        if (request.method !== 'POST') {
          respond(response, 405, {
            error: 'Use POST to submit the offers form.'
          });
          return;
        }

        try {
          const origin = new URL(request.headers.origin || '');

          if (
            origin.host !== request.headers.host ||
            !['localhost', '127.0.0.1'].includes(origin.hostname)
          ) {
            respond(response, 403, {
              error: 'Offers can only be submitted from this local site.'
            });
            return;
          }
        } catch {
          respond(response, 403, {
            error: 'A valid local site origin is required.'
          });
          return;
        }

        if (!request.headers['content-type']?.startsWith('application/json')) {
          respond(response, 415, {
            error: 'Submit the form as JSON.'
          });
          return;
        }

        void (async () => {
          let details;

          try {
            details = validateSubmission(await readJsonBody(request));
          } catch (error) {
            const status = Number.isInteger(error.statusCode)
              ? error.statusCode
              : 400;

            respond(response, status, {
              error: error.message || 'The form details are invalid.'
            });
            return;
          }

          try {
            const write = writeQueue.then(
              () => appendToWorkbook(details)
            );

            writeQueue = write.catch(() => {});

            await write;

            respond(response, 201, {
              message: 'Your details were saved to the local offers spreadsheet.'
            });
          } catch (error) {
            console.error(
              '[offers] Could not write to the workbook:',
              error
            );

            respond(response, 500, {
              error: 'Could not save your details to the spreadsheet. Check the terminal and try again.'
            });
          }
        })();
      });
    }
  };
}

export default defineConfig({
  // IMPORTANT: GitHub Pages repository deployment path
  base: '/sai-cashew-products/',

  plugins: [
    react(),
    localOffersApi()
  ],

  server: {
    host: '127.0.0.1',
    strictPort: true,

    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/local-data/**'
      ]
    }
  }
});
