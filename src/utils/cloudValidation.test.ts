import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidDocId,
  sanitizeDocId,
  sanitizePosterUrl,
  validateUpcomingEventInput,
  validateJoinApplicationInput,
  mergeSyncedEvents,
} from './cloudValidation';
import type { EventItem } from '../types';

test('isValidDocId accepts clean IDs and rejects poisoned/oversized IDs', () => {
  assert.equal(isValidDocId('upcoming-blood-drive-2026'), true);
  assert.equal(isValidDocId('evt_01'), true);
  assert.equal(isValidDocId(''), false);
  assert.equal(isValidDocId('bad/path'), false);
  assert.equal(isValidDocId('a'.repeat(129)), false);
});

test('sanitizeDocId normalizes titles into valid Firestore document IDs', () => {
  const id = sanitizeDocId('Blood Drive! 2026 / Phase 2');
  assert.equal(isValidDocId(id), true);
  assert.equal(id, 'blood-drive-2026-phase-2');
});

test('sanitizePosterUrl converts Google Drive links and blocks base64 blobs', () => {
  assert.equal(
    sanitizePosterUrl('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view?usp=sharing'),
    'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456'
  );
  assert.equal(
    sanitizePosterUrl('data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==', '/assets/events/event1.jpg'),
    '/assets/events/event1.jpg'
  );
  assert.equal(sanitizePosterUrl('/assets/events/event2.jpg'), '/assets/events/event2.jpg');
});

test('validateUpcomingEventInput rejects missing required fields and data URLs', () => {
  const bad = validateUpcomingEventInput({
    title: 'A',
    avenue: 'Club Service',
    date: '',
    time: '10:00 AM',
    venue: 'Hall',
    posterUrl: 'data:image/png;base64,abc',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.date);
  assert.ok(bad.errors.posterUrl);

  const ok = validateUpcomingEventInput({
    title: 'Annual Blood Donation Drive',
    avenue: 'Community Service',
    date: 'December 30, 2026',
    time: '09:30 AM – 03:30 PM',
    venue: 'SNSCT Main Auditorium',
    posterUrl: '/assets/events/event3.jpg',
    tags: Array.from({ length: 15 }, (_, i) => `tag-${i}`),
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.sanitized?.tags.length, 10);
  assert.equal(typeof ok.sanitized?.targetEpochMs, 'number');
});

test('validateJoinApplicationInput enforces email, phone, and study year', () => {
  const invalid = validateJoinApplicationInput({
    name: 'A',
    department: '',
    year: '9th Year',
    personalEmail: 'not-an-email',
    contactNo: '12345',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.department);
  assert.ok(invalid.errors.year);
  assert.ok(invalid.errors.personalEmail);
  assert.ok(invalid.errors.contactNo);

  const valid = validateJoinApplicationInput({
    name: 'Arjun Kumar',
    department: 'Computer Science & Engineering (CSE)',
    year: '2nd Year',
    personalEmail: 'arjun@gmail.com',
    contactNo: '+91 98765 43210',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized?.personalEmail, 'arjun@gmail.com');
});

test('mergeSyncedEvents applies deterministic cloud override priority', () => {
  const mk = (id: string, title: string): EventItem => ({
    id,
    title,
    avenue: 'Club Service',
    date: 'December 30, 2026',
    time: '10:00 AM',
    venue: 'Campus',
    isUpcoming: false,
    shortDescription: title,
    fullDescription: title,
    posterUrl: '/assets/events/event1.jpg',
    leads: [],
    tags: [],
  });

  const merged = mergeSyncedEvents(
    [mk('e1', 'Base 1'), mk('e2', 'Base 2')],
    [mk('e2', 'Sheet 2'), mk('e3', 'Sheet 3')],
    [mk('e3', 'Timer 3'), mk('e4', 'Timer 4')]
  );

  const byId = new Map(merged.map((e) => [e.id, e.title]));
  assert.equal(byId.get('e1'), 'Base 1');
  assert.equal(byId.get('e2'), 'Sheet 2');
  assert.equal(byId.get('e3'), 'Timer 3');
  assert.equal(byId.get('e4'), 'Timer 4');
});
