CREATE OR REPLACE FUNCTION public.sync_auth_user_to_public()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  user_role text;
  user_actif boolean;
BEGIN

  -- Suppression du profil
  IF TG_OP = 'DELETE' THEN
    DELETE FROM public.users
    WHERE id = OLD.id;

    RETURN OLD;
  END IF;

  -- Récupération du rôle
  user_role := COALESCE(
    NEW.raw_app_meta_data->>'role',
    'reader'
  );

  -- Récupération du statut actif
  user_actif := CASE
    WHEN lower(NEW.raw_app_meta_data->>'actif') IN ('true', 'false')
      THEN (NEW.raw_app_meta_data->>'actif')::boolean
    ELSE true
  END;

  -- Création ou mise à jour du profil
  INSERT INTO public.users (
    id,
    email,
    full_name,
    role,
    actif
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name'
    ),
    user_role,
    user_actif
  )
  ON CONFLICT (id)
  DO UPDATE SET
    email = EXCLUDED.email,
    role = EXCLUDED.role,
    actif = EXCLUDED.actif;

  RETURN NEW;

END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_changed ON auth.users;

CREATE TRIGGER on_auth_user_changed
AFTER INSERT OR UPDATE OR DELETE
ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.sync_auth_user_to_public();

REVOKE UPDATE ON public.users FROM authenticated;

GRANT UPDATE (full_name)
ON public.users
TO authenticated;



CREATE OR REPLACE VIEW public.public_users WITH (security_invoker = true) AS
SELECT
    id::uuid AS id,
    full_name,
    role,
    created_at
FROM public.users
WHERE actif = true;