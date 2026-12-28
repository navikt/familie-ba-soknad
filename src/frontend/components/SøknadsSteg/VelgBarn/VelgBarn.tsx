import { ESanitySteg } from '@common/sanity';
import TekstBlock from '@components/Felleskomponenter/Sanity/TekstBlock';
import useModal from '@components/Felleskomponenter/SkjemaModal/useModal';
import Steg from '@components/Felleskomponenter/Steg/Steg';
import { VelgBarnFeilmeldingId } from '@components/SøknadsSteg/VelgBarn/spørsmål';
import { useAppContext } from '@context/AppContext';
import { ErrorMessage, FormSummary } from '@navikt/ds-react';
import type { FC } from 'react';
import Barnekort from './Barnekort/Barnekort';
import LeggTilBarnModal from './LeggTilBarn/LeggTilBarnModal';
import { NyttBarnKort } from './LeggTilBarn/NyttBarnKort';
import { useVelgBarn } from './useVelgBarn';

const VelgBarn: FC = () => {
    const { søknad, tekster } = useAppContext();
    const { lukkModal, åpneModal, erÅpen } = useModal();
    const {
        skjema,
        validerFelterOgVisFeilmelding,
        valideringErOk,
        oppdaterSøknad,
        håndterVelgBarnToggle,
        barnSomSkalVæreMed,
        fjernBarn,
    } = useVelgBarn();

    const barnFraRespons = søknad.søker.barn;
    const barnManueltLagtTil = søknad.barnRegistrertManuelt;
    const barn = barnFraRespons.concat(barnManueltLagtTil);

    const stegTekster = tekster()[ESanitySteg.VELG_BARN];
    const { velgBarnTittel, velgBarnGuide, velgBarnListeTittel } = stegTekster;

    return (
        <>
            <Steg
                tittel={<TekstBlock block={velgBarnTittel} />}
                guide={velgBarnGuide}
                skjema={{
                    validerFelterOgVisFeilmelding,
                    valideringErOk,
                    skjema,
                    settSøknadsdataCallback: () => {
                        oppdaterSøknad();
                    },
                }}
            >
                {barn.length > 0 && (
                    <FormSummary>
                        <FormSummary.Header>
                            <FormSummary.Heading level="3">
                                <TekstBlock block={velgBarnListeTittel} />
                            </FormSummary.Heading>
                        </FormSummary.Header>
                        <FormSummary.Answers>
                            {barn.map(barnet => (
                                <Barnekort
                                    key={barnet.id}
                                    barn={barnet}
                                    velgBarnCallback={håndterVelgBarnToggle}
                                    barnSomSkalVæreMed={barnSomSkalVæreMed}
                                    fjernBarnCallback={fjernBarn}
                                    visFeilmelding={
                                        skjema.visFeilmeldinger &&
                                        skjema.felter.barnMedISøknad.valideringsstatus === 'FEIL'
                                    }
                                />
                            ))}
                            {skjema.visFeilmeldinger && skjema.felter.barnMedISøknad.valideringsstatus === 'FEIL' && (
                                <ErrorMessage id={VelgBarnFeilmeldingId} showIcon>
                                    {skjema.felter.barnMedISøknad.feilmelding}
                                </ErrorMessage>
                            )}
                        </FormSummary.Answers>
                    </FormSummary>
                )}
                <NyttBarnKort onLeggTilBarn={åpneModal} />
            </Steg>
            {erÅpen && <LeggTilBarnModal erÅpen={erÅpen} lukkModal={lukkModal} />}
        </>
    );
};

export default VelgBarn;
