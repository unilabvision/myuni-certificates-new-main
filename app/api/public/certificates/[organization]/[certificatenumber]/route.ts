import { NextResponse } from 'next/server';
import { CERTIFICATE_SELECT } from '@/lib/certificate-select';
import { identityAdmin } from '@/lib/identity-admin';

export const dynamic = 'force-dynamic';

const SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]{0,119}$/i;
const CERTIFICATE_PATTERN = /^[a-z0-9][a-z0-9_-]{4,199}$/i;

export async function GET(
  _request: Request,
  context: { params: Promise<{ organization: string; certificatenumber: string }> }
) {
  const params = await context.params;
  const organization = decodeURIComponent(params.organization || '').trim();
  const certificateNumber = decodeURIComponent(params.certificatenumber || '').trim();

  if (!SLUG_PATTERN.test(organization) || !CERTIFICATE_PATTERN.test(certificateNumber)) {
    return NextResponse.json({ error: 'Invalid certificate request' }, { status: 400 });
  }

  const { data: certificate, error: certificateError } = await identityAdmin
    .from('certificates')
    .select(CERTIFICATE_SELECT)
    .eq('certificatenumber', certificateNumber)
    .eq('organization_slug', organization)
    .maybeSingle();

  if (certificateError) {
    const status = certificateError.code === 'PGRST116' ? 409 : 500;
    return NextResponse.json({ error: 'Certificate query failed' }, { status });
  }
  if (!certificate) {
    return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
  }

  const { data: organizationData, error: organizationError } = await identityAdmin
    .from('organizations')
    .select('name,primary_color,secondary_color,logo,website')
    .eq('slug', organization)
    .maybeSingle();

  if (organizationError) {
    return NextResponse.json({ error: 'Organization query failed' }, { status: 500 });
  }

  return NextResponse.json(
    {
      certificate,
      organization: organizationData || null,
      otherCertificates: [],
    },
    { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } }
  );
}
