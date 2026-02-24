import './globals.css';

export const metadata = {
    title: 'FinPaySec - Secure Digital Payments & Financial Security Solutions',
    description: 'Leading provider of secure digital payment solutions, financial security technology, and identity authentication systems for enterprises, banks, fintech, and government.',
    keywords: 'digital payments, financial security, payment security, fraud prevention, identity authentication, fintech solutions',
    openGraph: {
        title: 'FinPaySec - Secure Digital Payments & Financial Security',
        description: 'Enterprise-grade payment security and financial technology solutions',
        type: 'website',
        locale: 'en_US',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
