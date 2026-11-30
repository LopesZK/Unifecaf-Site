import { COURSES, NEWS_ARTICLES } from './data.js';
import {
  COURSE_AREAS,
  NEWS_CATEGORIES,
  escapeHtml,
  filterCourses,
  filterNews,
  formatCurrencyBRL,
  formatPhoneBR,
  generateProtocolCode,
  validateContactForm,
} from './logic.js';

const STORAGE_KEY = 'fecaf_contact_inquiries_v1';

/* --- Mobile Navigation --- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    toggleBtn.setAttribute('aria-expanded', String(nextState));
    toggleBtn.setAttribute(
      'aria-label',
      nextState ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    drawer.hidden = !nextState;
  });
}

/* --- Image Fallback Handler --- */
function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (!parent) return;
      const altText = img.getAttribute('alt') || 'Imagem institucional FECAF';
      parent.innerHTML = `<div class="media-fallback" role="img" aria-label="${escapeHtml(altText)}"><span>${escapeHtml(altText)}</span></div>`;
    });
  });
}

/* --- Modals (Course Details & News Reader) --- */
let activeModalId = null;

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = false;
  activeModalId = modalId;
}

function closeActiveModal() {
  if (!activeModalId) return;
  const modal = document.getElementById(activeModalId);
  if (modal) modal.hidden = true;
  activeModalId = null;
}

function initModalEvents() {
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeActiveModal();
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeActiveModal);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeActiveModal();
    }
  });
}

function showCourseModal(courseId) {
  const course = COURSES.find((item) => item.id === courseId);
  if (!course) return;

  const metaEl = document.getElementById('course-modal-meta');
  const titleEl = document.getElementById('course-modal-title');
  const summaryEl = document.getElementById('course-modal-summary');
  const durationEl = document.getElementById('course-modal-duration');
  const priceEl = document.getElementById('course-modal-price');
  const coordEl = document.getElementById('course-modal-coordinator');
  const curriculumEl = document.getElementById('course-modal-curriculum');
  const careersEl = document.getElementById('course-modal-careers');
  const interestLink = document.getElementById('course-modal-interest');

  if (metaEl) {
    metaEl.textContent = `${course.area} · ${course.degree} · ${course.modalities.join(', ')}`;
  }
  if (titleEl) titleEl.textContent = course.title;
  if (summaryEl) summaryEl.textContent = course.summary;
  if (durationEl) durationEl.textContent = `${course.durationSemesters} semestres`;
  if (priceEl) {
    priceEl.textContent = `A partir de ${formatCurrencyBRL(course.monthlyEstimate)}/mês`;
  }
  if (coordEl) coordEl.textContent = course.coordinator;

  if (curriculumEl) {
    curriculumEl.innerHTML = course.curriculumHighlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
  }
  if (careersEl) {
    careersEl.innerHTML = course.careerPaths
      .map((career) => `<li>${escapeHtml(career)}</li>`)
      .join('');
  }
  if (interestLink) {
    interestLink.setAttribute(
      'href',
      `/contato.html?curso=${encodeURIComponent(course.id)}&assunto=${encodeURIComponent('Informações sobre Cursos')}`
    );
  }

  openModal('course-modal');
}

function showNewsModal(articleId) {
  const article = NEWS_ARTICLES.find((item) => item.id === articleId);
  if (!article) return;

  const metaEl = document.getElementById('news-modal-meta');
  const titleEl = document.getElementById('news-modal-title');
  const authorEl = document.getElementById('news-modal-author');
  const figureEl = document.getElementById('news-modal-figure');
  const imgEl = document.getElementById('news-modal-img');
  const captionEl = document.getElementById('news-modal-caption');
  const proseEl = document.getElementById('news-modal-prose');

  if (metaEl) {
    metaEl.textContent = `${article.category} · ${article.publishedAt} · ${article.readTimeMinutes} min de leitura`;
  }
  if (titleEl) titleEl.textContent = article.title;
  if (authorEl) authorEl.textContent = `Por ${article.author}`;

  if (figureEl && imgEl && captionEl) {
    if (article.image) {
      figureEl.hidden = false;
      imgEl.setAttribute('src', article.image);
      imgEl.setAttribute('alt', article.imageAlt || article.title);
      captionEl.textContent = article.imageAlt || '';
    } else {
      figureEl.hidden = true;
    }
  }

  if (proseEl) {
    const excerptHtml = `<p class="article-lead">${escapeHtml(article.excerpt)}</p>`;
    const bodyHtml = article.body
      .map(
        (paragraph, index) =>
          `<p class="${index === 0 ? 'drop-cap' : ''}">${escapeHtml(paragraph)}</p>`
      )
      .join('');
    proseEl.innerHTML = excerptHtml + bodyHtml;
  }

  openModal('news-modal');
}

