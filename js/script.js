document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    lucide.createIcons();

    // Elements
    const nav = document.querySelector('nav');
    const contactForm = document.getElementById('contactForm');
    const downloadBtn = document.getElementById('downloadBtn');

    // Modal Elements
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModal');

    // Load and Render Projects
    loadProjects();
    
    // Initialize Typing Animation
    initTypingAnimation();

    // Modal Close Handler
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside content
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Navbar Blur Effect on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }
    });

    // Form Handling - Send email using Web3Forms (free service)
    // To set up: 1. Go to https://web3forms.com/ 2. Enter your email 3. Get access key 4. Replace YOUR_ACCESS_KEY below
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const originalHTML = btn.innerHTML;
            
            btn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Sending...';
            btn.disabled = true;

            // Get form data
            const formData = new FormData(this);
            formData.append('access_key', '0f5bd141-360a-4d9e-a315-114c266a8c3c'); // Replace with your Web3Forms access key

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Message Sent!';
                    btn.classList.remove('from-purple-600', 'to-cyan-600');
                    btn.classList.add('bg-green-600');
                    this.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.disabled = false;
                        btn.classList.remove('bg-green-600');
                        btn.classList.add('from-purple-600', 'to-cyan-600');
                        lucide.createIcons();
                    }, 3000);
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                btn.innerHTML = '<i data-lucide="x" class="w-4 h-4"></i> Failed to send';
                btn.classList.remove('from-purple-600', 'to-cyan-600');
                btn.classList.add('bg-red-600');
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    btn.classList.remove('bg-red-600');
                    btn.classList.add('from-purple-600', 'to-cyan-600');
                    lucide.createIcons();
                }, 3000);
            }

            lucide.createIcons();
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
        const response = await fetch('data/projects.json');
        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// Render Projects Dynamically
function renderProjects(projects) {
    const projectsContainer = document.getElementById('projects-grid');
    if (!projectsContainer) return;

    // Consistent color mapping for tech stacks - same tech = same color across all projects
    const techColorMap = {
        // Frontend
        'HTML': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
        'CSS': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        'JavaScript': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        'TypeScript': 'bg-blue-600/10 text-blue-500 border-blue-600/20',
        'React': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        'Vue': 'bg-green-500/10 text-green-400 border-green-500/20',
        'Angular': 'bg-red-500/10 text-red-400 border-red-500/20',
        'Next.js': 'bg-white/10 text-white border-white/20',
        'Tailwind': 'bg-teal-500/10 text-teal-400 border-teal-500/20',
        // Backend
        'Node.js': 'bg-green-600/10 text-green-500 border-green-600/20',
        'Express': 'bg-gray-500/10 text-gray-400 border-gray-500/20',
        'MongoDB': 'bg-green-500/10 text-green-400 border-green-500/20',
        'PostgreSQL': 'bg-blue-400/10 text-blue-300 border-blue-400/20',
        'MySQL': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        'Firebase': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
        'Supabase': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        // Mobile
        'Kotlin': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        'Jetpack Compose': 'bg-green-500/10 text-green-400 border-green-500/20',
        'KMP': 'bg-purple-600/10 text-purple-500 border-purple-600/20',
        'Flutter': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        'React Native': 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
        // AI/ML
        'OpenAI': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        'Python': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        'TensorFlow': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
        // Tools
        'Git': 'bg-red-500/10 text-red-400 border-red-500/20',
        'Docker': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        'Figma': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
        'Vercel': 'bg-white/10 text-white border-white/20',
        // Others
        'D3.js': 'bg-orange-400/10 text-orange-300 border-orange-400/20',
        'GraphQL': 'bg-pink-500/10 text-pink-400 border-pink-500/20'
    };

    // Default color for unknown techs
    const defaultColor = 'bg-gray-500/10 text-gray-400 border-gray-500/20';

    projectsContainer.innerHTML = projects.map((project, index) => {
        // Generate cover image or placeholder gradient
        const gradients = [
            'from-gray-800 to-gray-900',
            'from-indigo-900 to-blue-900',
            'from-purple-900 to-pink-900',
            'from-green-900 to-teal-900',
            'from-orange-900 to-red-900'
        ];
        const gradient = gradients[index % gradients.length];
        
        // Build cover image section
        const coverSection = project.coverImage 
            ? `<img src="${project.coverImage}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">`
            : `<div class="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl group-hover:scale-105 transition-transform duration-500">P${index + 1}</div>`;
        
        // Build tech stack tags - use consistent color mapping
        const techTags = project.techStacks.map((tech) => {
            const colorClass = techColorMap[tech] || defaultColor;
            return `<span class="text-xs px-2 py-1 rounded ${colorClass} border">${tech}</span>`;
        }).join('');

        // Build action links (only show if link exists)
        let actionLinks = '';
        if (project.githubLink || project.liveDemoLink) {
            actionLinks = '<div class="flex gap-2">';
            if (project.githubLink) {
                actionLinks += `<a href="${project.githubLink}" target="_blank" class="p-2 bg-white/10 rounded-full text-gray-400 hover:bg-purple-500 hover:text-white transition-colors"><i data-lucide="github" class="w-4 h-4"></i></a>`;
            }
            if (project.liveDemoLink) {
                actionLinks += `<a href="${project.liveDemoLink}" target="_blank" class="p-2 bg-white/10 rounded-full text-gray-400 hover:bg-cyan-500 hover:text-white transition-colors"><i data-lucide="external-link" class="w-4 h-4"></i></a>`;
            }
            actionLinks += '</div>';
        }

        return `
            <div class="group rounded-xl overflow-hidden bg-white/5 border border-white/10 transition-all cursor-pointer" onclick="openProjectModal('${project.layoutFile}')">
                <!-- Cover Image -->
                <div class="h-48 bg-gradient-to-br ${gradient} relative overflow-hidden">
                    ${coverSection}
                </div>
                <!-- Project Info -->
                <div class="p-6">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold">${project.title}</h3>
                        ${actionLinks}
                    </div>
                    <p class="text-gray-400 text-sm mb-4 line-clamp-2">${project.description}</p>
                    <div class="flex flex-wrap gap-2">
                        ${techTags}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Re-initialize Lucide icons for newly added elements
    lucide.createIcons();
}

// Open Project Modal
async function openProjectModal(layoutFile) {
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    
    if (!modal || !modalContent) return;

    try {
        // Load the project layout HTML
        const response = await fetch(layoutFile);
        if (!response.ok) {
            throw new Error('Layout file not found');
        }
        const html = await response.text();
        
        // Insert the HTML into modal
        modalContent.innerHTML = html;
        
        // Show modal
        modal.classList.remove('hidden');
        
        // Trigger animation
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        // Re-initialize Lucide icons
        lucide.createIcons();
    } catch (error) {
        console.error('Error loading project layout:', error);
        modalContent.innerHTML = `
            <div class="text-center py-12">
                <i data-lucide="alert-circle" class="w-16 h-16 mx-auto mb-4 text-red-500"></i>
                <h3 class="text-xl font-bold mb-2">Layout not found</h3>
                <p class="text-gray-400">The project layout file is not available yet.</p>
            </div>
        `;
        
        // Show modal anyway to display error
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        document.body.style.overflow = 'hidden';
        lucide.createIcons();
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    
    // Remove active class for animation
    modal.classList.remove('active');
    
    // Hide modal after animation
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

// Typing Animation
function initTypingAnimation() {
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;
    
    const roles = ['Full Stack Developer', 'UX/UI Designer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before next word
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}