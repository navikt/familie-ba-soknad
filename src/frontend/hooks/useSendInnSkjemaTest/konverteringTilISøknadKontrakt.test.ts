import type { ISøknadKontrakt } from '@common/typer/kontrakt/kontrakt';
import * as appContext from '@context/AppContext';
import { useSendInnSkjema } from '@hooks/useSendInnSkjema';
import { ESvar } from '@navikt/familie-form-elements';
import { renderHook } from '@testing-library/react';
import { silenceConsoleErrors, spyOnUseApp, TestProvidereForSanity } from '@utils/testing';
import { erGyldigISøknadKontrakt } from '@utils/typeguards';
import { vi } from 'vitest';

import { mockTekstInnhold } from '../../../../mocks/testdata/sanity/sanity';
import { testdata1 } from './test-data/testdata1';
import { testdata2 } from './test-data/testdata2';
import { testdata3 } from './test-data/testdata3';
import { testdata4 } from './test-data/testdata4';
import { testdata5 } from './test-data/testdata5';

describe('test konvertering fra ISøknad til ISøknadKontrakt', () => {
    beforeEach(() => {
        silenceConsoleErrors();
    });
    it('case 1', async () => {
        const { input: iSøknad } = testdata1;
        spyOnUseApp(iSøknad);
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();
        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
        expect(formatert.spørsmål.erNoenAvBarnaIBeredskapshjem.verdi).toEqual({
            nb: ESvar.JA,
            nn: ESvar.JA,
            en: ESvar.JA,
        });
        expect(formatert.barn[0].spørsmål.erIBeredskapshjem.verdi).toEqual({
            nb: ESvar.JA,
            nn: ESvar.JA,
            en: ESvar.JA,
        });
        expect(formatert.søker.spørsmål.værtINorgeITolvMåneder.verdi).toEqual({
            nb: ESvar.JA,
            nn: ESvar.JA,
            en: ESvar.JA,
        });
    });
    it('case 2', async () => {
        const { input: iSøknad } = testdata2;
        spyOnUseApp(iSøknad);
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();
        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
    });
    it('case 3', async () => {
        const { input: iSøknad } = testdata3;
        spyOnUseApp(iSøknad);
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();
        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
    });
    it('case 4', async () => {
        const { input: iSøknad } = testdata4;
        spyOnUseApp(iSøknad);
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();
        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
    });
    it('case 5', async () => {
        const { input: iSøknad } = testdata5;
        spyOnUseApp(iSøknad);
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();
        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
    });

    it('sender med teksten for ingen vedlegg til PDF-en', async () => {
        spyOnUseApp(testdata1.input);
        const ingenVedlegg = mockTekstInnhold().DOKUMENTASJON.ingenVedlegg?.api_navn;
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();

        expect(ingenVedlegg).toBeDefined();
        expect(Object.keys(formatert.teksterUtenomSpørsmål)).toContain(ingenVedlegg);
    });

    it('sender søknaden uten teksten for ingen vedlegg når den mangler i Sanity', async () => {
        spyOnUseApp(testdata1.input);
        const mocketTekster = mockTekstInnhold();
        vi.mocked(appContext.useAppContext().tekster).mockImplementation(() => ({
            ...mocketTekster,
            DOKUMENTASJON: { ...mocketTekster.DOKUMENTASJON, ingenVedlegg: undefined },
        }));
        const { result } = renderHook(() => useSendInnSkjema(), {
            wrapper: TestProvidereForSanity,
        });

        const [_, formatert]: [boolean, ISøknadKontrakt] = await result.current.sendInnSkjema();

        expect(erGyldigISøknadKontrakt(formatert)).toBeTruthy();
        expect(Object.keys(formatert.teksterUtenomSpørsmål)).not.toContain(
            mocketTekster.DOKUMENTASJON.ingenVedlegg?.api_navn
        );
    });
});
