# Security Specification — Rotaract SNSCT Synced Database

## Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` reject read and write requests.
2. **Public Club Reads Only on Non-PII Paths**: `/upcomingEvents`, `/clubEvents`, `/clubMembers`, `/clubScrapbooks`, and `/clubMeta/status` are publicly readable so every visitor sees the synced database and live countdown timer in real time. No personal phone numbers or private email addresses are written to `/clubMembers`.
3. **Verified Admin Writes**: Creating, updating, or deleting `/upcomingEvents`, `/clubEvents`, `/clubMembers`, `/clubScrapbooks`, and `/clubMeta/status` requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the primary admin email (`rtr.maneesh@gmail.com`) or membership in `/admins/{request.auth.uid}`.
4. **PII Isolation on Membership Applications**: `/joinApplications/{applicationId}` allows validated `create` operations from prospective students (`status == 'pending'`, `createdAt == request.time`, no shadow fields), while `get`, `list`, `update`, and `delete` are strictly restricted to verified admins.
5. **Temporal & Identity Integrity**: `createdAt` and `addedAt` must equal `request.time` on creation and cannot be altered on update. `updatedAt` must equal `request.time` on update. `createdBy` / `addedBy` must match `request.auth.uid`.
6. **Size & Type Hardening**: Every string and array enforces `.size()` limits matching `firebase-blueprint.json`, every document ID matches `^[a-zA-Z0-9_\-]+$` (<= 128 chars), and `posterUrl` is bounded to `<= 2048` characters (no base64 blobs).

## Dirty Dozen Adversarial Payloads
1. **Unauthenticated event creation** (`POST /upcomingEvents/evil-1`) -> `PERMISSION_DENIED` (missing verified admin auth).
2. **Email spoof without verification** (`auth.email = 'rtr.maneesh@gmail.com'`, `email_verified = false`) -> `PERMISSION_DENIED`.
3. **Shadow field on upcoming event** (`{ ...validEvent, isVerified: true }`) -> `PERMISSION_DENIED` (`hasOnly` rejection).
4. **Oversized ID poisoning** (`eventId = 'a'.repeat(500)`) -> `PERMISSION_DENIED` (`isValidId` fails).
5. **Base64 blob poisoning in posterUrl** (`posterUrl = 'data:image/png;base64,...'` > 2048 chars) -> `PERMISSION_DENIED` (`size() <= 2048`).
6. **Forged createdBy UID** (`createdBy = 'other-user-uid'`) -> `PERMISSION_DENIED` (`createdBy == request.auth.uid`).
7. **Client-spoofed timestamp** (`createdAt = '2020-01-01T00:00:00Z'`) -> `PERMISSION_DENIED` (`createdAt == request.time`).
8. **Mutating immortal createdAt on update** -> `PERMISSION_DENIED` (`incoming().createdAt == existing().createdAt`).
9. **Anonymous read/list of joinApplications PII** (`LIST /joinApplications`) -> `PERMISSION_DENIED` (admin-only).
10. **Non-admin reading another student's joinApplication** (`GET /joinApplications/app-1`) -> `PERMISSION_DENIED`.
11. **Join application submitted with elevated status** (`status = 'reviewed'` on create) -> `PERMISSION_DENIED` (`status == 'pending'`).
12. **Self-promotion to admin** (`CREATE /admins/{selfUid}`) -> `PERMISSION_DENIED` (primary admin only).
