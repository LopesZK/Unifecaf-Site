export const COURSE_AREAS = [
  'Todas',
  'Tecnologia',
  'Gestão e Negócios',
  'Saúde e Bem-Estar',
  'Direito e Humanas',
];

export const NEWS_CATEGORIES = [
  'Todas',
  'Institucional',
  'Acadêmico',
  'Carreira',
  'Eventos',
];

export const CONTACT_SUBJECTS = [
  'Processo Seletivo / Vestibular',
  'Informações sobre Cursos',
  'Bolsas e Financiamentos',
  'Transferência Externa',
  'Atendimento Acadêmico / Secretaria',
];

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterCourses(courses, criteria) {
  const normalizedQuery = normalizeText(criteria.query);

  return courses.filter((course) => {
    if (criteria.area !== 'Todas' && course.area !== criteria.area) {
      return false;
    }

    if (
      criteria.modality !== 'Todas' &&
      !course.modalities.includes(criteria.modality)
    ) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = normalizeText(
        `${course.title} ${course.area} ${course.degree} ${course.summary}`
      );
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function filterNews(articles, criteria) {
  const normalizedQuery = normalizeText(criteria.query);

  return articles.filter((article) => {
    if (
      criteria.category !== 'Todas' &&
      article.category !== criteria.category
    ) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = normalizeText(
        `${article.title} ${article.category} ${article.excerpt} ${article.author}`
      );
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function formatCurrencyBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPhoneBR(raw) {
  const digits = String(raw || '')
    .replace(/\D/g, '')
    .slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validateContactForm(data) {
  const errors = {};

  const trimmedName = String(data.name || '').trim();
  if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
    errors.name = 'Informe seu nome e sobrenome completos.';
  }

  const trimmedEmail = String(data.email || '').trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Digite um endereço de e-mail válido.';
  }

  const phoneDigits = String(data.phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone =
      'Informe um telefone ou WhatsApp com DDD (10 ou 11 dígitos).';
  }

  if (!String(data.subject || '').trim()) {
    errors.subject = 'Selecione o assunto do atendimento.';
  }

  if (String(data.message || '').trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  if (!data.acceptedPrivacy) {
    errors.acceptedPrivacy =
      'Confirme a autorização para retorno da equipe da FECAF.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateProtocolCode(seedNumber) {
  const code =
    typeof seedNumber === 'number'
      ? (Math.abs(Math.floor(seedNumber)) % 9000) + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `FECAF-2026-${code}`;
}

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
