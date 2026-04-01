-- ============================================================
-- School Management Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

CREATE TABLE IF NOT EXISTS schools (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255)  NOT NULL,
  address     VARCHAR(500)  NOT NULL,
  latitude    FLOAT         NOT NULL,
  longitude   FLOAT         NOT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample Data (optional)
INSERT INTO schools (name, address, latitude, longitude) VALUES
  ('Delhi Public School', 'Mathura Road, New Delhi, Delhi 110003', 28.5355, 77.2510),
  ('Kendriya Vidyalaya', 'Sector 8, R.K. Puram, New Delhi, Delhi 110022', 28.5673, 77.1884),
  ('Modern School', 'Barakhamba Road, New Delhi, Delhi 110001', 28.6296, 77.2218),
  ('St. Columba School', 'Ashok Place, New Delhi, Delhi 110001', 28.6366, 77.2083),
  ('Springdales School', 'Pusa Road, New Delhi, Delhi 110060', 28.6396, 77.1530);
