import { Typografi } from '@common/sanity';
import DialogContent from '@components/Felleskomponenter/DialogContent';
import TekstBlock from '@components/Felleskomponenter/Sanity/TekstBlock';
import { useAppContext } from '@context/AppContext';
import { useAppNavigationContext } from '@context/AppNavigationContext';
import { Box, Button, Dialog } from '@navikt/ds-react';
import type { IBlokkerTilbakeknappTekstinnhold } from '@typer/sanity/modaler/blokkerTilbakeknapp';

export function BlokkerTilbakeKnappModal() {
    const { visBlokkerTilbakeKnappModal, settVisBlokkerTilbakeKnappModal } = useAppNavigationContext();
    const { tekster, plainTekst } = useAppContext();

    const teksterForModal: IBlokkerTilbakeknappTekstinnhold = tekster().FELLES.modaler.blokkerTilbakeknapp;
    const { tittel, tekst, tilDittNav, avbryt } = teksterForModal;

    const håndterAvbryt = () => {
        settVisBlokkerTilbakeKnappModal(false);
    };

    return (
        <Dialog open={visBlokkerTilbakeKnappModal} onOpenChange={() => settVisBlokkerTilbakeKnappModal(false)}>
            <Dialog.Popup closeOnOutsideClick={false}>
                <Dialog.Header>
                    <Dialog.Title>{plainTekst(tittel)}</Dialog.Title>
                </Dialog.Header>
                <DialogContent>
                    <TekstBlock block={tekst} typografi={Typografi.BodyLong} />
                </DialogContent>
                <Dialog.Footer>
                    <Box marginBlock="space-12 space-0" as="span">
                        <TekstBlock block={tilDittNav} typografi={Typografi.BodyShort} />
                    </Box>
                    <Button onClick={håndterAvbryt}>{plainTekst(avbryt)}</Button>
                </Dialog.Footer>
            </Dialog.Popup>
        </Dialog>
    );
}
