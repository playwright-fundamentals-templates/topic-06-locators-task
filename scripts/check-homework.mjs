import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const studentFiles = [
  'tests/tasks.spec.ts',
  'tests/greencity.spec.ts',
];

const allowedLocator = /\bgetBy(Role|Label|Text|AltText|Title|TestId)\s*\(/;

const rules = [
  {
    re: /test\.fixme\s*\(/,
    message: 'замініть test.fixme на test',
  },
  {
    re: /['"`]TODO['"`]/,
    message: "замініть 'TODO' на свій локатор",
  },
  {
    re: /\.first\s*\(/,
    message: 'first() не використовуйте: уточніть локатор',
  },
  {
    re: /\.nth\s*\(/,
    message: 'nth() завʼязує тест на порядок елементів',
  },
  {
    re: /\.last\s*\(/,
    message: 'last() завʼязує тест на порядок елементів',
  },
  {
    re: /nth-child|nth-of-type/,
    message: 'селектор за номером не читається вголос',
  },
  {
    re: /xpath\s*=/i,
    message: 'оберіть роль, підпис, текст, alt, title або data-testid',
  },
];

export function collectHomeworkErrors(root = process.cwd()) {
  const errors = [];

  for (const relative of studentFiles) {
    const filePath = path.join(root, relative);
    const source = fs.readFileSync(filePath, 'utf8');
    const lines = source.split(/\r?\n/);

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('//')) {
        return;
      }

      for (const rule of rules) {
        if (rule.re.test(line)) {
          errors.push(`${relative}:${index + 1} ${rule.message}`);
        }
      }
    });

    if (!allowedLocator.test(source)) {
      errors.push(
        `${relative}: потрібен локатор через роль, підпис, текст, alt, title або data-testid`,
      );
    }
  }

  return errors;
}

export function checkHomework(root = process.cwd()) {
  const errors = collectHomeworkErrors(root);
  if (errors.length === 0) {
    return;
  }

  const message = ['Автоперевірка локаторів не пройшла:', ...errors.map((error) => `- ${error}`)].join(
    '\n',
  );
  throw new Error(message);
}

const isDirectRun = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  try {
    checkHomework();
    console.log('Автоперевірка локаторів пройшла.');
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
