import type { Metadata, Viewport } from 'next';
import { Exo_2, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const exo = Exo_2({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-exo', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: 'RevolutionHub — Field Station des accès digitaux',
  description:
    'Accéder. Connecter. Révolutionner. Trouve et active tes plateformes préférées à des tarifs révolutionnaires — conditions claires, livraison rapide, support humain.',
  applicationName: 'RevolutionHub',
};

export const viewport: Viewport = {
  themeColor: '#04070E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${exo.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        {/* Pose le voile de transition dès le premier rendu si on arrive d'une navigation animée */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('rh-nav'))document.documentElement.classList.add('rh-arriving')}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
