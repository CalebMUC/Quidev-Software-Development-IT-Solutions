import { redirect } from "next/navigation"

export default function ClientPortalPage() {
  // In a real app, check authentication here
  redirect("/client-portal/login")
}
