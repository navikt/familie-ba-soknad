import type { FlettefeltVerdier, LocaleRecordBlock } from '@common/sanity';
import DialogContent from '@components/Felleskomponenter/DialogContent';
import { useAppContext } from '@context/AppContext';
import { BodyShort, Button, Dialog, VStack } from '@navikt/ds-react';
import type { FC, ReactNode } from 'react';

const SkjemaModal: FC<{
    erÅpen: boolean;
    lukkModal: () => void;
    submitSpinner?: boolean;
    valideringErOk: () => boolean;
    onAvbrytCallback?: () => void;
    onSubmitCallback: () => void;
    tittel: LocaleRecordBlock;
    forklaring?: ReactNode;
    submitKnappTekst: ReactNode;
    flettefelter?: FlettefeltVerdier;
    children?: ReactNode;
}> = ({
    erÅpen,
    lukkModal,
    submitSpinner = false,
    valideringErOk,
    onAvbrytCallback,
    onSubmitCallback,
    tittel,
    forklaring = undefined,
    submitKnappTekst,
    flettefelter,
    children,
}) => {
    const { plainTekst } = useAppContext();

    return (
        <Dialog
            open={erÅpen}
            onOpenChange={() => {
                lukkModal();
                onAvbrytCallback?.();
            }}
        >
            <Dialog.Popup closeOnOutsideClick={false} width="medium">
                <Dialog.Header>
                    <Dialog.Title>{plainTekst(tittel, flettefelter)}</Dialog.Title>
                </Dialog.Header>
                <DialogContent>
                    <BodyShort spacing>{forklaring}</BodyShort>
                    <form id="skjema">
                        <VStack gap="space-40">{children}</VStack>
                    </form>
                </DialogContent>
                <Dialog.Footer>
                    <Button
                        form="skjema"
                        variant={valideringErOk() ? 'primary' : 'secondary'}
                        loading={submitSpinner}
                        onClick={event => {
                            event.preventDefault();
                            onSubmitCallback();
                        }}
                    >
                        {submitKnappTekst}
                    </Button>
                </Dialog.Footer>
            </Dialog.Popup>
        </Dialog>
    );
};

export default SkjemaModal;
