import './style.css'

const projects = [
  {
    name: 'CapstoneSem3',
    description: 'A comprehensive capstone project focusing on web development concepts. Features a modern frontend with a solid architecture.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Vite'],
    github: 'https://github.com/Ansh1816/CapstoneSem3',
    demo: 'https://capstone-sem3-beige.vercel.app'
  },
  {
    name: 'CourseFinder',
    description: 'An interactive web application designed to help users seamlessly search and discover courses. Built with performance in mind.',
    tech: ['JavaScript', 'API Integration', 'UI/UX'],
    github: 'https://github.com/Ansh1816/CourseFinder',
    demo: 'https://course-finder-chi.vercel.app'
  },
  {
    name: 'Clinical-No-Show-Prediction',
    description: 'Agentic Care Coordination system leveraging machine learning to predict and manage clinical appointment no-shows.',
    tech: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/Ansh1816/Clinical-Appointment-No-Show-Prediction-Agentic-Care-Coordination',
    demo: null
  },
  {
    name: 'password-gen',
    description: 'A sleek, secure password generator tool allowing customized complexity, special characters, and varying lengths.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ansh1816/password-gen',
    demo: 'https://password-gen-tau-jade.vercel.app'
  },
  {
    name: 'Steampunk-',
    description: 'A creative, visually striking project showcasing advanced styling techniques and a thematic steampunk design language.',
    tech: ['HTML', 'CSS Design'],
    github: 'https://github.com/Ansh1816/Steampunk-',
    demo: 'https://capstone-kappa-two.vercel.app'
  }
];

const container = document.getElementById('project-container');

// Define global function to handle 3D flips
window.toggleCard = function(id) {
  const card = document.getElementById(id);
  if(card) {
    card.classList.toggle('is-flipped');
  }
};

function renderProjects() {
  if (!container) return;
  
  container.innerHTML = projects.map((p, index) => `
    <div class="project-card-container">
      <div class="project-card-inner" id="card-${index}">
        
        <!-- Front of Card -->
        <div class="project-card-front glass-panel">
          <h3 class="project-title">${p.name}</h3>
          <div class="project-tech">
            ${p.tech.map(t => `<span>${t}</span>`).join('')}
          </div>
          <button class="flip-btn" onclick="toggleCard('card-${index}')">
            Details <i class="ph ph-arrow-right"></i>
          </button>
        </div>

        <!-- Back of Card -->
        <div class="project-card-back glass-panel">
          <p class="project-desc">${p.description}</p>
          <div class="project-links">
            ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"><i class="ph ph-github-logo"></i></a>` : ''}
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer"><i class="ph ph-arrow-up-right"></i></a>` : ''}
          </div>
          <button class="flip-btn flip-back" onclick="toggleCard('card-${index}')">
            <i class="ph ph-arrow-left"></i> Back
          </button>
        </div>

      </div>
    </div>
  `).join('');
}

renderProjects();
