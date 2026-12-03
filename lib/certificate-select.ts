export const CERTIFICATE_SELECT =
  'id,fullname,coursename,certificatenumber,issuedate,certificateurl,organization,organization_slug,instructor,duration,instructor_bio,organization_description,course_logo,course_images,language,certificate_title,provider_text,completion_text,instructor_label,date_label,certificate_number_label,qr_target_url,qr_scan_text,skills_label,total_hours_label,template_id,description,created_at,updated_at' as const;

export const CERTIFICATE_TEMPLATE_SELECT =
  'id,name,description,background_image,organization_slug,is_default,design_settings,created_at,updated_at' as const;
