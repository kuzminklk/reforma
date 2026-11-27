#!/usr/bin/env node
/**
 * Message catalogue parity check.
 *
 * Ensures every locale exposes exactly the same key set as the Russian source
 * catalogue and that no value is an empty string. Run with `pnpm check:i18n`.
 */
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

const locales = ['ru', 'be', 'en'];
const root = process.cwd();

function flatten(value, prefix = '', out = new Map()) {
	for (const [key, entry] of Object.entries(value)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (Array.isArray(entry)) {
			if (entry.length === 0) out.set(path, 'empty array');
			continue;
		}
		if (entry && typeof entry === 'object') {
			flatten(entry, path, out);
			continue;
		}
		if (typeof entry !== 'string') {
			out.set(path, `not a string (${typeof entry})`);
			continue;
		}
		out.set(path, entry.trim() === '' ? 'empty string' : null);
	}
	return out;
}

const catalogues = {};
for (const locale of locales) {
	const file = join(root, 'messages', `${locale}.json`);
	catalogues[locale] = JSON.parse(await readFile(file, 'utf8'));
}

const sourceKeys = [...flatten(catalogues.ru).keys()].sort();
let failed = false;

for (const locale of locales) {
	const keys = new Set(flatten(catalogues[locale]).keys());
	const missing = sourceKeys.filter((key) => !keys.has(key));
	const extra = [...keys].filter((key) => !sourceKeys.includes(key));

	if (locale === 'ru') {
		const invalid = flatten(catalogues.ru);
		for (const [key, reason] of invalid) {
			if (!reason) continue;
			console.error(`✖ ru.${key}: ${reason}`);
			failed = true;
		}
		continue;
	}

	if (missing.length > 0) {
		console.error(`✖ ${locale}: missing ${missing.length} key(s)`);
		for (const key of missing) console.error(`    - ${key}`);
		failed = true;
	}
	if (extra.length > 0) {
		console.error(`✖ ${locale}: ${extra.length} unexpected key(s)`);
		for (const key of extra) console.error(`    + ${key}`);
		failed = true;
	}
}

if (failed) {
	process.exit(1);
}

console.log(
	`✓ i18n catalogues in sync (${sourceKeys.length} leaf keys, ${locales.length} locales)`,
);
