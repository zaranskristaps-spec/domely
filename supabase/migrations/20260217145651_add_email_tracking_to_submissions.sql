/*
  # Add Email Tracking to Contact Submissions

  1. Changes
    - Add `email_sent` column to track successful email delivery
    - Add `email_sent_at` column to track when email was sent
    - Add `email_error` column to store any error messages
    
  2. Purpose
    - Track which submissions successfully sent notification emails
    - Identify failed email deliveries for manual follow-up
    - Store error details for debugging
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'email_sent'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN email_sent boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'email_sent_at'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN email_sent_at timestamptz;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'email_error'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN email_error text;
  END IF;
END $$;