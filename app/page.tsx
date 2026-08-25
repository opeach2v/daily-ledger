import { createClient } from "@/lib/supabase/server";
import LoginPage from "./(beforeLogin)/login/page";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <LoginPage />;
}
