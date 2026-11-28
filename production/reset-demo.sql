\set ON_ERROR_STOP on
BEGIN;
CREATE TABLE IF NOT EXISTS demo_reset_state (id integer PRIMARY KEY, reset_day date NOT NULL);
SELECT pg_advisory_xact_lock(847291);
DO $demo$
DECLARE today date := (now() AT TIME ZONE 'Asia/Riyadh')::date;
DECLARE demo_id uuid;
BEGIN
 IF EXISTS (SELECT 1 FROM demo_reset_state WHERE id=1 AND reset_day=today) THEN RETURN; END IF;
 INSERT INTO users ("Id","ExternalIdentityId","Email","CreatedAt") VALUES (gen_random_uuid(),'a2d6bd10-4df5-4f5c-9c73-0d7a5f4b3a01','testuser@example.com',now()) ON CONFLICT ("ExternalIdentityId") DO NOTHING;
 SELECT "Id" INTO STRICT demo_id FROM users WHERE "ExternalIdentityId"='a2d6bd10-4df5-4f5c-9c73-0d7a5f4b3a01';
 DELETE FROM expenses WHERE "UserId"=demo_id;
 INSERT INTO expenses ("Id","UserId","CategoryId","Amount","Description","ExpenseDate","CreatedAt","UpdatedAt")
 SELECT gen_random_uuid(),demo_id,v.category,v.amount,v.description,m.month_start + (v.idx % m.available_days),now(),now()
 FROM (VALUES (1, 45.5, 'Lunch', 0),
(2, 30.0, 'Taxi to work', 1),
(6, 250.0, 'Electricity bill', 2),
(1, 45.5, 'Groceries', 3),
(6, 120.0, 'Electricity bill', 4),
(2, 65.0, 'Taxi rides', 5),
(1, 82.75, 'Weekly groceries', 6),
(2, 32.5, 'Public transport', 7),
(6, 175.0, 'Electricity bill', 8),
(1, 58.9, 'Supermarket shopping', 9),
(2, 24.99, 'Bus and train tickets', 10),
(6, 210.0, 'Utility bill', 11),
(1, 89.0, 'Restaurant dinner', 12),
(1, 73.25, 'Weekly groceries', 13),
(2, 30.0, 'Taxi to work', 14),
(6, 250.0, 'Electricity bill', 15)) AS v(category,amount,description,idx)
 CROSS JOIN (VALUES
   (date_trunc('month',today)::date, extract(day from today)::integer),
   ((date_trunc('month',today) - interval '1 month')::date,
    (date_trunc('month',today)::date - (date_trunc('month',today) - interval '1 month')::date))
 ) AS m(month_start,available_days);
 INSERT INTO demo_reset_state VALUES (1,today) ON CONFLICT (id) DO UPDATE SET reset_day=excluded.reset_day;
END $demo$;
COMMIT;
