import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Cadastro — MarmitaCode',
};

export default function CadastroPage() {
  redirect('/login?mode=signup');
}
