import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Factory, FileText, Ruler } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageShell } from '../components/MotionPrimitives';
import { ProductImage } from '../components/ProductImage';
import { PRODUCT_CATEGORIES } from '../data/companyData';

export function ProductCategoryPage() {
  const { categoryId } = useParams();
  const category = PRODUCT_CATEGORIES.find((item) => item.id === categoryId);

  if (!category) return <Navigate to="/products/" replace />;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products/' },
    { name: category.title, path: `/products/${category.id}/` },
  ];

  const ring =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E45532] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F7FB]';

  return (
    <PageShell>
      <SeoHead
        title={category.seoTitle ?? `${category.title} | J.D. Associates`}
        description={category.metaDescription ?? category.shortDescription}
        canonicalPath={`/products/${category.id}/`}
        breadcrumbs={breadcrumbs}
        faqs={category.faqs}
      />

      <main className="flex-1 bg-[#F2F7FB] pt-24 text-[#102A43] lg:pt-28">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <Link to="/products/" className={`mt-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#334E68] hover:text-[#102A43] ${ring}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all products
          </Link>

          <section className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="overflow-hidden rounded-2xl border border-[#102A43]/10 bg-white lg:col-span-7">
              <ProductImage categoryId={category.id} slug={category.slug} name={category.title} eager imageUrl={category.items[0]?.image} className="aspect-[4/3] lg:aspect-[16/11]" />
            </div>
            <div className="lg:col-span-5">
              <span className="rounded-full bg-[#075B91] px-3 py-1 text-xs font-bold text-[#E45532]">{category.code}</span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{category.h1 ?? category.title}</h1>
              <p className="mt-4 text-base leading-relaxed text-[#334E68]">{category.fullDescription}</p>
              <Link
                to={`/contact-us/?product=${encodeURIComponent(category.title)}`}
                className={`mt-7 inline-flex items-center gap-2 rounded-lg bg-[#075B91] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#064B79] ${ring}`}
              >
                Request a quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-white p-4 text-sm leading-relaxed text-[#334E68] ring-1 ring-[#102A43]/10">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#B5472A]" aria-hidden="true" />
                {category.drawingNote}
              </p>
            </div>
          </section>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <section className="rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold">What We Make</h2>
                <ul className="mt-4 space-y-3">
                  {category.items.map((item) => (
                    <li key={item.name} className="flex gap-3 text-sm leading-relaxed text-[#334E68]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E45532]" />
                      <span><strong>{item.name}</strong>{item.note ? ` - ${item.note}` : ''}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {category.processSteps && (
                <section className="rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold">How These Parts Are Made</h2>
                  <ol className="mt-4 space-y-3">
                    {category.processSteps.map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm leading-relaxed text-[#334E68]">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF5FA] text-xs font-bold text-[#075B91]">{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <section className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
                <h2 className="font-display text-lg font-bold">Materials and Finishes</h2>
                <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#334E68]">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#B5472A]" aria-hidden="true" />
                  {category.materialsNote}
                </p>
              </section>
              <section className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Factory className="h-5 w-5 text-[#B5472A]" aria-hidden="true" />
                  Where They Are Used
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.relevantIndustries.map((industry) => (
                    <li key={industry} className="rounded-full border border-[#102A43]/12 bg-[#F2F7FB] px-3 py-1.5 text-xs font-medium text-[#334E68]">{industry}</li>
                  ))}
                </ul>
              </section>
              {category.whyBuy && (
                <section className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
                  <h2 className="font-display text-lg font-bold">Why Buy From Us</h2>
                  <ul className="mt-4 space-y-2">
                    {category.whyBuy.map((reason) => (
                      <li key={reason} className="text-sm leading-relaxed text-[#334E68]">• {reason}</li>
                    ))}
                  </ul>
                </section>
              )}
              {category.quoteNote && (
                <section className="rounded-2xl bg-[#075B91] p-6 text-white">
                  <h2 className="font-display text-lg font-bold">What We Need for a Quote</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">{category.quoteNote}</p>
                </section>
              )}
            </aside>
          </div>

          {category.faqs && (
            <section className="mt-10 rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-8">
              <h2 className="mb-4 font-display text-xl font-bold">FAQs</h2>
              <FaqAccordion items={category.faqs} />
            </section>
          )}
        </div>
      </main>
    </PageShell>
  );
}
