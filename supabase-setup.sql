-- ================================================================
-- REVA BROW SHAPES — Complete Supabase Database Setup v2
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- ================================================================

-- 1. APPOINTMENTS
CREATE TABLE IF NOT EXISTS appointments (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  service       TEXT NOT NULL,
  service_price TEXT NOT NULL,
  date          DATE NOT NULL,
  time_slot     TEXT NOT NULL,
  notes         TEXT,
  status        TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS appointments_date_idx   ON appointments (date);
CREATE INDEX IF NOT EXISTS appointments_status_idx ON appointments (status);
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_appointments" ON appointments FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "auth_appointments"         ON appointments FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_insert_appointments"  ON appointments FOR INSERT TO anon WITH CHECK (true);

-- 2. SERVICES
CREATE TABLE IF NOT EXISTS services (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  price       TEXT NOT NULL,
  category    TEXT NOT NULL CHECK (category IN ('threading', 'waxing', 'specialty')),
  duration    TEXT DEFAULT '',
  description TEXT DEFAULT '',
  sort_order  INT DEFAULT 0,
  is_active   BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_services" ON services FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "auth_services"         ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_read_services"    ON services FOR SELECT TO anon USING (is_active = true);

-- 3. BUSINESS HOURS
CREATE TABLE IF NOT EXISTS business_hours (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_index  INT NOT NULL UNIQUE CHECK (day_index BETWEEN 0 AND 6),
  day_name   TEXT NOT NULL,
  open_time  TEXT NOT NULL DEFAULT '10:00',
  close_time TEXT NOT NULL DEFAULT '19:00',
  is_closed  BOOLEAN DEFAULT false
);
ALTER TABLE business_hours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_hours" ON business_hours FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "auth_hours"         ON business_hours FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_read_hours"    ON business_hours FOR SELECT TO anon USING (true);

-- 4. BUSINESS INFO
CREATE TABLE IF NOT EXISTS business_info (
  id                INT PRIMARY KEY DEFAULT 1,
  business_name     TEXT DEFAULT 'Reva Brow Shapes',
  phone             TEXT DEFAULT '(310) 970-9098',
  email             TEXT DEFAULT 'revathreading@gmail.com',
  address           TEXT DEFAULT '15218 Hawthorne Blvd',
  city              TEXT DEFAULT 'Lawndale',
  state             TEXT DEFAULT 'CA',
  zip               TEXT DEFAULT '90260',
  tagline           TEXT DEFAULT 'Brow studio + henna artistry',
  about_text        TEXT DEFAULT '',
  google_maps_embed TEXT DEFAULT '',
  CONSTRAINT single_row CHECK (id = 1)
);
ALTER TABLE business_info ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_info" ON business_info FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "auth_info"         ON business_info FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_read_info"    ON business_info FOR SELECT TO anon USING (true);

-- 5. BLOCKED DATES
CREATE TABLE IF NOT EXISTS blocked_dates (
  id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date   DATE NOT NULL UNIQUE,
  reason TEXT DEFAULT ''
);
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_blocked" ON blocked_dates FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "auth_blocked"         ON blocked_dates FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_read_blocked"    ON blocked_dates FOR SELECT TO anon USING (true);

-- ── SEED DATA ──────────────────────────────────────────────────
INSERT INTO business_info (id, business_name, phone, email, address, city, state, zip, tagline, about_text)
VALUES (1, 'Reva Brow Shapes', '(310) 970-9098', 'revathreading@gmail.com',
        '15218 Hawthorne Blvd', 'Lawndale', 'CA', '90260',
        'Brow studio + henna artistry',
        'Welcome to Reva Brow Shapes, a trusted beauty salon in Lawndale, CA.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO business_hours (day_index, day_name, open_time, close_time, is_closed) VALUES
  (0,'Sunday','11:00','18:00',false),(1,'Monday','10:00','19:00',false),
  (2,'Tuesday','10:00','19:00',false),(3,'Wednesday','10:00','19:00',false),
  (4,'Thursday','10:00','19:00',false),(5,'Friday','10:00','19:00',false),
  (6,'Saturday','10:00','19:00',false)
ON CONFLICT (day_index) DO NOTHING;

INSERT INTO services (name, price, category, duration, description, sort_order, is_active) VALUES
  ('Eyebrow Threading','$10','threading','15 min','',0,true),
  ('Upper Lip Threading','$7','threading','10 min','',1,true),
  ('Chin Threading','$7','threading','10 min','',2,true),
  ('Forehead Threading','$7','threading','10 min','',3,true),
  ('Side Burns Threading','$12','threading','15 min','',4,true),
  ('Full Face Threading','$35','threading','45 min','',5,true),
  ('Eyebrow Waxing','$12 & Up','waxing','15 min','',6,true),
  ('Upper Lip Waxing','$8 & Up','waxing','10 min','',7,true),
  ('Chin Waxing','$8 & Up','waxing','10 min','',8,true),
  ('Brazilian Wax','$50 & Up','waxing','45 min','',9,true),
  ('Full Leg Wax','$55 & Up','waxing','60 min','',10,true),
  ('Half Leg Wax','$35 & Up','waxing','30 min','',11,true),
  ('Full Arm Wax','$40 & Up','waxing','30 min','',12,true),
  ('Under Arm Wax','$18 & Up','waxing','20 min','',13,true),
  ('Eyebrow Tinting','$25','specialty','20 min','Lasts approx. 2 weeks',14,true),
  ('Henna Tattoo','$20-$350','specialty','','From simple to intricate designs',15,true),
  ('Microblading','$550','specialty','2-3 hrs','Semi-permanent brow enhancement',16,true),
  ('Ombre Brows','$550','specialty','2-3 hrs','Powdered brow effect',17,true),
  ('Facial','$60','specialty','60 min','Conventional facial service',18,true);

INSERT INTO appointments (name, email, phone, service, service_price, date, time_slot, status)
VALUES ('Jane Smith','jane@example.com','(310) 555-1234','Eyebrow Threading','$10',CURRENT_DATE,'10:00 AM','confirmed'),
       ('Maria Garcia','maria@example.com','(310) 555-5678','Microblading','$550',CURRENT_DATE+1,'2:00 PM','pending');

-- ================================================================
-- AFTER RUNNING THIS SQL:
-- 1. Go to Supabase Dashboard -> Authentication -> Users -> Add User
-- 2. Enter your admin email + password, click Create User
-- 3. In Authentication -> URL Configuration set:
--    Site URL:      http://localhost:3000
--    Redirect URLs: http://localhost:3000/auth/callback
-- 4. Copy .env.local.example to .env.local and fill in your keys
-- 5. Run: npm install && npm run dev
-- 6. Visit: http://localhost:3000/authenticate
-- ================================================================
