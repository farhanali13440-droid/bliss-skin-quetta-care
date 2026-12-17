CREATE TABLE public.join_button_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  button_name text NOT NULL,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  is_test boolean GENERATED ALWAYS AS (COALESCE(utm_source = 'test', false)) STORED,
  CONSTRAINT join_button_clicks_button_name_check CHECK (button_name IN ('header', 'hero', 'cards_section_end', 'doctor_section_end', 'sticky_mobile')),
  CONSTRAINT join_button_clicks_utm_source_len CHECK (utm_source IS NULL OR char_length(utm_source) BETWEEN 1 AND 150),
  CONSTRAINT join_button_clicks_utm_medium_len CHECK (utm_medium IS NULL OR char_length(utm_medium) BETWEEN 1 AND 150),
  CONSTRAINT join_button_clicks_utm_campaign_len CHECK (utm_campaign IS NULL OR char_length(utm_campaign) BETWEEN 1 AND 150),
  CONSTRAINT join_button_clicks_utm_content_len CHECK (utm_content IS NULL OR char_length(utm_content) BETWEEN 1 AND 150)
);

REVOKE ALL ON public.join_button_clicks FROM PUBLIC, anon, authenticated;
GRANT INSERT (button_name, utm_source, utm_medium, utm_campaign, utm_content) ON public.join_button_clicks TO anon, authenticated;
GRANT ALL ON public.join_button_clicks TO service_role;

ALTER TABLE public.join_button_clicks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can record a join click"
  ON public.join_button_clicks
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (button_name IN ('header', 'hero', 'cards_section_end', 'doctor_section_end', 'sticky_mobile'));

CREATE FUNCTION public.get_join_click_stats()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'total', (SELECT count(*) FROM public.join_button_clicks WHERE NOT is_test),
    'test_total', (SELECT count(*) FROM public.join_button_clicks WHERE is_test),
    'last_click_at', (SELECT max(created_at) FROM public.join_button_clicks WHERE NOT is_test),
    'by_button', (
      SELECT jsonb_agg(
        jsonb_build_object(
          'button_name', b.name,
          'clicks', (SELECT count(*) FROM public.join_button_clicks c WHERE c.button_name = b.name AND NOT c.is_test)
        ) ORDER BY b.ord
      )
      FROM unnest(ARRAY['header', 'hero', 'cards_section_end', 'doctor_section_end', 'sticky_mobile']) WITH ORDINALITY AS b(name, ord)
    ),
    'by_utm', (
      SELECT COALESCE(jsonb_agg(jsonb_build_object('utm_source', t.utm_source, 'utm_campaign', t.utm_campaign, 'clicks', t.clicks) ORDER BY t.clicks DESC, t.utm_source, t.utm_campaign), '[]'::jsonb)
      FROM (
        SELECT utm_source, utm_campaign, count(*) AS clicks
        FROM public.join_button_clicks
        WHERE NOT is_test AND (utm_source IS NOT NULL OR utm_campaign IS NOT NULL)
        GROUP BY utm_source, utm_campaign
        ORDER BY count(*) DESC
        LIMIT 100
      ) t
    )
  );
$$;

REVOKE EXECUTE ON FUNCTION public.get_join_click_stats() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_join_click_stats() TO anon, authenticated, service_role;