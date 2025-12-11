document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    lucide.createIcons();

    // Elements
    const nav = document.querySelector('nav');
    const contactForm = document.getElementById('contactForm');
    const downloadBtn = document.getElementById('downloadBtn');

    // Load and Render Projects
    loadProjects();

    // Navbar Blur Effect on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }
    });

    // Form Handling
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.classList.add('bg-green-600');
                this.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.classList.remove('bg-green-600');
                }, 3000);
            }, 1500);
        });
    }

    // CV Download Handler
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            alert("This would trigger a PDF download in a real environment.");
        });
    }
});

// Load Projects from JSON
async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// Render Projects Dynamically
function renderProjects(projects) {
    const projectsContainer = document.querySelector('[id="projects"] .grid');
    if (!projectsContainer) return;

    projectsContainer.innerHTML = projects.map(project => `
        <div class="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer" data-project-id="${project.id}">
            <div class="h-48 bg-gradient-to-br ${project.image} relative overflow-hidden">
                <div class="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl group-hover:scale-105 transition-transform duration-500">
                    ${project.id}
                </div>
                <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a href="${project.github}" target="_blank" onclick="event.stopPropagation();" class="p-2 bg-white rounded-full text-black hover:bg-purple-500 hover:text-white transition-colors"><i data-lucide="github" class="w-5 h-5"></i></a>
                    <a href="${project.live}" target="_blank" onclick="event.stopPropagation();" class="p-2 bg-white rounded-full text-black hover:bg-cyan-500 hover:text-white transition-colors"><i data-lucide="external-link" class="w-5 h-5"></i></a>
                </div>
            </div>
            <div class="p-6">
                <h3 class="text-xl font-bold mb-2">${project.title}</h3>
                <p class="text-gray-400 text-sm mb-4 line-clamp-2">${project.description}</p>
                <div class="flex flex-wrap gap-2">
                    ${project.tags.map(tag => {
                        const colors = {
                            'React': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
                            'Vue': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                            'D3.js': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                            'Firebase': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
                            'Next.js': 'bg-green-500/10 text-green-400 border-green-500/20',
                            'OpenAI': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                        };
                        const colorClass = colors[tag] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
                        return `<span class="text-xs px-2 py-1 rounded ${colorClass} border">${tag}</span>`;
                    }).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Re-initialize Lucide icons for newly added elements
    lucide.createIcons();

    // Add click handlers for project details
    document.querySelectorAll('[data-project-id]').forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.dataset.projectId;
            const project = projects.find(p => p.id == projectId);
            showProjectModal(project);
        });
    });
}

// Show Project Modal
function showProjectModal(project) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-black/80 border border-white/10 rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto backdrop-blur-md">
            <div class="p-8">
                <button onclick="this.closest('.fixed').remove()" class="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <i data-lucide="x" class="w-6 h-6"></i>
                </button>
                <h2 class="text-3xl font-bold mb-4">${project.title}</h2>
                <p class="text-gray-300 mb-6">${project.description}</p>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${project.tags.map(tag => `<span class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">${tag}</span>`).join('')}
                </div>
                <div class="flex gap-4">
                    <a href="${project.github}" target="_blank" class="px-6 py-2 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
                        <i data-lucide="github" class="w-4 h-4"></i> GitHub
                    </a>
                    <a href="${project.live}" target="_blank" class="px-6 py-2 border border-white/20 text-white rounded-lg font-bold hover:border-purple-500 transition-colors inline-flex items-center gap-2">
                        <i data-lucide="external-link" class="w-4 h-4"></i> Live Demo
                    </a>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    lucide.createIcons();
}