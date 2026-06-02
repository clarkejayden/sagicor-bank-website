import { Link } from 'react-router-dom';
import { mockBlogPosts } from '../data/mockBlogPosts';
import { Badge } from '../components/ui/Badge';
import { PublicFooter } from '../components/layout/Footer';

export default function Blog() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="font-serif text-3xl text-center mb-2">Financial Education Blog</h1>
        <p className="text-center text-gray-600 mb-10">Expert insights to help you make smarter financial decisions</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockBlogPosts.map((post) => (
            <article key={post.slug} className="card hover:shadow-md transition-shadow flex flex-col">
              <img
                src={post.image}
                alt=""
                className="w-full h-48 object-cover rounded-lg mb-4"
                loading="lazy"
              />
              <Badge variant="default">{post.category}</Badge>
              <h2 className="font-serif text-xl mt-2 mb-2">
                <Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
              </h2>
              <p className="text-sm text-gray-600 flex-1 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
