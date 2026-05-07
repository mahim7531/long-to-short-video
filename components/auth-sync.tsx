import { syncUser } from "@/lib/user-sync";

export async function AuthSync() {
  await syncUser();
  return null;
}
