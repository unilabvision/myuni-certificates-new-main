import { NextResponse } from 'next/server';
import {
  CERTIFICATE_SELECT,
  CERTIFICATE_TEMPLATE_SELECT,
} from '@/lib/certificate-select';
import { getIdentityAdmin } from '@/lib/identity-admin';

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

  let identityAdmin;
  try {
    identityAdmin = getIdentityAdmin();
  } catch {
    return NextResponse.json({ error: 'Certificate service is unavailable' }, { status: 503 });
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

  let templateQuery = identityAdmin
    .from('certificate_templates')
    .select(CERTIFICATE_TEMPLATE_SELECT)
    .eq('organization_slug', organization);

  if (certificate.template_id) {
    templateQuery = templateQuery.eq('id', certificate.template_id);
  } else {
    templateQuery = templateQuery.eq('is_default', true);
  }

  const { data: templates, error: templateError } = await templateQuery.limit(1);
  if (templateError) {
    return NextResponse.json({ error: 'Certificate template query failed' }, { status: 500 });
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
      template: templates?.[0] || null,
      organization: organizationData || null,
      otherCertificates: [],
    },
    { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } }
  );
}
