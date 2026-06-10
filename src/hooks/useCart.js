import { useContext } from 'react'
import { CartContext } from '../constext/cart'

export function useCart () {
  const cart = useContext(CartContext)

  if (cart === undefined) {
    // si la parte de la aplicacion no esta envuelta en el provider
    throw new Error('useCart must be used within a CartProvider')
  }

  return cart
}
