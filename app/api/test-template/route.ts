import { NextResponse } from 'next/server';
/* Eski test uygulaması güvenlik incelemesi için kaynakta tutuluyor; derlenmez veya çalışmaz.

type DisabledTemplate = {
  id: number;
  name: string;
  description: string | null;
  background_image: string;
  is_default: boolean;
  design_settings: string;
  created_at: string;
  updated_at: string;
};

const getCertificateTemplate = async (_organizationSlug: string): Promise<DisabledTemplate | null> => null;
const getAllTemplatesForOrganization = async (_organizationSlug: string): Promise<DisabledTemplate[]> => [];

export async function GET(request: NextRequest) {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    const { searchParams } = new URL(request.url);
    const organizationSlug = searchParams.get('org') || 'massive-bioinformatics';
    
    console.log('Test template API çağrıldı:', { organizationSlug });
    
    // Tüm şablonları getir
    const allTemplates = await getAllTemplatesForOrganization(organizationSlug);
    console.log('Tüm şablonlar:', allTemplates);
    
    // Varsayılan şablonu getir
    const defaultTemplate = await getCertificateTemplate(organizationSlug);
    console.log('Varsayılan şablon:', defaultTemplate);
    
    // Template detaylarını da ekle
    const templateDetails = allTemplates.map(template => ({
      id: template.id,
      name: template.name,
      description: template.description,
      background_image: template.background_image,
      is_default: template.is_default,
      design_settings_length: template.design_settings ? template.design_settings.length : 0,
      created_at: template.created_at,
      updated_at: template.updated_at
    }));
    
    return NextResponse.json({
      success: true,
      organization: organizationSlug,
      allTemplates: allTemplates.length,
      templateDetails,
      defaultTemplate: defaultTemplate ? {
        id: defaultTemplate.id,
        name: defaultTemplate.name,
        description: defaultTemplate.description,
        background_image: defaultTemplate.background_image,
        is_default: defaultTemplate.is_default,
        design_settings_length: defaultTemplate.design_settings ? defaultTemplate.design_settings.length : 0
      } : null,
      message: 'Template sistemi test edildi',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Template test hatası:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Bilinmeyen hata',
      message: 'Template sistemi test edilemedi',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
*/
export async function GET() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}
