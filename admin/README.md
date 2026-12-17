# Admin console

Status: not implemented.

## Roles
- OWNER: full control; MFA required.
- CONTENT_EDITOR: create/edit drafts and metadata; cannot alter payments or roles.
- REVIEWER: approve/reject content and publish.
- SUPPORT: view limited member/order information; cannot view private content drafts or payment secrets.
- FINANCE: view orders, provider transactions, refunds and reconciliation; no content editing.

## Required screens
1. Dashboard: member count, pending orders, failed webhooks, content awaiting review.
2. Catalogue: domains, works, ritual hierarchy, tags and source status.
3. Document editor: separate source scan, transcription, normalized text, phiên âm, dịch nghĩa, chú giải.
4. Product and price manager: independent product IDs and entitlement scopes.
5. Members: minimum profile, consent, access history and support notes.
6. Orders/payments: provider transaction matching, duplicate detection, manual exception queue and refunds.
7. Audit log: who changed what, when, old/new values and reason.

No administrator should be able to silently replace original scans or erase payment audit records.
