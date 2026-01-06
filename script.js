// ========== SMOOTH SCROLL PARA ÂNCORAS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  document.addEventListener('DOMContentLoaded', () => {
  // Suaviza a navegação para links âncora
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Calcula posição considerando o header (80px de altura)
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        // Scroll suave
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Move foco para acessibilidade (leitores de tela)
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus();
      }
    });
  });

  // Auto-close menu mobile após clicar (caso tenha menu hambúrguer depois)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Fecha menu mobile aqui se implementar responsivo
    });
  });
});

// Atualiza link ativo conforme scroll
window.addEventListener('scroll', () => {
  let currentSection = '';
  
  // Define altura do header para cálculo
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100; // offset para header
    if (pageYOffset >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  // Remove todas as classes active
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Adiciona active no link correspondente
  if (currentSection) {
    document.querySelector(`.nav-link[href="#${currentSection}"]`)?.classList.add('active');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile hamburguer
  const menuToggle = document.querySelector('.menu-toggle');
  const body = document.body;

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      body.classList.toggle('menu-open');
    });

    // Fecha menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        body.classList.remove('menu-open');
      });
    });

    // Fecha menu ao clicar fora dele
    document.addEventListener('click', (e) => {
      if (body.classList.contains('menu-open') && 
          !e.target.closest('.main-nav') && 
          !e.target.closest('.menu-toggle')) {
        body.classList.remove('menu-open');
      }
    });
  }

  // Suaviza a navegação para links âncora
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (this.getAttribute('href') === '#') return;
      
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerOffset = document.querySelector('.site-header').offsetHeight + 20;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Fecha menu mobile após clicar em link
        if (window.innerWidth < 768) {
          body.classList.remove('menu-open');
        }
      }
    });
  });

  // Atualiza link ativo conforme scroll
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    
    document.querySelectorAll('section').forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
        });
        
        document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active');
      }
    });
  });
});