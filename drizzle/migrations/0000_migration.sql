CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  category text NOT NULL,
  preferred_time text,
  message text,
  source text NOT NULL DEFAULT 'contact_form',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;