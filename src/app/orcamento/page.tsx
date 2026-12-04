import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Orçamento — MarmitaCode',
};

export default function OrcamentoPage() {
  redirect('/planos');
}
