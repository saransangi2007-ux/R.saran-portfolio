// Project Data Management
const PROJECTS_KEY = 'saran_projects';

// No default projects; starts empty

// Public fetch: tries to load shared projects from data/projects.json
async function fetchPublicProjects() {
    try {
        const res = await fetch('data/projects.json', { cache: 'no-store' });
        if (res.ok) {
            const json = await res.json();
            if (Array.isArray(json)) return json;
            if (Array.isArray(json.projects)) return json.projects;
        }
    } catch (e) {
        // silent fallback
    }
    return null;
}

// Local storage helpers (used by Admin)
function getProjectsLocal() {
    const stored = localStorage.getItem(PROJECTS_KEY);
    if (!stored) return [];
    try {
        return JSON.parse(stored) || [];
    } catch {
        return [];
    }
}

function setProjectsLocal(projects) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

function addProject(project) {
    const projects = getProjectsLocal();
    projects.push(project);
    setProjectsLocal(projects);
}

function removeProject(id) {
    let projects = getProjectsLocal();
    projects = projects.filter(p => p.id !== id);
    setProjectsLocal(projects);
}

// Public render: prefers local admin projects; falls back to shared JSON
async function renderProjects() {
    const container = document.getElementById('portfolio-container');
    if (!container) return;

    let projects = getProjectsLocal();
    // If no local projects (visitor mode), try fetch
    if (!projects || !projects.length) {
        projects = await fetchPublicProjects() || [];
    }

    container.innerHTML = '';

    if (!projects.length) {
        container.innerHTML = '<p style="color: var(--text-light);">No projects yet. Check back soon!</p>';
        return;
    }

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-img" onerror="this.src='https://via.placeholder.com/300x200?text=Project'">
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <br>
                ${project.link ? `<a href="${project.link}" class="btn" target="_blank" rel="noopener">View Project</a>` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// Mobile Menu & Active Link handling
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Injection
    const nav = document.querySelector('nav');
    if (nav && !nav.querySelector('.menu-toggle')) {
        // Create Toggle Button
        const toggleBtn = document.createElement('div');
        toggleBtn.className = 'menu-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
        nav.appendChild(toggleBtn);

        // Create Overlay
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        document.body.appendChild(overlay);

        // Logic
        const navUl = nav.querySelector('ul');
        
        function toggleMenu() {
            navUl.classList.toggle('active');
            overlay.classList.toggle('active');
            toggleBtn.innerHTML = navUl.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        }

        toggleBtn.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        // Close menu when clicking a link
        navUl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navUl.classList.contains('active')) toggleMenu();
            });
        });
    }

    // 2. Active Link Highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 3. Render projects if on portfolio page
    if (document.getElementById('portfolio-container')) {
        renderProjects();
    }
});
