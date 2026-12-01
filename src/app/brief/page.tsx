import type { Metadata } from 'next';
import { BriefView } from '@/components/brief/BriefView';

export const metadata: Metadata = {
  title: {
    absolute: 'Brief de Inicio de Proyecto — Farmacia Demo',
  },
  description:
    'Formulario ejecutivo de puesta en marcha para el equipo de la farmacia (Etapa 1 + preparación ISP/GOLAN).',
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: '/brief',
    siteName: 'MarketingCloud Chile · Farmacia Demo',
    title: 'Brief de Inicio (Kickoff) — Farmacia Demo',
    description:
      'Formulario práctico de levantamiento para el equipo de la farmacia: correos, dominio, despacho, catálogo e ISP.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brief de Inicio (Kickoff) — Farmacia Demo',
    description:
      'Formulario práctico de levantamiento para el equipo de la farmacia: correos, dominio, despacho, catálogo e ISP.',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function BriefPage() {
  return <BriefView />;
}
