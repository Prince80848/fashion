import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext();

// All products data - single source of truth
import pinkFloralDress from '../assets/pink-floral-dress.png';
import blackCropTop from '../assets/black-crop-top.png';
import whiteMiniDress from '../assets/white-mini-dress.png';
import beigeCoordSet from '../assets/beige-coord-set.png';
import redPartyDress from '../assets/red-party-dress.png';
import blueDenimJacket from '../assets/blue-denim-jacket.png';
import greenMaxiDress from '../assets/green-maxi-dress.png';
import lavenderTop from '../assets/lavender-top.png';
import yellowSundress from '../assets/yellow-sundress.png';
import navyBlazer from '../assets/navy-blazer.png';
import floralMaxiSkirt from '../assets/floral-maxi-skirt.png';
import maroonEveningGown from '../assets/maroon-evening-gown.png';
import peachRuffleDress from '../assets/peach-ruffle-dress.png';
import oliveJumpsuit from '../assets/olive-jumpsuit.png';

export const allProducts = [
  { id: 1, name: 'Pink Floral Dress', price: 699, originalPrice: 1299, image: pinkFloralDress, category: 'Dresses', tag: 'Bestseller' },
  { id: 2, name: 'Black Crop Top', price: 499, originalPrice: 899, image: blackCropTop, category: 'Tops', tag: null },
  { id: 3, name: 'White Mini Dress', price: 899, originalPrice: 1499, image: whiteMiniDress, category: 'Dresses', tag: 'New' },
  { id: 4, name: 'Beige Co-ord Set', price: 1199, originalPrice: 1999, image: beigeCoordSet, category: 'Co-ords', tag: null },
  { id: 5, name: 'Red Party Dress', price: 1499, originalPrice: 2499, image: redPartyDress, category: 'Dresses', tag: 'Trending' },
  { id: 6, name: 'Blue Denim Jacket', price: 999, originalPrice: 1699, image: blueDenimJacket, category: 'Jackets', tag: null },
  { id: 7, name: 'Green Maxi Dress', price: 1299, originalPrice: 2199, image: greenMaxiDress, category: 'Dresses', tag: 'Hot' },
  { id: 8, name: 'Lavender Puff Top', price: 599, originalPrice: 999, image: lavenderTop, category: 'Tops', tag: null },
  { id: 9, name: 'Yellow Sundress', price: 799, originalPrice: 1399, image: yellowSundress, category: 'Dresses', tag: 'New' },
  { id: 10, name: 'Navy Blazer', price: 1399, originalPrice: 2299, image: navyBlazer, category: 'Jackets', tag: 'Trending' },
  { id: 11, name: 'Floral Maxi Skirt', price: 849, originalPrice: 1499, image: floralMaxiSkirt, category: 'Bottoms', tag: null },
  { id: 12, name: 'Maroon Evening Gown', price: 2499, originalPrice: 4999, image: maroonEveningGown, category: 'Dresses', tag: 'Premium' },
  { id: 13, name: 'Peach Ruffle Dress', price: 949, originalPrice: 1699, image: peachRuffleDress, category: 'Dresses', tag: 'Sale' },
  { id: 14, name: 'Olive Jumpsuit', price: 1099, originalPrice: 1899, image: oliveJumpsuit, category: 'Co-ords', tag: 'New' },
  { id: 15, name: 'Classic Black Dress', price: 1099, originalPrice: 1899, image: blackCropTop, category: 'Dresses', tag: null },
  { id: 16, name: 'Summer White Top', price: 449, originalPrice: 799, image: whiteMiniDress, category: 'Tops', tag: 'Sale' },
  { id: 17, name: 'Elegant Beige Blazer', price: 1599, originalPrice: 2699, image: beigeCoordSet, category: 'Jackets', tag: null },
  { id: 18, name: 'Rose Pink Midi', price: 1149, originalPrice: 1999, image: pinkFloralDress, category: 'Dresses', tag: 'Bestseller' },
  { id: 19, name: 'Emerald Party Dress', price: 1799, originalPrice: 2999, image: greenMaxiDress, category: 'Dresses', tag: 'Hot' },
  { id: 20, name: 'Lavender Crop Set', price: 899, originalPrice: 1599, image: lavenderTop, category: 'Co-ords', tag: null },
];

export function AppProvider({ children }) {
  // Auth state
  const [user, setUser] = useState(null);

  // Cart state
  const [cartItems, setCartItems] = useState([]);

  // Wishlist state
  const [wishlist, setWishlist] = useState(new Set());

  // Auth functions
  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const signup = useCallback((userData) => {
    setUser(userData);
  }, []);

  // Cart functions
  const addToCart = useCallback((product, size = 'M', color = 'Default', qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        size,
        color,
        qty,
      }];
    });
  }, []);

  const removeFromCart = useCallback((id, size, color) => {
    setCartItems(prev => prev.filter(item =>
      !(item.id === id && item.size === size && item.color === color)
    ));
  }, []);

  const updateCartQty = useCallback((id, size, color, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.size === size && item.color === color) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Wishlist functions
  const toggleWishlist = useCallback((productId) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback((productId) => {
    return wishlist.has(productId);
  }, [wishlist]);

  const wishlistCount = wishlist.size;

  // Get product by ID
  const getProduct = useCallback((id) => {
    return allProducts.find(p => p.id === Number(id));
  }, []);

  const value = {
    // Auth
    user,
    login,
    logout,
    signup,
    // Cart
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    cartCount,
    // Wishlist
    wishlist,
    toggleWishlist,
    isWishlisted,
    wishlistCount,
    // Products
    allProducts,
    getProduct,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
