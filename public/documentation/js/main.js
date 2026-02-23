  // Initialize Bootstrap tooltips
    document.addEventListener('DOMContentLoaded', function () {
      // Initialize all tooltips
      const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
      const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl, {
          animation: true,
          delay: { show: 300, hide: 100 },
          html: true
        });
      });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('.card[id]');
    const navLinks = document.querySelectorAll('.list-unstyled a');

    function setActiveLink() {
      let current = '';

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
          link.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', setActiveLink);
    window.addEventListener('load', setActiveLink);

    // Enhanced smooth scrolling for documentation links
    document.querySelectorAll('.menu-items a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerOffset = 120;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });

    // Responsive table handling
    function handleResponsiveTables() {
      const tables = document.querySelectorAll('.table-responsive');

      tables.forEach(table => {
        const wrapper = table.parentElement;
        if (window.innerWidth < 768) {
          wrapper.classList.add('px-0');
        } else {
          wrapper.classList.remove('px-0');
        }
      });
    }

    window.addEventListener('resize', handleResponsiveTables);
    window.addEventListener('load', handleResponsiveTables);

    // Enhanced copy code functionality
    document.querySelectorAll('.doc-code').forEach(block => {
      const button = document.createElement('button');
      button.className = 'copy-btn';
      button.innerHTML = '<i class="bi bi-clipboard"></i>';
      button.setAttribute('title', 'Copy to clipboard');

      block.appendChild(button);

      button.addEventListener('click', async () => {
        const code = block.querySelector('code').textContent;
        try {
          await navigator.clipboard.writeText(code);

          // Update button state
          button.classList.add('copied');
          button.innerHTML = '<i class="bi bi-check"></i>';
          button.setAttribute('title', 'Copied!');

          // Reset button after 2 seconds
          setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = '<i class="bi bi-clipboard"></i>';
            button.setAttribute('title', 'Copy to clipboard');
          }, 2000);
        } catch (err) {
          button.innerHTML = '<i class="bi bi-x"></i>';
          button.setAttribute('title', 'Failed to copy');

          setTimeout(() => {
            button.innerHTML = '<i class="bi bi-clipboard"></i>';
            button.setAttribute('title', 'Copy to clipboard');
          }, 2000);
        }
      });
    });

    // Enhanced menu handling
    const sidebarMenu = document.getElementById('sidebarMenu');
    const backdrop = document.querySelector('.offcanvas-backdrop');

    // Only initialize if sidebarMenu exists
    if (sidebarMenu) {
      // Close menu and remove backdrop when clicking menu items
      document.querySelectorAll('#sidebarMenu a[data-bs-dismiss="offcanvas"]').forEach(link => {
        link.addEventListener('click', () => {
          const offcanvas = bootstrap.Offcanvas.getInstance(sidebarMenu);
          if (offcanvas) {
            offcanvas.hide();
            // Remove backdrop manually
            if (backdrop) {
              backdrop.remove();
            }
            document.body.classList.remove('offcanvas-open');
          }
        });
      });

      // Handle backdrop when offcanvas is hidden
      sidebarMenu.addEventListener('hidden.bs.offcanvas', () => {
        if (backdrop) {
          backdrop.remove();
        }
        document.body.classList.remove('offcanvas-open');
      });
    }

    // Documentation section specific enhancements
    function initDocumentationSection() {
      // Add scroll spy for documentation
      const docSection = document.querySelector('.documentation-section');
      if (docSection) {
        // Ensure proper spacing for mobile
        if (window.innerWidth < 992) {
          docSection.style.paddingTop = '80px';
        }
      }
    }

    // Initialize documentation section
    initDocumentationSection();

    // Re-initialize on window resize
    window.addEventListener('resize', initDocumentationSection);




