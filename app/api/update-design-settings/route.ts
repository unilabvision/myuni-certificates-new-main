import { NextResponse } from 'next/server';
/* Eski bakım uygulaması güvenlik incelemesi için kaynakta tutuluyor; derlenmez veya çalışmaz.
import type { SupabaseClient } from '@supabase/supabase-js';

const supabase = null as unknown as SupabaseClient;
import { CERTIFICATE_TEMPLATE_SELECT } from '@/lib/certificate-select';

export async function POST(request: NextRequest) {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    const { organizationSlug } = await request.json();
    
    if (!organizationSlug) {
      return NextResponse.json({
        success: false,
        error: 'organizationSlug gerekli'
      }, { status: 400 });
    }
    
    // Yeni design settings
    const newDesignSettings = {
      "fonts": {
        "body": "sans_serif",
        "name": "sans_serif",
        "title": "sans_serif"
      },
      "colors": {
        "name": "#000",
        "text": "#000",
        "primary": "#1A5276",
        "secondary": "#666666",
        "institution": "#8a0000",
        "certificate_no": "#ffffff"
      },
      "layout": {
        "date_position": {
          "x": 7.5,
          "y": 64,
          "align": "left",
          "enabled": true,
          "x_manual": 20,
          "y_manual": 80
        },
        "name_position": {
          "x": 7,
          "y": 35,
          "align": "left",
          "enabled": true,
          "x_manual": 10,
          "y_manual": 43.3
        },
        "title_position": {
          "x": 42,
          "y": 20,
          "align": "center",
          "enabled": true,
          "x_manual": 50,
          "y_manual": 20
        },
        "signature_position": {
          "x": 80,
          "y": 80,
          "align": "center",
          "enabled": true,
          "x_manual": 80,
          "y_manual": 80
        },
        "description_position": {
          "x": 50,
          "y": 55,
          "align": "center",
          "enabled": true,
          "x_manual": 50,
          "y_manual": 55
        },
        "institution_position": {
          "x": 23.5,
          "y": 76.5,
          "align": "left",
          "enabled": true,
          "x_manual": 30,
          "y_manual": 75
        },
        "certificate_no_position": {
          "x": 11,
          "y": 97.5,
          "align": "right",
          "enabled": true,
          "x_manual": 70,
          "y_manual": 75
        },
        "course_name_position": {
          "x": 50,
          "y": 30,
          "align": "center",
          "enabled": true,
          "x_manual": 50,
          "y_manual": 30
        }
      },
      "font_sizes": {
        "date": 30,
        "name": 62,
        "title": 26,
        "signature": 14,
        "institution": 21,
        "certificate_no": 12,
        "description": 18,
        "course_name": 24
      }
    };
    
    // Template'i güncelle
    const { data, error } = await supabase
      .from('certificate_templates')
      .update({
        design_settings: JSON.stringify(newDesignSettings),
        updated_at: new Date().toISOString()
      })
      .eq('organization_slug', organizationSlug)
      .eq('is_default', true)
      .select(CERTIFICATE_TEMPLATE_SELECT)
      .single();
    
    if (error) {
      console.error('Template güncelleme hatası:', error);
      return NextResponse.json({
        success: false,
        error: error.message
      }, { status: 500 });
    }
    
    return NextResponse.json({
      success: true,
      message: `${organizationSlug} template güncellendi`,
      template: {
        id: data.id,
        name: data.name,
        design_settings_length: data.design_settings ? data.design_settings.length : 0
      }
    });
    
  } catch (error) {
    console.error('Design settings güncelleme hatası:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Bilinmeyen hata'
    }, { status: 500 });
  }
}
*/
export async function POST() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}
