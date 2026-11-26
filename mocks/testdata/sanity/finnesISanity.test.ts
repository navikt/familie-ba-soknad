import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import type { SanityDokument } from '../../../src/common/sanity';
import { transformerTilTekstinnhold } from '../../../src/frontend/utils/sanity';
import { mockTekstInnhold } from './sanity';

// Øyeblikksbildet av Sanity som Playwright bruker. Oppdateres med `pnpm hent-sanity-dokumenter`.
const dokumenter: SanityDokument[] = JSON.parse(
    readFileSync(resolve(import.meta.dirname, '../../../playwright/testdata/sanity-dokumenter.json'), 'utf-8')
);

// Mocken følger ITekstinnhold, og hver tekst i den har api_navn. Stien ned til en slik tekst er en nøkkel i typene.
const stierTilTekster = (verdi: unknown, sti: string[] = []): string[][] => {
    if (typeof verdi !== 'object' || verdi === null) {
        return [];
    }
    if (typeof (verdi as { api_navn?: unknown }).api_navn === 'string') {
        return [sti];
    }
    return Object.entries(verdi).flatMap(([nøkkel, underverdi]) => stierTilTekster(underverdi, [...sti, nøkkel]));
};

const hentVerdi = (objekt: unknown, sti: string[]): unknown =>
    sti.reduce<unknown>((verdi, nøkkel) => (verdi as Record<string, unknown> | undefined)?.[nøkkel], objekt);

describe('Øyeblikksbildet av Sanity', () => {
    it('har hvert dokument som ITekstinnhold forventer', () => {
        const stier = stierTilTekster(mockTekstInnhold());

        const tekster = transformerTilTekstinnhold(dokumenter);
        const mangler = stier.filter(sti => hentVerdi(tekster, sti) === undefined).map(sti => sti.join('.'));

        expect(stier.length).toBeGreaterThan(0);
        expect(mangler).toEqual([]);
    });
});
