import type { Metadata } from 'next';
import { ProposalView } from '@/components/proposal/ProposalView';

export const metadata: Metadata = {
  title: {
    absolute: 'Propuesta E-Commerce & ISP — Farmacia Demo',
  },
  description:
    'Para el equipo de la farmacia: plan en 2 etapas, maqueta en vivo, flujo GOLAN/Webpay y brief.',
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: '/propuesta',
    siteName: 'MarketingCloud Chile · Farmacia Demo',
    title: 'Propuesta E-Commerce & ISP — Farmacia Demo',
    description:
      'Para el equipo de la farmacia: plan en 2 etapas, maqueta en vivo, flujo GOLAN/Webpay y brief.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Propuesta E-Commerce & ISP — Farmacia Demo',
    description:
      'Para el equipo de la farmacia: plan en 2 etapas, maqueta en vivo, flujo GOLAN/Webpay y brief.',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PropuestaPage() {
  return <ProposalView />;
}
