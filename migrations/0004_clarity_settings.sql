-- The Clarity project id for this site, stored in the site's own settings
-- (site_settings, created by 0003_site_settings.sql, which runs before this
-- migration). No lib/site-config.json is created: the id lives in D1 and the
-- /api/_site/events settings response serves it to the page.
--
-- Upsert-safe and idempotent: re-running leaves exactly this value, and it
-- replaces any earlier placeholder stored under the same key.

INSERT INTO site_settings (key, value)
VALUES ('clarity_project_id', 'zo7lmplr5o')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;
