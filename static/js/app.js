// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Language Toggle
    const languageToggle = document.querySelector('.language-toggle');
    const languageItems = document.querySelectorAll('.dropdown-item[data-lang]');
    
    // Get saved preferences
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedLang = localStorage.getItem('language') || 'ar';
    
    // Initialize theme with transition prevention
    function initTheme() {
        // This build uses #darkModeToggle / #languageToggle (initialised further
        // down). The legacy block needs #themeToggle; without this guard the
        // first call threw and every handler below it never attached.
        if (!themeToggle) return;
        // Prevent transition flash on page load
        body.style.transition = 'none';
        const isDark = savedTheme === 'dark';
        body.classList.toggle('dark-mode', isDark);
        updateThemeUI(isDark);
        // Re-enable transitions
        setTimeout(() => {
            body.style.transition = '';
        }, 100);
    }
    
    // Update theme UI with loading state
    function updateThemeUI(isDark) {
        if (!themeToggle) return;
        const moonIcon = themeToggle.querySelector('.moon-icon');
        const sunIcon = themeToggle.querySelector('.sun-icon');
        const themeText = themeToggle.querySelector('.theme-text');
        
        // Add loading state
        themeToggle.classList.add('loading');
        
        // Update UI
        moonIcon.classList.toggle('d-none', isDark);
        sunIcon.classList.toggle('d-none', !isDark);
        
        const currentLang = document.documentElement.lang;
        themeText.textContent = isDark ? 
            (currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode') : 
            (currentLang === 'ar' ? 'الوضع المظلم' : 'Dark Mode');
            
        // Remove loading state
        setTimeout(() => {
            themeToggle.classList.remove('loading');
        }, 300);
    }
    
    // Initialize language with error handling
    function initLanguage() {
        // The server renders the language and direction for this build; the
        // legacy preference swap only applies when the legacy toggle exists.
        if (!themeToggle) return;
        try {
            document.documentElement.lang = savedLang;
            document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
            updateLanguageUI();
            
            // Update all translations
            if (window.updateTranslations) {
                window.updateTranslations(savedLang);
            }
        } catch (error) {
            console.error('Error initializing language:', error);
            // Fallback to default language
            document.documentElement.lang = 'ar';
            document.documentElement.dir = 'rtl';
        }
    }
    
    // Update language UI with smooth transitions
    function updateLanguageUI() {
        const languageText = document.querySelector('.language-text');
        if (languageText) {
            languageText.style.opacity = '0';
            setTimeout(() => {
                languageText.textContent = savedLang === 'ar' ? 'العربية' : 'English';
                languageText.style.opacity = '1';
            }, 150);
        }
        
        languageItems.forEach(item => {
            const check = item.querySelector('.fa-check');
            if (check) {
                if (item.dataset.lang === savedLang) {
                    item.classList.add('active');
                    check.classList.remove('invisible');
                } else {
                    item.classList.remove('active');
                    check.classList.add('invisible');
                }
            }
        });
    }
    
    // Theme toggle click handler with debounce
    let themeTimeout;
    if (themeToggle) themeToggle.addEventListener('click', function() {
        if (themeTimeout) {
            clearTimeout(themeTimeout);
        }
        
        const isDark = !body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        body.classList.toggle('dark-mode', isDark);
        updateThemeUI(isDark);
        
        // Prevent rapid toggling
        themeToggle.disabled = true;
        themeTimeout = setTimeout(() => {
            themeToggle.disabled = false;
        }, 300);
    });
    
    // Language items click handler with confirmation
    languageItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const newLang = this.dataset.lang;
            const currentLang = document.documentElement.lang;
            
            if (newLang === currentLang) {
                return; // Don't switch to same language
            }
            
            // Save preference before reload
            localStorage.setItem('language', newLang);
            document.documentElement.lang = newLang;
            document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
            
            // Show loading state
            const loadingText = newLang === 'ar' ? 'جاري التحميل...' : 'Loading...';
            const languageText = document.querySelector('.language-text');
            if (languageText) {
                languageText.textContent = loadingText;
            }
            
            // Reload with slight delay for better UX
            setTimeout(() => {
                window.location.reload();
            }, 300);
        });
    });
    
    // Initialize everything
    initTheme();
    initLanguage();
    
    // Add smooth page transitions
    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'visible') {
            body.classList.add('page-visible');
        }
    });

    // Language switching functionality
    function initializeLanguageToggle() {
        const languageToggle = document.getElementById('languageToggle');
        if (!languageToggle) return;

        // The button offers the language you would switch TO: in the Arabic
        // build it has to read "English", not "العربية".
        const isArabic = (document.documentElement.lang || 'en') === 'ar';
        const enSpan = languageToggle.querySelector('.en-text');
        const arSpan = languageToggle.querySelector('.ar-text');
        if (enSpan) enSpan.classList.toggle('hidden', isArabic);
        if (arSpan) arSpan.classList.toggle('hidden', !isArabic);

        languageToggle.addEventListener('click', function() {
            const currentLang = document.documentElement.lang || 'en';
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            
            // Update URL with new language
            const currentPath = window.location.pathname;
            const newPath = currentPath.replace(/^\/(en|ar)/, `/${newLang}`);
            
            // Redirect to new language URL
            window.location.href = newPath;
        });
    }

    // Dark mode functionality
    function initializeDarkMode() {
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (!darkModeToggle) return;

        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            document.documentElement.classList.add('dark');
        }

        darkModeToggle.addEventListener('click', function() {
            const isDark = document.documentElement.classList.contains('dark');
            
            if (isDark) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // User menu functionality
    function initializeUserMenu() {
        const userMenuButton = document.getElementById('userMenuButton');
        const userMenu = document.getElementById('userMenu');
        
        if (!userMenuButton || !userMenu) return;

        userMenuButton.addEventListener('click', function() {
            userMenu.classList.toggle('hidden');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!userMenuButton.contains(event.target) && !userMenu.contains(event.target)) {
                userMenu.classList.add('hidden');
            }
        });
    }

    // Form validation helpers
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePassword(password) {
        return password.length >= 8;
    }

    function showError(element, message) {
        const errorDiv = element.parentNode.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.remove('hidden');
        }
    }

    function hideError(element) {
        const errorDiv = element.parentNode.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.classList.add('hidden');
        }
    }

    // Loading state management
    function showLoading(button) {
        button.disabled = true;
        button.innerHTML = '<svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Loading...';
    }

    function hideLoading(button, originalText) {
        button.disabled = false;
        button.innerHTML = originalText;
    }

    // Toast notification system
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
        
        const colors = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-white',
            info: 'bg-blue-500 text-white'
        };
        
        toast.classList.add(colors[type] || colors.info);
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            toast.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Initialize all functionality when DOM is loaded
    initializeLanguageToggle();
    initializeDarkMode();
    initializeUserMenu();
    
    // Initialize form validation
    const forms = document.querySelectorAll('form[data-validate]');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const emailInput = form.querySelector('input[type="email"]');
            const passwordInput = form.querySelector('input[type="password"]');
            
            let isValid = true;
            
            if (emailInput && !validateEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (passwordInput && !validatePassword(passwordInput.value)) {
                showError(passwordInput, 'Password must be at least 8 characters long');
                isValid = false;
            }
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });
    
    // Initialize real-time validation
    const inputs = document.querySelectorAll('input[data-validate]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.type === 'email' && this.value) {
                if (!validateEmail(this.value)) {
                    showError(this, 'Please enter a valid email address');
                } else {
                    hideError(this);
                }
            }
            
            if (this.type === 'password' && this.value) {
                if (!validatePassword(this.value)) {
                    showError(this, 'Password must be at least 8 characters long');
                } else {
                    hideError(this);
                }
            }
        });
        
        input.addEventListener('input', function() {
            hideError(this);
        });
    });
    // Export functions for use in other scripts. This has to stay inside the
    // DOMContentLoaded callback: the helpers are declared in that scope, so at
    // the top level it threw "showToast is not defined" on every page.
    window.AppUtils = {
        showToast,
        showLoading,
        hideLoading,
        validateEmail,
        validatePassword,
        showError,
        hideError
    };
});
