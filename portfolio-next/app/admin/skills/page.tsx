'use client'

import { useState, useEffect } from 'react'
import { Skill, SkillInsert } from '@/types/database'
import { getSkills, createSkill, updateSkill, deleteSkill } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import SkillForm from '@/components/SkillForm'
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Sparkles,
  Loader2,
  Code,
  Server,
  Palette,
  Wrench
} from 'lucide-react'

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const loadSkills = async () => {
    try {
      const data = await getSkills()
      setSkills(data || [])
    } catch (error) {
      console.error('Error loading skills:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSkills()
  }, [])

  const handleCreate = () => {
    setEditingSkill(null)
    setDialogOpen(true)
  }

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill)
    setDialogOpen(true)
  }

  const handleSubmit = async (data: SkillInsert) => {
    try {
      if (editingSkill) {
        await updateSkill(editingSkill.id, data)
      } else {
        await createSkill(data)
      }
      setDialogOpen(false)
      loadSkills()
    } catch (error) {
      console.error('Error saving skill:', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteSkill(id)
      setDeleteConfirm(null)
      loadSkills()
    } catch (error) {
      console.error('Error deleting skill:', error)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend': return <Code className="w-5 h-5" />
      case 'backend': return <Server className="w-5 h-5" />
      case 'design': return <Palette className="w-5 h-5" />
      case 'tools': return <Wrench className="w-5 h-5" />
      default: return <Sparkles className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend': return 'text-purple-400 bg-purple-500/10 border-purple-500/20'
      case 'backend': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
      case 'design': return 'text-pink-400 bg-pink-500/10 border-pink-500/20'
      case 'tools': return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
    }
  }

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  const categoryOrder = ['frontend', 'backend', 'design', 'tools']

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-mono">
            <span className="text-secondary">&lt;</span>Skills<span className="text-secondary">/&gt;</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your tech stack ({skills.length} skills)
          </p>
        </div>
        <Button onClick={handleCreate} variant="glow">
          <Plus className="w-4 h-4 mr-2" />
          Add Skill
        </Button>
      </div>

      {/* Skills by Category */}
      {skills.length > 0 ? (
        <div className="space-y-8">
          {categoryOrder.map((category) => {
            const categorySkills = groupedSkills[category]
            if (!categorySkills || categorySkills.length === 0) return null

            return (
              <Card key={category} className="glass-card">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg capitalize">
                    <span className={`p-2 rounded-lg border ${getCategoryColor(category)}`}>
                      {getCategoryIcon(category)}
                    </span>
                    {category}
                    <span className="text-sm text-muted-foreground font-normal">
                      ({categorySkills.length})
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${getCategoryColor(skill.category)}`}>
                            <img 
                              src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon_name}/${skill.icon_name}-original.svg`}
                              alt={skill.name}
                              className="w-6 h-6"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none'
                              }}
                            />
                          </div>
                          <div>
                            <p className="font-medium">{skill.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                  style={{ width: `${skill.proficiency}%` }}
                                />
                              </div>
                              <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleEdit(skill)}
                            className="h-8 w-8"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => setDeleteConfirm(skill.id)}
                            className="h-8 w-8 hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="glass-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Sparkles className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium mb-2">No skills added yet</h3>
            <p className="text-muted-foreground text-sm mb-6">Start building your tech stack</p>
            <Button onClick={handleCreate} variant="glow">
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-mono">
              <span className="text-secondary">&lt;</span>
              {editingSkill ? 'Edit' : 'New'} Skill
              <span className="text-secondary">/&gt;</span>
            </DialogTitle>
            <DialogDescription>
              {editingSkill ? 'Update skill details' : 'Add a new skill to your stack'}
            </DialogDescription>
          </DialogHeader>
          <SkillForm
            skill={editingSkill}
            onSubmit={handleSubmit}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive">Delete Skill</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this skill? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
