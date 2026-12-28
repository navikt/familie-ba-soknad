import { Typografi } from '@common/sanity';
import DialogContent from '@components/Felleskomponenter/DialogContent';
import TekstBlock from '@components/Felleskomponenter/Sanity/TekstBlock';
import { useAppContext } from '@context/AppContext';
import { XMarkOctagonFillIcon } from '@navikt/aksel-icons';
import { Button, Dialog } from '@navikt/ds-react';
import type { FC } from 'react';

const ModellVersjonModal: FC<{ erÅpen: boolean }> = ({ erÅpen }) => {
    const { tekster, plainTekst } = useAppContext();

    const mistetInformasjonenDinTekster = tekster().FELLES.modaler.mistetInformasjonenDin;

    const refresh = () => window.location.reload();

    return (
        <Dialog open={erÅpen} onOpenChange={refresh}>
            <Dialog.Popup closeOnOutsideClick={false}>
                <Dialog.Header>
                    <Dialog.Title>
                        <XMarkOctagonFillIcon
                            color="var(--a-surface-danger)"
                            style={{ verticalAlign: '-0.25rem', marginRight: 'var(--ax-space-4)' }}
                        />
                        {plainTekst(mistetInformasjonenDinTekster.tittel)}
                    </Dialog.Title>
                </Dialog.Header>
                <DialogContent>
                    <TekstBlock block={mistetInformasjonenDinTekster.info} typografi={Typografi.BodyLong} />
                </DialogContent>
                <Dialog.Footer>
                    <Button onClick={refresh}>
                        <TekstBlock block={mistetInformasjonenDinTekster.knapp} typografi={Typografi.BodyShort} />
                    </Button>
                </Dialog.Footer>
            </Dialog.Popup>
        </Dialog>
    );
};

export default ModellVersjonModal;
