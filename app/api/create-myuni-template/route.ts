import { NextResponse } from 'next/server';
/* Eski bakım uygulaması güvenlik incelemesi için kaynakta tutuluyor; derlenmez veya çalışmaz.
import type { SupabaseClient } from '@supabase/supabase-js';

const supabase = null as unknown as SupabaseClient;
import { CERTIFICATE_TEMPLATE_SELECT } from '@/lib/certificate-select';

export async function POST() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    // MyUNI için design settings (Massive Bioinformatics ile aynı)
    const designSettings = {
      "fonts": {
        "body": "sans_serif",
        "name": "sans_serif",
        "title": "sans_serif"
      },
      "colors": {
        "name": "#0A2463",
        "text": "#4B5563",
        "primary": "#1A5276",
        "secondary": "#666666",
        "institution": "#8a0000",
        "certificate_no": "#ffffff"
      },
      "layout": {
        "date_position": {
          "x": 23,
          "y": 82,
          "align": "left",
          "enabled": true,
          "x_manual": 20,
          "y_manual": 80
        },
        "name_position": {
          "x": 44,
          "y": 50,
          "align": "left",
          "enabled": true,
          "x_manual": 44,
          "y_manual": 43.3
        },
        "title_position": {
          "x": 42,
          "y": 20,
          "align": "center",
          "enabled": false,
          "x_manual": 50,
          "y_manual": 20
        },
        "signature_position": {
          "x": 80,
          "y": 80,
          "align": "center",
          "enabled": false,
          "x_manual": 80,
          "y_manual": 80
        },
        "description_position": {
          "x": 50,
          "y": 55,
          "align": "center",
          "enabled": false,
          "x_manual": 50,
          "y_manual": 55
        },
        "institution_position": {
          "x": 23.5,
          "y": 76.5,
          "align": "left",
          "enabled": false,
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
        }
      },
      "font_sizes": {
        "date": 32,
        "name": 82,
        "title": 26,
        "signature": 14,
        "institution": 21,
        "certificate_no": 12
      }
    };
    
    // Önce mevcut template var mı kontrol et
    const { data: existingTemplate } = await supabase
      .from('certificate_templates')
      .select(CERTIFICATE_TEMPLATE_SELECT)
      .eq('organization_slug', 'myuni')
      .eq('is_default', true)
      .single();
    
    if (existingTemplate) {
      // Mevcut template'i güncelle
      const { data, error } = await supabase
        .from('certificate_templates')
        .update({
          name: 'MyUNI Standart Şablon',
          description: 'MyUNI için standart sertifika şablonu',
          background_image: '/certificate.png', // Varsayılan arka plan
          design_settings: JSON.stringify(designSettings),
          updated_at: new Date().toISOString()
        })
        .eq('id', existingTemplate.id)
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
        message: 'Mevcut MyUNI template güncellendi',
        template: {
          id: data.id,
          name: data.name,
          design_settings_length: data.design_settings ? data.design_settings.length : 0
        }
      });
      
    } else {
      // Yeni template oluştur
      const { data, error } = await supabase
        .from('certificate_templates')
        .insert([{
          name: 'MyUNI Standart Şablon',
          description: 'MyUNI için standart sertifika şablonu',
          background_image: '/certificate.png', // Varsayılan arka plan
          organization_slug: 'myuni',
          is_default: true,
          design_settings: JSON.stringify(designSettings)
        }])
        .select(CERTIFICATE_TEMPLATE_SELECT)
        .single();
      
      if (error) {
        console.error('Template oluşturma hatası:', error);
        return NextResponse.json({
          success: false,
          error: error.message
        }, { status: 500 });
      }
      
      return NextResponse.json({
        success: true,
        message: 'Yeni MyUNI template oluşturuldu',
        template: {
          id: data.id,
          name: data.name,
          design_settings_length: data.design_settings ? data.design_settings.length : 0
        }
      });
    }
    
  } catch (error) {
    console.error('MyUNI template oluşturma hatası:', error);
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
