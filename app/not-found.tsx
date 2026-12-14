import Link from 'next/link';
import { solutionsEn, wa } from '@/lib/content-en';

export default function NotFound() {
  return (
    <section className="wrap narrow">
      <h1>Page not found</h1>
      <p className="lead">The address may have changed. Try one of these pages:</p>
      <ul className="list">
        <li><Link href="/">Home</Link></li>
        {solutionsEn.map(solution => <li key={solution.slug}><Link href={`/${solution.slug}/`}>{solution.title}</Link></li>)}
        <li><Link href="/#pricing">Pricing plans</Link></li>
      </ul>
      <a className="btn" href={wa('Hi DiginIdea, I would like to discuss a project.')}>Ask us on WhatsApp</a>
    </section>
  );
}
