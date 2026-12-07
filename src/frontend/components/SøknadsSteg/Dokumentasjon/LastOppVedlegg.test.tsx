import { Dokumentasjonsbehov } from '@common/typer/kontrakt/dokumentasjon';
import { render, screen } from '@testing-library/react';
import { BeskrivelseSanityApiNavn, type IDokumentasjon } from '@typer/dokumentasjon';
import type { IBarn } from '@typer/person';
import { genererInitialBarnMedISøknad } from '@utils/barn';
import { spyOnUseApp, TestProvidere } from '@utils/testing';
import { vi } from 'vitest';

import LastOppVedlegg from './LastOppVedlegg';

const sendtInnTidligere = /^DOKUMENTASJON\.sendtInnTidligere/;
const velgFiler = 'DOKUMENTASJON.velgFiler';

describe('LastOppVedlegg', () => {
    it('viser beredskapshjemtekst når bekreftelse fra barnevernet gjelder et barn i beredskapshjem', () => {
        const barnFraPdl: IBarn = {
            id: 'barn-id',
            navn: 'Barn Barnesen',
            ident: '12345678910',
            borMedSøker: true,
            alder: null,
            adressebeskyttelse: false,
        };
        const barn = genererInitialBarnMedISøknad(barnFraPdl);
        const dokumentasjon: IDokumentasjon = {
            dokumentasjonsbehov: Dokumentasjonsbehov.BEKREFTELSE_FRA_BARNEVERN,
            beskrivelseSanityApiNavn: BeskrivelseSanityApiNavn.bekreftelseFraBarnevernetBeredskapshjemBarnetrygd,
            gjelderForBarnId: [barn.id],
            gjelderForSøker: false,
            harSendtInn: false,
            opplastedeVedlegg: [],
        };
        spyOnUseApp({ barnInkludertISøknaden: [barn] });

        render(
            <TestProvidere>
                <LastOppVedlegg dokumentasjon={dokumentasjon} oppdaterDokumentasjon={vi.fn()} />
            </TestProvidere>
        );

        expect(screen.getByText('beredskapshjem-beskrivelse')).toBeInTheDocument();
        expect(screen.getByRole('checkbox', { name: sendtInnTidligere })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: velgFiler })).toBeInTheDocument();
    });

    it('skjuler filinput og markerer tidligere innsendt for etterspurt dokumentasjon', () => {
        spyOnUseApp({});
        const dokumentasjon: IDokumentasjon = {
            dokumentasjonsbehov: Dokumentasjonsbehov.BEKREFTELSE_FRA_BARNEVERN,
            gjelderForBarnId: [],
            gjelderForSøker: false,
            harSendtInn: true,
            opplastedeVedlegg: [],
        };

        const { container } = render(
            <TestProvidere>
                <LastOppVedlegg dokumentasjon={dokumentasjon} oppdaterDokumentasjon={vi.fn()} />
            </TestProvidere>
        );

        expect(screen.getByRole('checkbox', { name: sendtInnTidligere })).toBeChecked();
        expect(container.querySelector('input[type="file"]')).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: velgFiler })).not.toBeInTheDocument();
    });
});
