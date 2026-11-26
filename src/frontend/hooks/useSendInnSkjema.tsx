import miljø from '@common/miljø';
import { erModellMismatchResponsRessurs } from '@common/modellversjon';
import type { ISøknadKontrakt } from '@common/typer/kontrakt/kontrakt';
import { useAppContext } from '@context/AppContext';
import { useSpråkContext } from '@context/SpråkContext';
import { captureException } from '@nais/apm';
import { byggFeiletRessurs, RessursStatus } from '@navikt/familie-typer';
import { dataISøknadKontraktFormat } from '@utils/mappingTilKontrakt/søknad';
import { sendInn } from '@utils/sendInnSkjema';
import type { AxiosError } from 'axios';
import { trackSøknadSendt } from '../umami';

export const useSendInnSkjema = (): {
    sendInnSkjema: () => Promise<[boolean, ISøknadKontrakt]>;
} => {
    const {
        axiosRequest,
        søknad,
        settInnsendingStatus,
        settSisteModellVersjon,
        tekster,
        tilRestLocaleRecord,
        plainTekst,
    } = useAppContext();
    const { soknadApiProxyUrl } = miljø();
    const { valgtLocale } = useSpråkContext();

    const sendInnSkjema = async (): Promise<[boolean, ISøknadKontrakt]> => {
        settInnsendingStatus({ status: RessursStatus.HENTER });
        const kontraktVersjon = 10;

        try {
            const formatert: ISøknadKontrakt = dataISøknadKontraktFormat(
                valgtLocale,
                søknad,
                tekster(),
                tilRestLocaleRecord,
                kontraktVersjon,
                plainTekst
            );

            const res = await sendInn<ISøknadKontrakt>(
                formatert,
                axiosRequest,
                `${soknadApiProxyUrl}/soknad/v${kontraktVersjon}`,
                (error: AxiosError) => {
                    const responseData = error.response?.data;
                    if (responseData && erModellMismatchResponsRessurs(responseData)) {
                        settSisteModellVersjon(responseData.data.modellVersjon);
                    } else {
                        //Denne skal feile mykt, med en custom feilmelding til brukeren. Kaster dermed ingen feil her.
                        captureException(new Error('Klarte ikke sende inn søknaden', { cause: error.message }));
                        if (error) {
                            captureException(error);
                        }
                    }
                }
            );

            settInnsendingStatus(res);

            if (res.status === RessursStatus.SUKSESS) {
                trackSøknadSendt(søknad.søknadstype, søknad.erEøs ? 'EØS' : 'NASJONAL');
            }

            return [res.status === RessursStatus.SUKSESS, formatert];
        } catch (error) {
            // Uten feilstatus laster «Send søknad» for alltid når mappingen kaster. Bare HENTER erstattes, så en feil
            // etter at innsendingen gikk bra (f.eks. i sporingen) ikke viser «feilet» på en søknad som er sendt.
            settInnsendingStatus(forrige =>
                forrige.status === RessursStatus.HENTER ? byggFeiletRessurs('Søknaden feilet på innsending') : forrige
            );
            throw new Error('Søknaden feilet på innsending', { cause: error });
        }
    };

    return {
        sendInnSkjema: sendInnSkjema,
    };
};
