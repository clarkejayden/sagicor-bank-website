import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Building2, Home as HomeIcon, Car, CreditCard, TrendingUp,
  PiggyBank, Shield, Lock, Star, AlertTriangle, MapPin,
} from 'lucide-react';
import { PublicFooter, FdicBadge } from '../components/layout/Footer';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { mockBlogPosts } from '../data/mockBlogPosts';
import { Badge } from '../components/ui/Badge';

const quickAccess = [
  { icon: User, label: 'Personal Banking', path: '/' },
  { icon: Building2, label: 'Business Banking', path: '/services' },
  { icon: HomeIcon, label: 'Mortgages', path: '/calculators' },
  { icon: Car, label: 'Auto Loans', path: '/calculators' },
  { icon: CreditCard, label: 'Credit Cards', path: '/services' },
  { icon: TrendingUp, label: 'Investments', path: '/blog' },
];

const products = [
  {
    icon: PiggyBank,
    title: 'Savings Account',
    description: 'Grow your money with competitive interest rates and no monthly fees.',
    highlight: 'Up to 3.5% APY',
    path: '/services',
  },
  {
    icon: HomeIcon,
    title: 'Mortgage',
    description: 'Make homeownership a reality with flexible terms and expert guidance.',
    highlight: 'From 7.5% APR',
    path: '/calculators',
  },
  {
    icon: TrendingUp,
    title: 'Certificate of Deposit',
    description: 'Lock in guaranteed returns with terms from 6 months to 5 years.',
    highlight: 'Up to 5.0% APY',
    path: '/services',
  },
];

const calculators = [
  { title: 'Mortgage Calculator', path: '/calculators' },
  { title: 'Savings Goal Calculator', path: '/calculators' },
  { title: 'Loan Repayment Calculator', path: '/calculators' },
];

const team = [
  { name: 'Marcia Thompson', title: 'Chief Executive Officer', bio: '25+ years in Caribbean banking leadership.', img: 1 },
  { name: 'David Clarke', title: 'Head of Retail Banking', bio: 'Passionate about accessible financial services.', img: 5 },
  { name: 'Lisa Grant', title: 'Chief Security Officer', bio: 'Leading our commitment to customer data protection.', img: 9 },
];

function AnimatedSection({ children, className = '' }) {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative min-h-[500px] flex items-center" aria-label="Hero">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 122, 138, 0.75), rgba(26, 43, 60, 0.85)), url(https://picsum.photos/1400/600?grayscale)`,
          }}
          role="img"
          aria-label="Professional banking environment"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
          <motion.h1
            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            See Your Dreams Come True
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white/90 mb-8 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Banking with confidence — wherever life takes you.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/services/open-account" className="btn-primary">Open an Account</Link>
            <Link to="/login" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
              Login to Online Banking
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-white border-b border-gray-100 py-6" aria-label="Trust badges">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8">
          <FdicBadge />
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Lock size={20} className="text-primary" aria-hidden="true" />
            <span>256-bit SSL Secured</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Shield size={20} className="text-primary" aria-hidden="true" />
            <span>Regulated by Bank of Jamaica</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star size={20} className="text-accent" aria-hidden="true" />
            <span>BBB A+ Rating</span>
          </div>
        </div>
      </section>

      <section className="py-8 bg-bg-light" aria-label="Quick access">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {quickAccess.map(({ icon: Icon, label, path }) => (
              <Link
                key={label}
                to={path}
                className="flex flex-col items-center gap-2 min-w-[100px] p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow min-h-[44px]"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon size={24} className="text-primary" aria-hidden="true" />
                </div>
                <span className="text-xs text-center font-medium text-neutral-dark">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="font-serif text-3xl text-center mb-10">Featured Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map(({ icon: Icon, title, description, highlight, path }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon size={24} className="text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl mb-2">{title}</h3>
              <p className="text-gray-600 text-sm mb-3">{description}</p>
              <p className="text-secondary font-semibold mb-4">{highlight}</p>
              <Link to={path} className="text-primary font-medium text-sm hover:underline">Learn More →</Link>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-3xl text-center mb-10">Financial Calculators</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {calculators.map(({ title, path }) => (
              <Link key={title} to={path} className="card hover:shadow-md transition-shadow text-center group">
                <h3 className="font-serif text-lg group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-primary text-sm mt-2">Try it now →</p>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <div className="bg-amber-50 border-y border-amber-200 py-4" role="alert">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <AlertTriangle className="text-amber-600 flex-shrink-0" size={24} aria-hidden="true" />
          <p className="text-sm text-amber-900">
            <strong>Protect Yourself from Fraud</strong> — We will NEVER ask for your password.{' '}
            <Link to="/fraud-education" className="underline font-medium">Learn more</Link>
          </p>
        </div>
      </div>

      <AnimatedSection className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="font-serif text-3xl text-center mb-2">Find a Branch or ATM</h2>
        <p className="text-center text-gray-600 mb-6 flex items-center justify-center gap-2">
          <MapPin size={18} aria-hidden="true" /> Kingston, Jamaica
        </p>
        <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
          <iframe
            title="Branch and ATM locator map centered on Kingston, Jamaica"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-76.85%2C17.92%2C-76.73%2C18.02&layer=mapnik&marker=17.9714%2C-76.7936"
            className="w-full h-80"
            loading="lazy"
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-3xl text-center mb-10">Latest News &amp; Insights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {mockBlogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="card hover:shadow-md transition-shadow">
                <img src={post.image} alt="" className="w-full h-40 object-cover rounded-lg mb-4" loading="lazy" />
                <Badge variant="default">{post.category}</Badge>
                <h3 className="font-serif text-lg mt-2 mb-2">
                  <Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
                </h3>
                <p className="text-sm text-gray-600 mb-3">{post.excerpt}</p>
                <p className="text-xs text-gray-400 mb-3">{post.date}</p>
                <Link to={`/blog/${post.slug}`} className="text-primary text-sm font-medium hover:underline">Read More →</Link>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="font-serif text-3xl text-center mb-10">Our Leadership Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <img
                src={`https://i.pravatar.cc/150?img=${member.img}`}
                alt={`${member.name}, ${member.title}`}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                loading="lazy"
              />
              <h3 className="font-serif text-lg">{member.name}</h3>
              <p className="text-primary text-sm font-medium mb-2">{member.title}</p>
              <p className="text-sm text-gray-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <PublicFooter />
    </>
  );
}
