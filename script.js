/*
 * ============================================
 * CARLOS MENDES - ELETRICISTA 24H
 * JavaScript Principal
 * Funcionalidades do Site
 * ============================================
 */

// ============================================
// DOM Elements
// ============================================

// Elementos do Menu
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Botão Voltar ao Topo
const backToTopBtn = document.getElementById('back-to-top');

// Formulário de Contato
const contactForm = document.getElementById('form-contato');
const formInputs = contactForm ? contactForm.querySelectorAll('.form__input, .form__textarea') : [];

// ============================================
// Variáveis de Estado
// ============================================

let lastScrollTop = 0;
let scrollDirection = 'up';

// ============================================
// Funções Utilitárias
// ============================================

/**
 * Verifica se um elemento está visível na viewport
 * @param {HTMLElement} element - Elemento a ser verificado
 * @param {number} threshold - Percentual de visibilidade (0-1)
 * @returns {boolean}
 */
function isElementVisible(element, threshold = 0.1) {
  if (!element) return false;

  const rect = element.getBoundingClientRect();
  const elementHeight = rect.height;
  const windowHeight = window.innerHeight;

  // Elemento visível quando pelo menos 10% está na viewport
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
  const visiblePercentage = visibleHeight / elementHeight;

  return visiblePercentage >= threshold;
}

/**
 * Adiciona classe 'active' quando elemento entra na viewport
 * @param {string} selector - Seletor do elemento
 */
function addFadeInOnScroll(selector) {
  const elements = document.querySelectorAll(selector);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  elements.forEach((element) => {
    element.classList.add('fade-in');
    observer.observe(element);
  });
}

/**
 * Valida um campo de formulário
 * @param {HTMLInputElement|HTMLTextAreaElement} input - Campo a ser validado
 * @returns {boolean}
 */
function validateField(input) {
  const value = input.value.trim();
  const fieldName = input.name || input.id;
  let isValid = true;
  let errorMessage = '';

  // Resetar estado anterior
  removeErrorStyle(input);

  // Verificar se está vazio
  if (!value) {
    isValid = false;
    errorMessage = 'Este campo é obrigatório';
  }

  // Validação específica por tipo de campo
  switch (fieldName) {
    case 'nome':
      if (value && value.length < 3) {
        isValid = false;
        errorMessage = 'Nome deve ter pelo menos 3 caracteres';
      }
      if (value && !/^[a-zA-ZÀ-ÿ\s]+$/.test(value)) {
        isValid = false;
        errorMessage = 'Nome deve conter apenas letras';
      }
      break;

    case 'telefone':
      if (value) {
        const phoneClean = value.replace(/\D/g, '');
        if (phoneClean.length < 10) {
          isValid = false;
          errorMessage = 'Telefone inválido';
        }
      }
      break;

    case 'mensagem':
      if (value && value.length < 10) {
        isValid = false;
        errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
      }
      break;
  }

  // Aplicar estilo de erro se necessário
  if (!isValid) {
    addErrorStyle(input, errorMessage);
  }

  return isValid;
}

/**
 * Adiciona estilo de erro ao campo
 * @param {HTMLInputElement|HTMLTextAreaElement} input 
 * @param {string} message 
 */
function addErrorStyle(input, message) {
  input.style.borderColor = 'var(--color-error)';

  // Criar elemento de erro se não existir
  let errorElement = input.parentNode.querySelector('.form__error');
  if (!errorElement) {
    errorElement = document.createElement('span');
    errorElement.className = 'form__error';
    errorElement.style.cssText = `
            color: var(--color-error);
            font-size: 0.75rem;
            margin-top: 0.25rem;
            display: block;
        `;
    input.parentNode.appendChild(errorElement);
  }

  errorElement.textContent = message;
}

/**
 * Remove estilo de erro do campo
 * @param {HTMLInputElement|HTMLTextAreaElement} input 
 */
