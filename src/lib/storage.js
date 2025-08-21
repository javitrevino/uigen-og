import { supabase } from './supabaseClient';

export async function uploadImage(file, userId) {
  console.log('Storage: Starting upload for user:', userId);
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}-${Date.now()}.${fileExt}`;
  
  const { data, error } = await supabase.storage
    .from('images')
    .upload(`uploads/${fileName}`, file);

  console.log('Storage: Upload response:', { data, error });
  
  if (error) throw error;
  
  const { data: { publicUrl } } = supabase.storage
    .from('images')
    .getPublicUrl(`uploads/${fileName}`);

  console.log('Storage: Public URL generated:', publicUrl);
  return publicUrl;
}
export async function getUserImages(userId) {
  console.log('Fetching updated image list');
  const { data, error } = await supabase.storage
    .from('images')
    .list('uploads', {
      search: userId,
      sortBy: { column: 'created_at', order: 'desc' },
      limit: 100  // Add a limit to ensure we get all images
    });

  if (error) throw error;

  console.log('Fresh image data:', data);
  
  return data.map(file => ({
    name: file.name,
    url: supabase.storage.from('images').getPublicUrl(`uploads/${file.name}`).data.publicUrl,
    size: file.metadata?.size,
    createdAt: file.created_at
  }));
}
export async function deleteImage(fileName) {
  console.log('Starting deletion process for:', fileName);
  
  const { data, error } = await supabase.storage
    .from('images')
    .remove([`uploads/${fileName}`]);  // Use the full path
  
  console.log('Deletion response:', { data, error });
  if (error) throw error;
  return data;
}
