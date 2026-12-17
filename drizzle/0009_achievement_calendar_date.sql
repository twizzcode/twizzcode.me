ALTER TABLE "achievement" ALTER COLUMN "date" TYPE date USING (
  CASE
    -- Legacy seeds only recorded a year.
    WHEN btrim("date") ~ '^[0-9]{4}$' THEN (btrim("date") || '-01-01')::date
    -- Use the last day of a range; the full PKMIT range remains in its description.
    ELSE regexp_replace(
      regexp_replace(btrim("date"), '^[0-9]{1,2}[[:space:]]*[-–—][[:space:]]*([0-9]{1,2}[[:space:]])', '\1'),
      '\mMaret\M', 'March', 'i'
    )::date
  END
);
