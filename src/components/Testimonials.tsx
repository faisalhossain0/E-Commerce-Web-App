export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Loyal Customer',
      image: 'https://randomuser.me/api/portraits/women/32.jpg',
      rating: 5,
      comment: "I've been shopping with ShopEase for over a year now, and I'm consistently impressed by their product quality and customer service. The delivery is always on time, and returns are hassle-free!"
    },
    {
      name: 'Michael Chen',
      role: 'New Customer',
      image: 'https://randomuser.me/api/portraits/men/45.jpg',
      rating: 4.5,
      comment: "The variety of products available is amazing! I found exactly what I was looking for at a great price. The website is easy to navigate, and checkout was a breeze. Will definitely shop here again."
    },
    {
      name: 'Emily Rodriguez',
      role: 'Regular Shopper',
      image: 'https://randomuser.me/api/portraits/women/65.jpg',
      rating: 5,
      comment: "The customer support team went above and beyond to help me with a special order. The products are high quality, and the prices are competitive. ShopEase has become my go-to online store!"
    }
  ]

  const stats = [
    { value: '10K+', label: 'Happy Customers' },
    { value: '5K+', label: 'Products' },
    { value: '99%', label: 'Satisfaction Rate' },
    { value: '15+', label: 'Countries Served' }
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold mb-3">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Don't just take our word for it. Here's what our satisfied customers have to say about their shopping experience with us.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 relative hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-indigo-600 rounded-full p-3 shadow-lg">
                <i className="fas fa-quote-right text-white text-xl"></i>
              </div>
              <div className="pt-4">
                <div className="flex text-yellow-400 mb-4 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`fas ${i < Math.floor(testimonial.rating) ? 'fa-star' : i < testimonial.rating ? 'fa-star-half-alt' : 'fa-star text-gray-300'}`}></i>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 text-center italic">"{testimonial.comment}"</p>
                <div className="flex items-center justify-center">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-indigo-100 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">{stat.value}</div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}