function removeErrorStyle(input) {
  input.style.borderColor = 'var(--color-gray-200)';

  const errorElement = input.parentNode.querySelector('.form__error');
  if (errorElement) {
    errorElement.remove();
  }
}

/**
 * Formata o telefone enquanto o usuário digita
 * @param {HTMLInputElement} input 
 */
function formatPhone(input) {
  let value = input.value.replace(/\D/g, '');

  if (value.length > 0) {
    if (value.length <= 2) {
      value = `(${value}`;
    } else if (value.length <= 6) {
      value = `(${value.substring(0, 2)}) ${value.substring(2)}`;
    } else {
      value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7, 11)}`;
    }
  }

  input.value = value;
}

// ============================================
// Funções do Menu Mobile
// ============================================

/**
 * Abre o menu mobile
 */
function openMenu() {
  if (navMenu && navToggle && navClose) {
    navMenu.classList.add('active');
    navClose.classList.add('active');
    navToggle.style.display = 'none';
    document.body.style.overflow = 'hidden'; // Evita scroll
  }
}

/**
 * Fecha o menu mobile
 */
function closeMenu() {
  if (navMenu && navToggle && navClose) {
    navMenu.classList.remove('active');
    navClose.classList.remove('active');
    navToggle.style.display = 'block';
    document.body.style.overflow = ''; // Restaura scroll
  }
}

/**
 * Alterna o estado do menu mobile
 */
function toggleMenu() {
  if (navMenu.classList.contains('active')) {
    closeMenu();
  } else {
    openMenu();
  }
}

// ============================================
// Funções de Scroll
// ============================================

/**
 * Controla a visibilidade do botão voltar ao topo
 */
function handleBackToTopButton() {
  if (!backToTopBtn) return;

  const scrollPosition = window.scrollY || document.documentElement.scrollTop;

  // Mostrar botão quando rolar mais de 300px
  if (scrollPosition > 300) {
    backToTopBtn.classList.add('active');
  } else {
    backToTopBtn.classList.remove('active');
  }
}

/**
 * Rola suavemente até o topo
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/**
 * Scroll suave para âncoras
 * @param {Event} event - Evento de clique
 */
function handleSmoothScroll(event) {
  const link = event.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');

  // Verificar se é uma âncora interna
  if (href && href.startsWith('#')) {
    event.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Calcular posição considerando o header fixo
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Fechar menu mobile se estiver aberto
      closeMenu();
    }
  }
}

/**
 * Ajusta scroll position das âncoras ao carregar a página
 */
function handleAnchorOnLoad() {
  if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Pequeno delay para garantir que o DOM está pronto
      setTimeout(() => {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }, 100);
    }
  }
}

// ============================================
// Funções do Formulário
// ============================================

/**
 * Envia o formulário (simulado)
 * @param {Event} event - Evento de submit
 */
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  let isFormValid = true;

  // Validar todos os campos
  formInputs.forEach((input) => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) {
    // Mostrar mensagem de erro
    showNotification(
      'Por favor, preencha todos os campos corretamente.',
      'error'
    );
    return;
  }

  // Coletar dados do formulário
  const formData = {
    nome: form.nome.value.trim(),
    telefone: form.telefone.value.trim(),
    mensagem: form.mensagem.value.trim()
  };

  // Simular envio
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;

  // Estado de carregamento
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

  // Simular delay de API
  setTimeout(() => {
    // Mostrar mensagem de sucesso
    showNotification(
      `Obrigado, ${formData.nome}! Sua mensagem foi enviada com sucesso. Em breve entraremos em contato pelo WhatsApp: ${formData.telefone}.`,
      'success'
    );

    // Limpar formulário
    form.reset();

    // Restaurar botão
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;

    // Log para debug (remover em produção)
    console.log('Formulário enviado:', formData);
  }, 1500);
}

/**
 * Validação em tempo real (ao sair do campo)
 */
function handleInputBlur(event) {
  validateField(event.target);
}

/**
 * Formatação em tempo real do telefone
 */
function handlePhoneInput(event) {
  formatPhone(event.target);
}

/**
 * Validação visual ao digitar (remover erro quando começar a digitar)
 */
function handleInputInput(event) {
  if (event.target.style.borderColor === 'var(--color-error)') {
    removeErrorStyle(event.target);
  }
}

// ============================================
// Sistema de Notificações
// ============================================

/**
 * Exibe uma notificação na tela
 * @param {string} message - Mensagem a ser exibida
 * @param {string} type - Tipo de notificação ('success' ou 'error')
 */
function showNotification(message, type = 'success') {
  // Remover notificação anterior se existir
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Criar elemento de notificação
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
        <div class="notification__content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification__close">
            <i class="fas fa-times"></i>
        </button>
    `;

  // Estilos da notificação
  notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background-color: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        font-size: 0.875rem;
    `;

  // Estilos do conteúdo
  const content = notification.querySelector('.notification__content');
  content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;

  // Estilos do botão de fechar
  const closeBtn = notification.querySelector('.notification__close');
  closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 1rem;
        opacity: 0.8;
        transition: opacity 0.2s;
    `;
  closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
  closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.8');

  // Animação de entrada
  const style = document.createElement('style');
  style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
  document.head.appendChild(style);

  // Adicionar ao DOM
  document.body.appendChild(notification);

  // Fechar ao clicar no botão
  closeBtn.addEventListener('click', () => {
    notification.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  });

  // Animação de saída
  const exitStyle = document.createElement('style');
  exitStyle.textContent = `
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(exitStyle);

  // Auto-remover após 5 segundos
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOutRight 0.3s ease forwards';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// ============================================
// Funções de Análise
// ============================================

/**
 * Rastreia cliques em links do WhatsApp
 */
function trackWhatsAppClicks() {
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

  whatsappLinks.forEach((link) => {
    link.addEventListener('click', () => {
      console.log('WhatsApp clicked:', link.href);
      // Aqui você pode adicionar Google Analytics ou Facebook Pixel
    });
  });
}

/**
 * Rastreia cliques em links de telefone
 */
function trackPhoneClicks() {
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');

  phoneLinks.forEach((link) => {
    link.addEventListener('click', () => {
      console.log('Phone clicked:', link.href);
    });
  });
}

// ============================================
// Inicialização
// ============================================

/**
 * Inicializa todas as funcionalidades quando o DOM estiver pronto
 */
function init() {
  // Event Listeners do Menu Mobile
  if (navToggle) {
    navToggle.addEventListener('click', toggleMenu);
  }

  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  // Fechar menu ao clicar nos links
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Fechar menu ao clicar fora
  document.addEventListener('click', (event) => {
    if (navMenu && navMenu.classList.contains('active')) {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    }
  });

  // Smooth Scroll para âncoras
  document.addEventListener('click', handleSmoothScroll);

  // Botão Voltar ao Topo
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', scrollToTop);
  }

  // Controlar visibilidade do botão ao scrollar
  window.addEventListener('scroll', handleBackToTopButton);

  // Formulário de Contato
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);

    formInputs.forEach((input) => {
      input.addEventListener('blur', handleInputBlur);
      input.addEventListener('input', handleInputInput);

      // Formatação especial para telefone
      if (input.id === 'telefone' || input.name === 'telefone') {
        input.addEventListener('input', handlePhoneInput);
      }
    });
  }

  // Adicionar fade-in nas seções
  addFadeInOnScroll('.servico__card');
  addFadeInOnScroll('.depoimento__card');
  addFadeInOnScroll('.contato__item');

  // Tratar âncoras na URL ao carregar
  handleAnchorOnLoad();

  // Rastreamento de cliques
  trackWhatsAppClicks();
  trackPhoneClicks();

  console.log('Site Carlos Mendes - Eletricista 24h inicializado com sucesso!');
}

// Executar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', init);

// Executar imediatamente para elementos já carregados
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  init();
}

// ============================================
// FIM DO JAVASCRIPT
// ============================================

