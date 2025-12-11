'use server'

import { createClient } from '@/lib/supabase/server'
import { ProjectInsert, ProjectUpdate, SkillInsert, SkillUpdate } from '@/types/database'
import { revalidatePath } from 'next/cache'

// ============================================
// Projects Actions
// ============================================

export async function getProjects() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getProject(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createProject(project: ProjectInsert) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/admin/projects')
  revalidatePath('/')
  return data
}

export async function updateProject(id: string, project: ProjectUpdate) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('projects')
    .update(project)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/admin/projects')
  revalidatePath('/')
  return data
}

export async function deleteProject(id: string) {
  const supabase = createClient()
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)

  if (error) throw error
  revalidatePath('/admin/projects')
  revalidatePath('/')
}

// ============================================
// Skills Actions
// ============================================

export async function getSkills() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getSkill(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createSkill(skill: SkillInsert) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('skills')
    .insert(skill)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/admin/skills')
  revalidatePath('/')
  return data
}

export async function updateSkill(id: string, skill: SkillUpdate) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('skills')
    .update(skill)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  revalidatePath('/admin/skills')
  revalidatePath('/')
  return data
}

export async function deleteSkill(id: string) {
  const supabase = createClient()
  const { error } = await supabase
    .from('skills')
    .delete()
    .eq('id', id)

  if (error) throw error
  revalidatePath('/admin/skills')
  revalidatePath('/')
}

// ============================================
// Stats Actions
// ============================================

export async function getDashboardStats() {
  const supabase = createClient()
  
  const [projectsResult, skillsResult] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact' }),
    supabase.from('skills').select('id', { count: 'exact' })
  ])

  return {
    totalProjects: projectsResult.count || 0,
    totalSkills: skillsResult.count || 0
  }
}
