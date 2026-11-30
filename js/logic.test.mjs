import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, NEWS_ARTICLES } from './data.js';
import {
  filterCourses,
  filterNews,
  formatCurrencyBRL,
  formatPhoneBR,
  generateProtocolCode,
  validateContactForm,
} from './logic.js';

test('filterCourses returns all courses when no filters are active', () => {
  const result = filterCourses(COURSES, {
    query: '',
    area: 'Todas',
    modality: 'Todas',
  });
  assert.equal(result.length, COURSES.length);
});

test('filterCourses filters by area and modality together', () => {
  const result = filterCourses(COURSES, {
    query: '',
    area: 'Tecnologia',
    modality: 'EAD',
  });
  assert.ok(result.length >= 2);
  assert.ok(
    result.every(
      (course) =>
        course.area === 'Tecnologia' && course.modalities.includes('EAD')
    )
  );
});

test('filterCourses matches accent-insensitive search queries', () => {
  const result = filterCourses(COURSES, {
    query: 'analise e desenvolvimento',
    area: 'Todas',
    modality: 'Todas',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'ads');
});

test('filterNews filters by category and search text', () => {
  const byCategory = filterNews(NEWS_ARTICLES, {
    category: 'Eventos',
    query: '',
  });
  assert.ok(byCategory.length >= 1);
  assert.ok(byCategory.every((item) => item.category === 'Eventos'));

  const emptyResult = filterNews(NEWS_ARTICLES, {
    category: 'Carreira',
    query: 'termo-inexistente-xyz',
  });
  assert.equal(emptyResult.length, 0);
});

test('formatCurrencyBRL formats integer values in BRL', () => {
  const formatted = formatCurrencyBRL(349);
  assert.match(formatted, /349/);
});

test('formatPhoneBR formats 10-digit and 11-digit numbers cleanly', () => {
  assert.equal(formatPhoneBR('1147881234'), '(11) 4788-1234');
  assert.equal(formatPhoneBR('11987654321'), '(11) 98765-4321');
  assert.equal(formatPhoneBR(''), '');
});

test('validateContactForm rejects empty or invalid fields', () => {
  const result = validateContactForm({
    name: 'Ana',
    email: 'email-invalido',
    phone: '1199',
    subject: '',
    courseId: '',
    message: 'Oi',
    acceptedPrivacy: false,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
  assert.ok(result.errors.acceptedPrivacy);
});

test('validateContactForm accepts complete valid payload', () => {
  const result = validateContactForm({
    name: 'Mariana Oliveira',
    email: 'mariana.oliveira@exemplo.com.br',
    phone: '(11) 98765-4321',
    subject: 'Processo Seletivo / Vestibular',
    courseId: 'ads',
    message: 'Gostaria de saber sobre horários da turma noturna em Taboão.',
    acceptedPrivacy: true,
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('generateProtocolCode formats deterministic protocol identifiers', () => {
  assert.equal(generateProtocolCode(42), 'FECAF-2026-1042');
});