/* --- Home Page --- */
function initHomePage() {
  const featuredContainer = document.getElementById('home-featured-courses');
  const newsContainer = document.getElementById('home-latest-news');

  if (featuredContainer) {
    const featuredCourses = COURSES.filter((c) => c.featured).slice(0, 3);
    featuredContainer.innerHTML = featuredCourses
      .map(
        (course) => `
      <article class="card">
        <div>
          <p class="card-meta">${escapeHtml(course.area)} · ${escapeHtml(course.degree)}</p>
          <h3 class="card-title">${escapeHtml(course.title)}</h3>
          <p class="card-excerpt">${escapeHtml(course.summary)}</p>
        </div>
        <div class="card-footer">
          <div class="card-meta tabular-nums">
            <strong style="color: var(--text-primary);">${escapeHtml(formatCurrencyBRL(course.monthlyEstimate))}/mês</strong> · ${course.durationSemesters} sem.
          </div>
          <button type="button" class="btn-link" data-open-course="${escapeHtml(course.id)}">Detalhes</button>
        </div>
      </article>
    `
      )
      .join('');

    featuredContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-course]');
      if (btn) showCourseModal(btn.getAttribute('data-open-course'));
    });
  }

  if (newsContainer) {
    const latestNews = NEWS_ARTICLES.slice(0, 2);
    newsContainer.innerHTML = latestNews
      .map(
        (article) => `
      <article style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <p class="card-meta tabular-nums">${escapeHtml(article.category)} · ${escapeHtml(article.publishedAt)} · ${article.readTimeMinutes} min</p>
          <h3 class="card-title">${escapeHtml(article.title)}</h3>
          <p class="card-excerpt">${escapeHtml(article.excerpt)}</p>
        </div>
        <div style="margin-top: 1rem;">
          <button type="button" class="btn-link" data-open-news="${escapeHtml(article.id)}">Ler matéria completa</button>
        </div>
      </article>
    `
      )
      .join('');

    newsContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-news]');
      if (btn) showNewsModal(btn.getAttribute('data-open-news'));
    });
  }
}

