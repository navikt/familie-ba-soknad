import { Box, Dialog } from '@navikt/ds-react';

import type { FC, ReactNode } from 'react';

const DialogContent: FC<{ children?: ReactNode }> = ({ children }) => {
    return (
        <Dialog.Body>
            <Box marginBlock={'space-16 space-0'}>{children}</Box>
        </Dialog.Body>
    );
};

export default DialogContent;
