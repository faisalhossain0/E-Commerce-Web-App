import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

const blogPost = {
  title: '10 Must-Have Tech Gadgets for 2024',
  content: `
    <p>Technology continues to evolve at a rapid pace, and 2024 has brought us some incredible innovations that are changing the way we live, work, and play. From smart home devices to cutting-edge wearables, here are the top 10 tech gadgets you should consider adding to your collection this year.</p>

    <h2>1. Smart Home Hub with AI Integration</h2>
    <p>The latest smart home hubs now feature advanced AI that learns your daily routines and automatically adjusts your home environment. These devices can control lighting, temperature, security systems, and more with unprecedented intelligence.</p>

    <h2>2. Next-Generation Wireless Earbuds</h2>
    <p>With improved noise cancellation, longer battery life, and crystal-clear audio quality, the newest wireless earbuds are perfect for music lovers and professionals alike. Many now feature health monitoring capabilities too.</p>

    <h2>3. Foldable Smartphone Technology</h2>
    <p>Foldable phones have matured significantly, offering larger screens in compact form factors. The latest models feature improved durability and seamless app experiences across different screen configurations.</p>

    <h2>4. Advanced Fitness Trackers</h2>
    <p>Modern fitness trackers go beyond step counting, offering comprehensive health monitoring including sleep analysis, stress tracking, and even blood oxygen levels. They're becoming essential tools for health-conscious individuals.</p>

    <h2>5. Portable Power Stations</h2>
    <p>With remote work becoming more common, portable power stations provide reliable energy for laptops, phones, and other devices anywhere you go. Solar charging capabilities make them even more versatile.</p>
  `,
  author: 'Sarah Johnson',
  date: '2024-01-15',
  category: 'Technology',
  readTime: '5 min read',
  image: '/api/placeholder/800/400',
  tags: ['Technology', 'Gadgets', '2024', 'Innovation']
}

const relatedPosts = [
  { title: 'Fashion Trends: Spring Collection Guide', slug: 'fashion-trends-spring-2024', image: '/api/placeholder/300/200' },
  { title: 'Home Decor Ideas on a Budget', slug: 'home-decor-budget-ideas', image: '/api/placeholder/300/200' },
  { title: 'Sustainable Shopping Guide', slug: 'sustainable-shopping-guide', image: '/api/placeholder/300/200' }
]

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <article className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Link href="/blog" className="text-blue-600 hover:underline">
                ← Back to Blog
              </Link>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {blogPost.category}
              </span>
              <span className="text-gray-500 text-sm">{blogPost.readTime}</span>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{blogPost.title}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">{blogPost.author}</p>
                  <p className="text-gray-500 text-sm">{blogPost.date}</p>
                </div>
              </div>
            </div>
            
            <div className="aspect-video mb-8">
              <img 
                src={blogPost.image} 
                alt={blogPost.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
            />
            
            {/* Tags */}
            <div className="mt-8 pt-8 border-t">
              <h3 className="font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blogPost.tags.map(tag => (
                  <span 
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-8 pt-8 border-t">
              <h3 className="font-semibold mb-4">Share this article</h3>
              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fab fa-facebook mr-2"></i>
                  Facebook
                </button>
                <button className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors">
                  <i className="fab fa-twitter mr-2"></i>
                  Twitter
                </button>
                <button className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors">
                  <i className="fab fa-linkedin mr-2"></i>
                  LinkedIn
                </button>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map(post => (
                <Link 
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <div className="aspect-video mb-3">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover rounded-lg group-hover:opacity-90 transition-opacity"
                    />
                  </div>
                  <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}