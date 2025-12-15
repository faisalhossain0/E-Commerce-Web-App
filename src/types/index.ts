export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  discount?: number
  badge?: string
  description: string
  inStock: boolean
  freeShipping: boolean
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
}

export interface WishlistItem {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  addedDate: string
  inStock: boolean
}

export interface Category {
  name: string
  icon: string
  description: string
  color: string
  iconColor: string
  hoverColor: string
  link: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  phone?: string
  address?: Address
  orders: Order[]
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
  shippingAddress: Address
  paymentMethod: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
  helpful: number
}

export interface FilterOptions {
  category?: string
  priceRange?: [number, number]
  rating?: number
  inStock?: boolean
  freeShipping?: boolean
  sortBy?: 'price-low' | 'price-high' | 'rating' | 'newest'
}