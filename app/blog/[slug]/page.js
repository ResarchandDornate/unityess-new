import { notFound } from "next/navigation";
import "../kc.css";
import { getAllPosts, getPostBySlug } from "../blogPosts";
import SidebarLeadForm from "../SidebarLeadForm";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: [post.keyword, ...(post.secondaryKeywords || []), "unityess", "bess"],
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.date,
      url: `https://unityess.ai/blog/${post.slug}/`,
      images: post.coverImage ? [{ url: post.coverImage, alt: post.coverAlt || post.title }] : undefined,
    },
  };
}

function ArticleBlock({ block }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) =>
            typeof item === "string" && item.includes("<") ? (
              <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
            ) : (
              <li key={i}>{item}</li>
            )
          )}
        </ul>
      );
    case "table":
      return (
        <div className="kc-table-wrap">
          <table className="kc-table">
            <thead>
              <tr>
                {block.headers.map((header, i) =>
                  typeof header === "string" && header.includes("<") ? (
                    <th key={i} dangerouslySetInnerHTML={{ __html: header }} />
                  ) : (
                    <th key={i}>{header}</th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) =>
                    typeof cell === "string" && cell.includes("<") ? (
                      <td key={j} dangerouslySetInnerHTML={{ __html: cell }} />
                    ) : (
                      <td key={j}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure className="kc-figure">
          <img src={block.src} alt={block.alt} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "p":
    default:
      return block.html ? (
        <p dangerouslySetInnerHTML={{ __html: block.html }} />
      ) : (
        <p>{block.text}</p>
      );
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const liveUrl = `https://unityess.ai/blog/${post.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    image: post.coverImage ? `https://unityess.ai${post.coverImage}` : undefined,
    author: {
      "@type": "Organization",
      name: "UnityESS Engineering Team",
      url: "https://unityess.ai",
    },
    publisher: {
      "@type": "Organization",
      name: "UnityESS",
      url: "https://unityess.ai",
    },
    mainEntityOfPage: liveUrl,
  };

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null;

  return (
    <div className="kc">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <main className="wrap kc-article">
        <div className="kc-breadcrumb">
          <a href="/">Home</a> <span className="sep">/</span> <a href="/blog">Blog</a> <span className="sep">/</span> {post.category}
        </div>

        <div className="kc-layout">
          <div className="kc-main">
            <div className="kc-post-head">
              {/* the banner graphic already shows the title visually — keep a real,
                  visually-hidden H1 so the page still has a proper heading for
                  accessibility and search engines */}
              <div className="kc-eyebrow kc-sr-only">{post.category}</div>
              <h1 className="kc-sr-only">{post.title}</h1>
              <div className="kc-post-meta">
                <span>{post.dateLabel}</span>
                <span className="dot"></span>
                <span>{post.readTime}</span>
              </div>
            </div>

            {post.bannerImage && (
              <div className="kc-banner">
                <img src={post.bannerImage} alt={post.bannerAlt || post.title} />
              </div>
            )}

            <article className="kc-prose">
              {post.body.map((block, i) => (
                <ArticleBlock block={block} key={i} />
              ))}

              <div className="kc-inline-cta">
                <p>{post.ctaText || "Talk to our engineering team about your BESS project."}</p>
                <a className="kc-btn" href={post.ctaHref || "/contact"} data-hot>{post.ctaLabel || "Contact Engineering"}</a>
              </div>
            </article>

            <div className="kc-back">
              <a href="/blog" data-hot>&larr; Back to all articles</a>
            </div>
          </div>

          <aside className="kc-sidebar">
            <SidebarLeadForm />
            {post.sidebarAds?.length > 0 && (
              <div className="kc-ad-list">
                {post.sidebarAds.map((ad, i) => (
                  <a className="kc-ad" href={ad.href} key={i} data-hot>
                    <img src={ad.src} alt={ad.alt} />
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
