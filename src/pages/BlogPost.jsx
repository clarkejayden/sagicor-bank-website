import { Link, useParams, Navigate } from 'react-router-dom';
import { Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { getBlogPost, getRelatedPosts } from '../data/mockBlogPosts';
import { Badge } from '../components/ui/Badge';
import { PublicFooter } from '../components/layout/Footer';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) return <Navigate to="/blog" replace />;

  const related = getRelatedPosts(slug);

  return (
    <>
      <article className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Badge variant="default">{post.category}</Badge>
            <h1 className="font-serif text-3xl md:text-4xl mt-3 mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
              <span>By {post.author}</span>
              <span>{post.date}</span>
              <span>{post.readingTime} min read</span>
            </div>

            <img
              src={post.image}
              alt=""
              className="w-full h-64 md:h-80 object-cover rounded-xl mb-8"
              loading="lazy"
            />

            <div className="prose prose-lg max-w-none space-y-4 text-gray-700 leading-relaxed">
              {post.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t">
              <p className="text-sm font-medium mb-3 flex items-center gap-2">
                <Share2 size={16} aria-hidden="true" /> Share this article
              </p>
              <div className="flex gap-2">
                {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                  <button
                    key={i}
                    type="button"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border hover:bg-gray-50"
                    aria-label="Share on social media"
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside aria-label="Related articles">
            <h2 className="font-serif text-xl mb-4">Related Articles</h2>
            <div className="space-y-4">
              {related.map((rel) => (
                <Link key={rel.slug} to={`/blog/${rel.slug}`} className="block p-4 bg-white rounded-xl border hover:shadow-md transition-shadow">
                  <Badge variant="neutral">{rel.category}</Badge>
                  <h3 className="font-medium mt-2 text-sm hover:text-primary">{rel.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{rel.date}</p>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </article>
      <PublicFooter />
    </>
  );
}
