# Backup and restore

Status: runbook specification; backup jobs not implemented.

## What to back up
- Database logical export (SQLite-compatible SQL plus JSON/CSV exports).
- Private document objects and a manifest with object key, version, byte size, SHA-256 checksum, rights status and source record ID.
- Content schemas, migrations, configuration templates and application source.
- Audit logs and payment ledger exports, subject to retention and privacy requirements.

## Rules
- Never put member records, raw fingerprint data, bank secrets, API keys, passwords or private scans in the public repository.
- Keep at least one owner-controlled offline copy and one separate encrypted copy.
- Test restore into a clean environment before launch and periodically afterward.
- Record backup timestamp, schema version, file count and checksums.
- Export in open formats so the project can migrate away from the hosting provider.

## Restore checklist
1. Provision a clean database and private file store.
2. Apply migrations in order.
3. Restore database export.
4. Restore files and verify checksums.
5. Reconcile payment ledger and entitlements.
6. Run authentication, content-permission, order and webhook tests.
7. Only then switch production traffic.
