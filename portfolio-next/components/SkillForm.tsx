'use client'

import { useState } from 'react'
import { Skill, SkillInsert, SkillCategory } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Loader2 } from 'lucide-react'

interface SkillFormProps {
  skill?: Skill | null
  onSubmit: (data: SkillInsert) => Promise<void>
  onCancel: () => void
}

export default function SkillForm({ skill, onSubmit, onCancel }: SkillFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: skill?.name || '',
    icon_name: skill?.icon_name || '',
    category: skill?.category || 'frontend' as SkillCategory,
    proficiency: skill?.proficiency || 80,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await onSubmit(formData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Skill Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Skill Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="React"
          required
        />
      </div>

      {/* Icon Name */}
      <div className="space-y-2">
        <Label htmlFor="icon_name">Icon Name *</Label>
        <Input
          id="icon_name"
          value={formData.icon_name}
          onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
          placeholder="react (for DevIcon) or code (for Lucide)"
          required
        />
        <p className="text-xs text-muted-foreground">
          Use DevIcon names (react, javascript, nodejs) or Lucide icon names
        </p>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label>Category *</Label>
        <Select
          value={formData.category}
          onValueChange={(value: SkillCategory) => setFormData({ ...formData, category: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="frontend">Frontend</SelectItem>
            <SelectItem value="backend">Backend</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="tools">Tools</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Proficiency */}
      <div className="space-y-2">
        <Label htmlFor="proficiency">Proficiency ({formData.proficiency}%)</Label>
        <input
          type="range"
          id="proficiency"
          min="0"
          max="100"
          value={formData.proficiency}
          onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) })}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Beginner</span>
          <span>Expert</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="glow" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            skill ? 'Update Skill' : 'Add Skill'
          )}
        </Button>
      </div>
    </form>
  )
}
