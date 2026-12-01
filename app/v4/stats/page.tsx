import { redirect } from "next/navigation";

export default function StatsRedirect() {
  redirect("/v4/colophon");
}
