import { createClient } from "@/utils/supabase/server";

export default async function Dummy() {
  const supabase = await createClient();
  const { data: instruments } = await supabase.from("dummy").select();
  console.log("instruments", instruments);
  return <pre>{JSON.stringify(instruments, null, 2)}</pre>;
}
