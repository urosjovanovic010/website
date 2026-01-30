import { CartProvider } from '@/components/CartContext';
import MetaPixel from '@/components/MetaPixel';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Velo Shop - Premium Bicycle Parts',
    description: 'Pro cycling equipment and parts.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <MetaPixel />
                <CartProvider>
                    {children}
                </CartProvider>
            </body>
        </html>
    )
}
