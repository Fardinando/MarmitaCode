import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTemplateBySlug, defaultCustomTiers } from '@/lib/data';
import { OrderWizard } from '@/components/OrderWizard';
import { mpEnabled } from '@/lib/payments/mercadopago';
import { getProfile } from '@/lib/auth';
import { TIER_WHITELIST } from '@/lib/security/schemas';
import type { Tier } from '@/lib/types';
import { C, PageShell, Section, Display, BodyLg, body } from '@/components/ui';

export const metadata = { title: 'Encomendar | MarmitaCode' };

export default async function EncomendarPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}) {
  const { slug } = await params;
  const { tier } = await searchParams;
  const profile = await getProfile();

  const isCustom = slug === 'personalizado';
  const template = isCustom ? null : await getTemplateBySlug(slug);
  if (!isCustom && !template) notFound();

  const wizardTemplate = template
    ? { slug: template.slug, name: template.name, tiers: template.tiers }
    : {
        slug: 'personalizado',
        name: 'Projeto 100% Personalizado',
        tiers: defaultCustomTiers(),
      };

  const availableTiers = wizardTemplate.tiers.map((t) => t.tier);
  const requested = tier && (TIER_WHITELIST as readonly string[]).includes(tier) ? (tier as Tier) : null;
  const initialTier: Tier =
    (requested && availableTiers.includes(requested) ? requested : null) ??
    availableTiers[0] ??
    (isCustom ? 'personalizado' : 'basico');

  return (
    <PageShell>
      <Section>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <Link
            href={isCustom ? '/cases' : `/templates/${slug}`}
            className="text-[13px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            ← Voltar
          </Link>

          <div className="text-center my-10 md:my-14">
            <Display>Encomende seu site</Display>
            <BodyLg className="mt-4" style={{ color: C.onSurfaceVariant }}>
              {template ? `Template: ${template.name}` : 'Projeto 100% personalizado'}
            </BodyLg>
            {profile && (
              <p className="text-[13px] mt-3" style={{ color: C.onSurfaceVariant, ...body }}>
                Logado como{' '}
                <b style={{ color: C.onSurface }}>{profile.email ?? profile.name ?? 'você'}</b>
              </p>
            )}
          </div>

          <OrderWizard
            template={wizardTemplate}
            isCustom={isCustom}
            initialTier={initialTier}
            paymentMode={mpEnabled() ? 'mercadopago' : 'mock'}
            isLoggedIn={!!profile}
          />
        </div>
      </Section>
    </PageShell>
  );
}
