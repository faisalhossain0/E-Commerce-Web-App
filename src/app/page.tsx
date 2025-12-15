import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import TrendingProducts from '@/components/TrendingProducts'
import FlashSale from '@/components/FlashSale'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'
import BackToTop from '@/components/BackToTop'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Categories />
      <TrendingProducts />
      <FlashSale />
      <Testimonials />
      <Newsletter />
      <Footer />
      <ChatWidget />
      <BackToTop />
    </main>
  )
}