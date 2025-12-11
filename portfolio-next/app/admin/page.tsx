import { Suspense } from 'react'
import { getDashboardStats, getProjects, getSkills } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FolderKanban, Sparkles, TrendingUp, Activity } from 'lucide-react'

async function DashboardContent() {
  const [stats, projects, skills] = await Promise.all([
    getDashboardStats(),
    getProjects(),
    getSkills()
  ])

  const recentProjects = projects?.slice(0, 3) || []
  const featuredCount = projects?.filter(p => p.featured).length || 0

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Projects
            </CardTitle>
            <FolderKanban className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalProjects}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {featuredCount} featured
            </p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Skills
            </CardTitle>
            <Sparkles className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalSkills}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all categories
            </p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Frontend Skills
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {skills?.filter(s => s.category === 'frontend').length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Technologies
            </p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Backend Skills
            </CardTitle>
            <Activity className="w-5 h-5 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {skills?.filter(s => s.category === 'backend').length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Technologies
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg font-mono">
            <span className="text-primary">&gt;</span> Recent Projects
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentProjects.length > 0 ? (
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div 
                  key={project.id} 
                  className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <FolderKanban className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">{project.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.tech_stack?.slice(0, 2).map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                    {(project.tech_stack?.length || 0) > 2 && (
                      <span className="text-xs text-muted-foreground">
                        +{(project.tech_stack?.length || 0) - 2}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <FolderKanban className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No projects yet. Add your first project!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-6">
        <Card className="glass-card p-6 hover:border-primary/50 transition-all cursor-pointer group">
          <a href="/admin/projects" className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <FolderKanban className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Manage Projects</h3>
              <p className="text-sm text-muted-foreground">Add, edit, or remove projects</p>
            </div>
          </a>
        </Card>

        <Card className="glass-card p-6 hover:border-secondary/50 transition-all cursor-pointer group">
          <a href="/admin/skills" className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
              <Sparkles className="w-7 h-7 text-secondary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Manage Skills</h3>
              <p className="text-sm text-muted-foreground">Update your tech stack</p>
            </div>
          </a>
        </Card>
      </div>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="stat-card animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-4 bg-white/10 rounded w-24" />
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-white/10 rounded w-16 mb-2" />
              <div className="h-3 bg-white/10 rounded w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-mono">
          <span className="text-primary">&lt;</span>Dashboard<span className="text-primary">/&gt;</span>
        </h1>
        <p className="text-muted-foreground mt-1">Welcome to your command center</p>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  )
}