/* --- Courses Page --- */
function initCoursesPage() {
  const searchInput = document.getElementById('course-search');
  const modalitySelect = document.getElementById('course-modality');
  const areaTabsWrap = document.getElementById('course-area-tabs');
  const countEl = document.getElementById('courses-count');
  const gridEl = document.getElementById('courses-grid');
  const emptyEl = document.getElementById('courses-empty');
  const clearBtn = document.getElementById('courses-clear-btn');

  if (!gridEl || !areaTabsWrap) return;

  const state = {
    query: '',
    area: 'Todas',
    modality: 'Todas',
  };

  function renderAreaTabs() {
    areaTabsWrap.innerHTML = COURSE_AREAS.map((area) => {
      const activeClass = state.area === area ? 'is-active' : '';
      return `<button type="button" class="tab-btn ${activeClass}" data-area="${escapeHtml(area)}" aria-pressed="${state.area === area}">${escapeHtml(area)}</button>`;
    }).join('');
  }

  function renderCourses() {
    const filtered = filterCourses(COURSES, state);

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'curso encontrado' : 'cursos encontrados'}`;
    }

    if (filtered.length === 0) {
      gridEl.hidden = true;
      gridEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    gridEl.hidden = false;

    gridEl.innerHTML = filtered
      .map(
        (course) => `
      <article class="card">
        <div>
          <p class="card-meta">${escapeHtml(course.area)} · ${escapeHtml(course.degree)}</p>
          <h2 class="card-title">${escapeHtml(course.title)}</h2>
          <p class="card-submeta tabular-nums">${escapeHtml(course.modalities.join(', '))} · ${course.durationSemesters} semestres</p>
          <p class="card-excerpt">${escapeHtml(course.summary)}</p>
        </div>
        <div class="card-footer card-footer-stacked">
          <div class="card-price-row">
            <span>Mensalidade estimada</span>
            <span class="card-price-value tabular-nums">A partir de ${escapeHtml(formatCurrencyBRL(course.monthlyEstimate))}/mês</span>
          </div>
          <div class="card-actions-pair">
            <button type="button" class="btn btn-secondary" data-open-course="${escapeHtml(course.id)}">Ver detalhes</button>
            <a class="btn btn-primary" href="/contato.html?curso=${encodeURIComponent(course.id)}&assunto=${encodeURIComponent('Informações sobre Cursos')}">Tenho interesse</a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  areaTabsWrap.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-area]');
    if (!btn) return;
    state.area = btn.getAttribute('data-area') || 'Todas';
    renderAreaTabs();
    renderCourses();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.query = event.target.value;
      renderCourses();
    });
  }

  if (modalitySelect) {
    modalitySelect.addEventListener('change', (event) => {
      state.modality = event.target.value;
      renderCourses();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.query = '';
      state.area = 'Todas';
      state.modality = 'Todas';
      if (searchInput) searchInput.value = '';
      if (modalitySelect) modalitySelect.value = 'Todas';
      renderAreaTabs();
      renderCourses();
    });
  }

  gridEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-course]');
    if (btn) showCourseModal(btn.getAttribute('data-open-course'));
  });

  renderAreaTabs();
  renderCourses();
}

