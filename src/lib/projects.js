import { supabase } from './supabaseClient';
import slugify from 'slugify';

// Project Operations
export async function createProject(userId, title) {
  const slug = slugify(title, { lower: true });
  
  const { data: project, error } = await supabase
    .from('projects')
    .insert([{ title, user_id: userId, slug }])
    .select()
    .single();

  if (error) throw error;
  return project;
}

export async function getProjects(userId) {
  const { data: projects, error } = await supabase
    .from('projects')
    .select('*, pages(*)')
    .eq('user_id', userId)
    .eq('is_template', false)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return projects;
}

export async function getTemplateProjects() {
  console.log('Fetching templates...');
  const { data: templates, error } = await supabase
    .from('projects')
    .select('*, pages(*)')
    .eq('is_template', true)
    .order('created_at', { ascending: false });

  console.log('Templates found:', templates);
  
  if (error) throw error;
  return templates;
}

// Page Operations
export async function createPage(projectId, { title, componentType = 'default', code = '' }) {
  const slug = slugify(title || 'untitled', { lower: true, strict: true });
  
  const { data: page, error } = await supabase
    .from('pages')
    .insert([{ 
      title, 
      code, 
      project_id: projectId,
      component_type: componentType,
      slug 
    }])
    .select()
    .single();

  if (error) throw error;
  return page;
}
export async function getPage(pageId) {
  const { data: page, error } = await supabase
    .from('pages')
    .select('*, projects(*)')
    .eq('id', pageId)
    .single();

  if (error) throw error;
  return page;
}

export async function updatePage(pageId, updates) {
  // If title is being updated, generate new slug
  if (updates.title) {
    updates.slug = slugify(updates.title, { lower: true });
  }
  
  const { data: page, error } = await supabase
    .from('pages')
    .update(updates)
    .eq('id', pageId)
    .select()
    .single();

  if (error) throw error;
  return page;
}

export async function getProjectPages(projectId) {
  const { data: pages, error } = await supabase
    .from('pages')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return pages;
}

export async function getProjectBySlug(slug) {
  const { data: project, error } = await supabase
    .from('projects')
    .select('*, pages(*)')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return project;
}

export async function getPageBySlug(projectId, slug) {
  const { data: page, error } = await supabase
    .from('pages')
    .select('*, projects(*)')
    .eq('project_id', projectId)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return page;
}

// Add these new functions

export async function deleteProject(projectId) {
  // First delete all pages associated with the project
  const { error: pagesError } = await supabase
    .from('pages')
    .delete()
    .eq('project_id', projectId);

  if (pagesError) throw pagesError;

  // Then delete the project itself
  const { data, error } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId);

  if (error) throw error;
  return data;
}



export async function cloneProject(projectId, userId) {
  try {
    // 1. Get original project with pages
    const { data: project } = await supabase
      .from('projects')
      .select('*, pages(*)')
      .eq('id', projectId)
      .single();

    // 2. Create new project
    const newProject = await createProject(userId, `${project.title} copy`);

    // 3. Clone pages using Promise.all
    if (project.pages && project.pages.length > 0) {
      const pagePromises = project.pages.map(page => 
        createPage(newProject.id, page.title, page.code)
      );
      
      await Promise.all(pagePromises);
    }

    // 4. Return the complete project with pages
    const { data: finalProject } = await supabase
      .from('projects')
      .select('*, pages(*)')
      .eq('id', newProject.id)
      .single();

    return finalProject;
  } catch (error) {
    console.error('Error cloning project:', error);
    throw error;
  }
}

export async function deletePage(pageId) {
  const { data, error } = await supabase
    .from('pages')
    .delete()
    .eq('id', pageId);

  if (error) throw error;
  return data;
}

export async function clonePage(pageId, projectId) {
  // Get the original page
  const { data: page } = await supabase
    .from('pages')
    .select('*')
    .eq('id', pageId)
    .single();

  // Create new page with modified title
  const newPage = await createPage(projectId, `${page.title} copy`, page.code);
  return newPage;
}

export async function getProject(projectId) {
  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (error) throw error;
  return project;
}

export async function makeProjectTemplate(projectId) {
  // Make the project a template
  const { data: templateProject } = await supabase
    .from('projects')
    .update({ is_template: true })
    .eq('id', projectId)
    .select()
    .single();

  // Mark all associated pages as template pages
  const { data: templatePages } = await supabase
    .from('pages')
    .update({ is_template: true })
    .eq('project_id', projectId)
    .select();

  return { templateProject, templatePages };
}
export async function updateProject(projectId, updates) {
  // If title is being updated, generate new slug
  if (updates.title) {
    updates.slug = slugify(updates.title, { lower: true });
  }
  
  const { data: project, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', projectId)
    .select()
    .single();

  if (error) throw error;
  return project;
}

export const getProjectDefinitions = async (projectId) => {
  const { data, error } = await supabase
    .from('project_definitions')
    .select('definitions')
    .eq('project_id', projectId)
    .maybeSingle(); // This handles the case when no row exists

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data?.definitions || '';
};

export const updateProjectDefinitions = async (projectId, definitions) => {
  const { data, error } = await supabase
    .from('project_definitions')
    .upsert({
      project_id: projectId,
      definitions
    }, {
      onConflict: 'project_id'
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};
