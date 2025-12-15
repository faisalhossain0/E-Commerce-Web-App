export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export const getCart = (): CartItem[] => {
  if (typeof window === 'undefined') return []
  const cart = localStorage.getItem('cart')
  return cart ? JSON.parse(cart) : []
}

export const saveCart = (cart: CartItem[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('cart', JSON.stringify(cart))
}

export const addToCart = (product: Omit<CartItem, 'quantity'>, quantity: number = 1): void => {
  const cart = getCart()
  const existingItemIndex = cart.findIndex(item => item.id === product.id)
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity
  } else {
    cart.push({ ...product, quantity })
  }
  
  saveCart(cart)
}

export const removeFromCart = (productId: string): void => {
  const cart = getCart()
  const updatedCart = cart.filter(item => item.id !== productId)
  saveCart(updatedCart)
}

export const updateCartQuantity = (productId: string, quantity: number): void => {
  const cart = getCart()
  const itemIndex = cart.findIndex(item => item.id === productId)
  
  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.splice(itemIndex, 1)
    } else {
      cart[itemIndex].quantity = quantity
    }
    saveCart(cart)
  }
}

export const getCartCount = (): number => {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}

export const getCartTotal = (): number => {
  const cart = getCart()
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
}