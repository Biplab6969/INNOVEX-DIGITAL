import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <section className="not-found wrap"><span>404 / NOT FOUND</span><h1>This page took<br /><em>a different route.</em></h1><p>The link may have moved, or the page may not exist yet.</p><Link href="/">Back to the homepage <ArrowUpRight size={16} /></Link></section>;
}