/* --- News Page --- */
function initNewsPage() {
  const leadContainer = document.getElementById('news-lead-container');
  const categoryTabsWrap = document.getElementById('news-category-tabs');
  const searchInput = document.getElementById('news-search');
  const gridEl = document.getElementById('news-grid');
  const emptyEl = document.getElementById('news-empty');
  const resetBtn = document.getElementById('news-reset-btn');

  if (!gridEl || !categoryTabsWrap) return;

  const state = {
    category: 'Todas',
    query: '',
  };

  const leadArticle =
    NEWS_ARTICLES.find((item) => item.featured) || NEWS_ARTICLES[0];

  function renderLeadStory() {
    if (!leadContainer) return;
    const showLead =
      state.category === 'Todas' && state.query.trim().length === 0;
    if (!showLead || !leadArticle) {
      leadContainer.hidden = true;
      leadContainer.innerHTML = '';
      return;
    }

    leadContainer.hidden = false;
    leadContainer.innerHTML = `
      <article class="lead-story">
        <div class="lead-story-media">
          <img class="media-img" src="${escapeHtml(leadArticle.image)}" alt="${escapeHtml(leadArticle.imageAlt || leadArticle.title)}" referrerpolicy="no-referrer" data-fallback />
        </div>
        <div class="lead-story-body">
          <div>
            <p class="card-meta tabular-nums">Destaque · ${escapeHtml(leadArticle.category)} · ${escapeHtml(leadArticle.publishedAt)} · ${leadArticle.readTimeMinutes} min de leitura</p>
            <h2 class="section-title text-balance" style="margin-top: 0.75rem;">${escapeHtml(leadArticle.title)}</h2>
            <p class="card-excerpt" style="margin-top: 0.75rem; font-size: 0.9375rem;">${escapeHtml(leadArticle.excerpt)}</p>
          </div>
          <div class="card-footer">
            <span class="card-meta">Por ${escapeHtml(leadArticle.author)}</span>
            <button type="button" class="btn btn-primary" data-open-news="${escapeHtml(leadArticle.id)}">Ler matéria completa</button>
          </div>
        </div>
      </article>
    `;
    initImageFallbacks();
  }

  function renderCategoryTabs() {
    categoryTabsWrap.innerHTML = NEWS_CATEGORIES.map((category) => {
      const activeClass = state.category === category ? 'is-active' : '';
      return `<button type="button" class="tab-btn ${activeClass}" data-category="${escapeHtml(category)}" aria-pressed="${state.category === category}">${escapeHtml(category)}</button>`;
    }).join('');
  }

  function renderNewsGrid() {
    const showLead =
      state.category === 'Todas' && state.query.trim().length === 0;
    const filtered = filterNews(NEWS_ARTICLES, state);
    const items = showLead
      ? filtered.filter((item) => item.id !== leadArticle.id)
      : filtered;

    if (items.length === 0) {
      gridEl.hidden = true;
      gridEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    gridEl.hidden = false;

    gridEl.innerHTML = items
      .map(
        (article) => `
      <article class="card card-flush">
        <div>
          ${
            article.image
              ? `<div class="card-media"><img class="media-img" src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt || article.title)}" referrerpolicy="no-referrer" data-fallback /></div>`
              : ''
          }
          <div class="card-body">
            <p class="card-meta tabular-nums">${escapeHtml(article.category)} · ${escapeHtml(article.publishedAt)} · ${article.readTimeMinutes} min</p>
            <h2 class="card-title">${escapeHtml(article.title)}</h2>
            <p class="card-excerpt">${escapeHtml(article.excerpt)}</p>
          </div>
        </div>
        <div class="card-footer" style="margin: 0 1.5rem 1.5rem 1.5rem; margin-top: 0;">
          <span class="card-meta" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(article.author)}</span>
          <button type="button" class="btn-link" data-open-news="${escapeHtml(article.id)}">Ler matéria</button>
        </div>
      </article>
    `
      )
      .join('');
    initImageFallbacks();
  }

  categoryTabsWrap.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.getAttribute('data-category') || 'Todas';
    renderCategoryTabs();
    renderLeadStory();
    renderNewsGrid();
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.query = event.target.value;
      renderLeadStory();
      renderNewsGrid();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.category = 'Todas';
      state.query = '';
      if (searchInput) searchInput.value = '';
      renderCategoryTabs();
      renderLeadStory();
      renderNewsGrid();
    });
  }

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-news]');
    if (btn) showNewsModal(btn.getAttribute('data-open-news'));
  });

  renderCategoryTabs();
  renderLeadStory();
  renderNewsGrid();
}

/* --- Contact Page --- */
function loadSavedInquiries() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function initContactPage() {
  const form = document.getElementById('contact-form');
  const confirmationBox = document.getElementById('contact-confirmation');
  const courseSelect = document.getElementById('contact-course');
  const subjectSelect = document.getElementById('contact-subject');
  const phoneInput = document.getElementById('contact-phone');
  const resetBtn = document.getElementById('contact-new-btn');
  const historyCard = document.getElementById('contact-history-card');
  const historyList = document.getElementById('contact-history-list');
  const clearHistoryBtn = document.getElementById('contact-clear-history');

  if (!form || !courseSelect) return;

  // Populate courses dropdown
  COURSES.forEach((course) => {
    const option = document.createElement('option');
    option.value = course.id;
    option.textContent = course.title;
    courseSelect.appendChild(option);
  });

  // Read URL prefill params (?curso=...&assunto=...)
  const params = new URLSearchParams(window.location.search);
  const prefillCourse = params.get('curso');
  const prefillSubject = params.get('assunto');

  if (prefillCourse && COURSES.some((c) => c.id === prefillCourse)) {
    courseSelect.value = prefillCourse;
  }
  if (prefillSubject && subjectSelect) {
    const matchingOption = Array.from(subjectSelect.options).find(
      (opt) => opt.value === prefillSubject
    );
    if (matchingOption) subjectSelect.value = prefillSubject;
  }

  let history = loadSavedInquiries();

  function renderHistory() {
    if (!historyCard || !historyList) return;
    if (history.length === 0) {
      historyCard.hidden = true;
      historyList.innerHTML = '';
      return;
    }
    historyCard.hidden = false;
    historyList.innerHTML = history
      .map(
        (item) => `
      <li class="history-item">
        <div class="history-item-top tabular-nums">
          <span>${escapeHtml(item.protocol)}</span>
          <span style="font-weight: 400; color: var(--text-muted);">${escapeHtml(item.submittedAt)}</span>
        </div>
        <p class="history-item-sub">${escapeHtml(item.data.subject)} — ${escapeHtml(item.data.name)}</p>
      </li>
    `
      )
      .join('');
  }

  function clearFieldError(fieldKey) {
    const errorEl = document.getElementById(`error-${fieldKey}`);
    const inputEl = document.getElementById(`contact-${fieldKey}`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.setAttribute('aria-invalid', 'false');
    }
  }

  function showErrors(errors) {
    const keys = ['name', 'email', 'phone', 'subject', 'message', 'acceptedPrivacy'];
    keys.forEach((key) => {
      const domKey = key === 'acceptedPrivacy' ? 'privacy' : key;
      const errorEl = document.getElementById(`error-${domKey}`);
      const inputEl = document.getElementById(`contact-${domKey}`);
      const msg = errors[key];
      if (msg) {
        if (errorEl) {
          errorEl.textContent = msg;
          errorEl.hidden = false;
        }
        if (inputEl) {
          inputEl.classList.add('is-invalid');
          inputEl.setAttribute('aria-invalid', 'true');
        }
      } else {
        clearFieldError(domKey);
      }
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', (event) => {
      event.target.value = formatPhoneBR(event.target.value);
      clearFieldError('phone');
    });
  }

  ['name', 'email', 'subject', 'message', 'privacy'].forEach((domKey) => {
    const el = document.getElementById(`contact-${domKey}`);
    if (!el) return;
    const eventName = domKey === 'privacy' || domKey === 'subject' ? 'change' : 'input';
    el.addEventListener(eventName, () => clearFieldError(domKey));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = {
      name: document.getElementById('contact-name')?.value || '',
      email: document.getElementById('contact-email')?.value || '',
      phone: document.getElementById('contact-phone')?.value || '',
      subject: document.getElementById('contact-subject')?.value || '',
      courseId: document.getElementById('contact-course')?.value || '',
      message: document.getElementById('contact-message')?.value || '',
      acceptedPrivacy: Boolean(
        document.getElementById('contact-privacy')?.checked
      ),
    };

    const validation = validateContactForm(data);
    if (!validation.isValid) {
      showErrors(validation.errors);
      return;
    }

    showErrors({});

    const inquiry = {
      protocol: generateProtocolCode(),
      submittedAt: new Date().toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
      data,
    };

    history = [inquiry, ...history].slice(0, 5);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }

    const courseTitle =
      COURSES.find((c) => c.id === data.courseId)?.title || 'Não especificado';

    const protocolEl = document.getElementById('confirm-protocol');
    const nameEl = document.getElementById('confirm-name');
    const subjectEl = document.getElementById('confirm-subject');
    const courseEl = document.getElementById('confirm-course');

    if (protocolEl) protocolEl.textContent = inquiry.protocol;
    if (nameEl) nameEl.textContent = data.name;
    if (subjectEl) subjectEl.textContent = data.subject;
    if (courseEl) courseEl.textContent = courseTitle;

    form.hidden = true;
    if (confirmationBox) confirmationBox.hidden = false;
    renderHistory();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      showErrors({});
      form.hidden = false;
      if (confirmationBox) confirmationBox.hidden = true;
    });
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      history = [];
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      renderHistory();
    });
  }

  renderHistory();
}

/* --- Bootstrap Based on Active Page --- */
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initImageFallbacks();
  initModalEvents();

  const page = document.body.getAttribute('data-page');
  if (page === 'inicio') initHomePage();
  if (page === 'cursos') initCoursesPage();
  if (page === 'noticias') initNewsPage();
  if (page === 'contato') initContactPage();
});
