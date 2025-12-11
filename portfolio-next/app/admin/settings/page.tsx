'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Settings as SettingsIcon } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-mono">
          <span className="text-primary">&lt;</span>Settings<span className="text-primary">/&gt;</span>
        </h1>
        <p className="text-muted-foreground mt-1">Configure your portfolio settings</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <SettingsIcon className="w-5 h-5 text-primary" />
            Site Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <SettingsIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Settings panel coming soon...</p>
            <p className="text-sm mt-2">Configure site metadata, social links, and more</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
