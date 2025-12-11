export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          title: string
          description: string
          image_url: string | null
          github_url: string | null
          live_url: string | null
          tech_stack: string[]
          layout_type: 'standard' | 'minimal' | 'immersive'
          featured: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          image_url?: string | null
          github_url?: string | null
          live_url?: string | null
          tech_stack?: string[]
          layout_type?: 'standard' | 'minimal' | 'immersive'
          featured?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          image_url?: string | null
          github_url?: string | null
          live_url?: string | null
          tech_stack?: string[]
          layout_type?: 'standard' | 'minimal' | 'immersive'
          featured?: boolean
          sort_order?: number
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          name: string
          icon_name: string
          category: 'frontend' | 'backend' | 'design' | 'tools'
          proficiency: number
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          icon_name: string
          category: 'frontend' | 'backend' | 'design' | 'tools'
          proficiency?: number
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          icon_name?: string
          category?: 'frontend' | 'backend' | 'design' | 'tools'
          proficiency?: number
          sort_order?: number
          updated_at?: string
        }
      }
      site_settings: {
        Row: {
          id: string
          key: string
          value: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string | null
          updated_at?: string
        }
      }
    }
  }
}

// Convenience types
export type Project = Database['public']['Tables']['projects']['Row']
export type ProjectInsert = Database['public']['Tables']['projects']['Insert']
export type ProjectUpdate = Database['public']['Tables']['projects']['Update']

export type Skill = Database['public']['Tables']['skills']['Row']
export type SkillInsert = Database['public']['Tables']['skills']['Insert']
export type SkillUpdate = Database['public']['Tables']['skills']['Update']

export type LayoutType = 'standard' | 'minimal' | 'immersive'
export type SkillCategory = 'frontend' | 'backend' | 'design' | 'tools'
