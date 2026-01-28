import React from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

function SplashScreen() {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #ffffff, #f3f4f6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '2rem'
      }}>
        <div style={{
          margin: '0 auto 1.5rem',
          height: '5rem',
          width: '5rem',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          {/* Shopping Cart Icon */}
          <div style={{
            position: 'relative',
            width: '2.5rem',
            height: '2rem'
          }}>
            {/* Cart Body */}
            <div style={{
              position: 'absolute',
              top: '0.5rem',
              left: '0.25rem',
              width: '1.5rem',
              height: '1rem',
              border: '2px solid white',
              borderBottom: 'none',
              borderRadius: '0.25rem 0.25rem 0 0'
            }}></div>
            {/* Cart Handle */}
            <div style={{
              position: 'absolute',
              top: '0.25rem',
              left: '0',
              width: '0.5rem',
              height: '0.5rem',
              border: '2px solid white',
              borderRight: 'none',
              borderRadius: '0.25rem 0 0 0.25rem'
            }}></div>
            {/* Cart Wheels */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0.5rem',
              width: '0.25rem',
              height: '0.25rem',
              backgroundColor: 'white',
              borderRadius: '50%'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '0.5rem',
              width: '0.25rem',
              height: '0.25rem',
              backgroundColor: 'white',
              borderRadius: '50%'
            }}></div>
            {/* Items in cart */}
            <div style={{
              position: 'absolute',
              top: '0.75rem',
              left: '0.5rem',
              width: '0.5rem',
              height: '0.25rem',
              backgroundColor: 'white',
              borderRadius: '0.125rem'
            }}></div>
            <div style={{
              position: 'absolute',
              top: '0.6rem',
              left: '0.75rem',
              width: '0.5rem',
              height: '0.25rem',
              backgroundColor: 'white',
              borderRadius: '0.125rem'
            }}></div>
          </div>
        </div>

        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '800',
          letterSpacing: '-0.025em',
          margin: '0 0 0.75rem 0',
          color: '#111827'
        }}>Shop Stack</h1>
        
        <p style={{
          margin: '0.75rem 0',
          color: '#6b7280',
          fontSize: '1rem'
        }}>Your modern shopping experience, coming soon.</p>
        
        <div style={{ marginTop: '2rem' }}>
          <button 
            onClick={() => navigate('/login')}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#000000',
              color: 'white',
              borderRadius: '0.5rem',
              fontWeight: '600',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#374151'}
            onMouseOut={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#000000'}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = React.useState(false);
  const [formData, setFormData] = React.useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = React.useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (isSignUp && formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call with proper validation
    setTimeout(() => {
      setIsLoading(false);
      
      if (isSignUp) {
        // For demo purposes, store user data in localStorage
        const userData = {
          email: formData.email,
          password: formData.password,
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('userAccount', JSON.stringify(userData));
        alert(`Welcome to Shop Stack! Account created for ${formData.email}`);
        // Reset form
        setFormData({ email: '', password: '', confirmPassword: '' });
        setIsSignUp(false);
        navigate('/home');
      } else {
        // Check if user exists and password is correct
        const storedUser = localStorage.getItem('userAccount');
        
        if (!storedUser) {
          alert('No account found with this email. Please sign up first.');
          return;
        }
        
        const userData = JSON.parse(storedUser);
        
        if (userData.email !== formData.email) {
          alert('No account found with this email. Please check your email or sign up.');
          return;
        }
        
        if (userData.password !== formData.password) {
          alert('Incorrect password. Please try again.');
          return;
        }
        
        // Successful login
        alert(`Welcome back! Signed in as ${formData.email}`);
        // Reset form
        setFormData({ email: '', password: '', confirmPassword: '' });
        navigate('/home');
      }
    }, 1500);
  };
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #ffffff, #f3f4f6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '28rem',
        width: '100%',
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        padding: '2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            margin: '0 auto 1rem',
            height: '4rem',
            width: '4rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            {/* Shopping Cart Icon */}
            <div style={{
              position: 'relative',
              width: '2rem',
              height: '1.5rem'
            }}>
              {/* Cart Body */}
              <div style={{
                position: 'absolute',
                top: '0.4rem',
                left: '0.2rem',
                width: '1.2rem',
                height: '0.8rem',
                border: '2px solid white',
                borderBottom: 'none',
                borderRadius: '0.2rem 0.2rem 0 0'
              }}></div>
              {/* Cart Handle */}
              <div style={{
                position: 'absolute',
                top: '0.2rem',
                left: '0',
                width: '0.4rem',
                height: '0.4rem',
                border: '2px solid white',
                borderRight: 'none',
                borderRadius: '0.2rem 0 0 0.2rem'
              }}></div>
              {/* Cart Wheels */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0.4rem',
                width: '0.2rem',
                height: '0.2rem',
                backgroundColor: 'white',
                borderRadius: '50%'
              }}></div>
              <div style={{
                position: 'absolute',
                bottom: '0',
                right: '0.4rem',
                width: '0.2rem',
                height: '0.2rem',
                backgroundColor: 'white',
                borderRadius: '50%'
              }}></div>
            </div>
          </div>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            margin: '0 0 0.5rem 0'
          }}>{isSignUp ? 'Join Shop Stack' : 'Welcome to Shop Stack'}</h1>
          <p style={{
            color: '#6b7280',
            margin: '0',
            fontSize: '0.875rem'
          }}>{isSignUp ? 'Create your account to get started' : 'Choose your option to get started'}</p>
        </div>

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <input 
              type="email" 
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = '#3b82f6'}
              onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = '#e5e7eb'}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <input 
              type="password" 
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
              minLength={6}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = '#3b82f6'}
              onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = '#e5e7eb'}
            />
          </div>

          {isSignUp && (
            <div style={{ marginBottom: '1rem' }}>
              <input 
                type="password" 
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                minLength={6}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              backgroundColor: isLoading ? '#9ca3af' : '#000000',
              color: 'white',
              borderRadius: '0.5rem',
              fontWeight: '600',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s',
              marginBottom: '0.75rem'
            }}
            onMouseOver={(e) => {
              if (!isLoading) {
                (e.target as HTMLButtonElement).style.backgroundColor = '#374151';
              }
            }}
            onMouseOut={(e) => {
              if (!isLoading) {
                (e.target as HTMLButtonElement).style.backgroundColor = '#000000';
              }
            }}
          >
            {isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        {/* Toggle between Sign In and Sign Up */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            style={{
              color: '#3b82f6',
              fontSize: '0.875rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
  
  // Initialize cart and wishlist from localStorage
  const [cartItems, setCartItems] = React.useState<{[key: number]: number}>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : {};
  });
  const [wishlist, setWishlist] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [quantity, setQuantity] = React.useState(1);
  const [showAllReviews, setShowAllReviews] = React.useState(false);
  const [showCartNotification, setShowCartNotification] = React.useState(false);
  const [notificationProduct, setNotificationProduct] = React.useState<string>('');

  const product = products.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '1.5rem'
      }}>
        Product not found
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('userAccount');
    navigate('/');
  };

  // Calculate total cart count
  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const addToCart = (productId: number, productName: string) => {
    setCartItems(prev => {
      const newCartItems = {
        ...prev,
        [productId]: (prev[productId] || 0) + 1
      };
      localStorage.setItem('cartItems', JSON.stringify(newCartItems));
      return newCartItems;
    });
    
    // Show notification
    setNotificationProduct(productName);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Cart Notification */}
      {showCartNotification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <span style={{ fontSize: '1.2rem' }}>✅</span>
          <span style={{ fontWeight: '600' }}>
            Added {quantity} {product.name}(s) to cart!
          </span>
        </div>
      )}
      
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        color: '#1a1a1a',
        padding: '1rem 0',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <button 
              onClick={() => navigate('/home')}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#666',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'rgba(0,0,0,0.1)';
                target.style.color = '#000';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'none';
                target.style.color = '#666';
              }}
            >
              ← Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}>
                🛍️
              </div>
              <div style={{ 
                fontSize: '1.8rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Cart Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/cart')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              🛒
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              color: '#888888',
              fontSize: '1.2rem',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/wishlist')}
            >
              {wishlist.length > 0 ? '❤️' : '♡'}
              {wishlist.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </div>
              )}
            </div>

            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}>
                👤
              </div>
              <div>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em'
                }}>
                  {userData.email?.split('@')[0] || 'User'}
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Product Details Content */}
      <div style={{
        maxWidth: '1400px',
        margin: '3rem auto',
        padding: '0 2rem'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '3rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.3)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start'
          }}>
            {/* Product Image */}
            <div style={{
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: '700',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
                zIndex: 2
              }}>
                {product.discount} OFF
              </div>
              
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                borderRadius: '20px',
                padding: '2rem',
                marginBottom: '1rem',
                filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '400px',
                    objectFit: 'contain',
                    borderRadius: '12px'
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '📱';
                    target.parentElement!.style.fontSize = '8rem';
                  }}
                />
              </div>
            </div>

            {/* Product Information */}
            <div>
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: '#1a1a1a',
                marginBottom: '1rem',
                lineHeight: '1.2'
              }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '0.25rem'
                }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{
                      color: i < Math.floor(product.rating) ? '#fbbf24' : '#e5e7eb',
                      fontSize: '1.2rem'
                    }}>⭐</span>
                  ))}
                </div>
                <span style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  fontWeight: '500'
                }}>
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div style={{
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: '800', 
                  color: '#1a1a1a'
                }}>
                  {product.price}
                </span>
                <span style={{ 
                  fontSize: '1.2rem', 
                  color: '#9ca3af', 
                  textDecoration: 'line-through',
                  fontWeight: '500'
                }}>
                  {product.originalPrice}
                </span>
              </div>

              {/* Category */}
              <div style={{
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{
                  padding: '0.75rem 1.5rem',
                  background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                  borderRadius: '12px',
                  color: '#6b7280',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>
                  {product.category}
                </span>
              </div>

              {/* Quantity Selector */}
              <div style={{
                marginBottom: '2rem'
              }}>
                <label style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  Quantity:
                </label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      border: '2px solid #e5e7eb',
                      background: 'white',
                      cursor: 'pointer',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    -
                  </button>
                  <span style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    minWidth: '2rem',
                    textAlign: 'center'
                  }}>
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      border: '2px solid #e5e7eb',
                      background: 'white',
                      cursor: 'pointer',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <button 
                  onClick={() => addToCart(product.id, product.name)}
                  style={{
                    flex: 1,
                    padding: '1.2rem 2rem',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                  }}
                >
                  🛒 Add to Cart
                </button>

                <button 
                  onClick={() => toggleWishlist(product.id)}
                  style={{
                    padding: '1.2rem',
                    background: wishlist.includes(product.id) 
                      ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                      : 'rgba(255,255,255,0.9)',
                    color: wishlist.includes(product.id) ? 'white' : '#888888',
                    border: wishlist.includes(product.id) ? 'none' : '2px solid #888888',
                    borderRadius: '16px',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: wishlist.includes(product.id) 
                      ? '0 8px 25px rgba(102, 126, 234, 0.4)'
                      : '0 4px 15px rgba(0,0,0,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '60px'
                  }}
                >
                  {wishlist.includes(product.id) ? '❤️' : '♡'}
                </button>
              </div>

              {/* Product Description */}
              {product.description && (
                <div style={{
                  background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                  borderRadius: '16px',
                  padding: '2rem',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                  }}>
                    Product Description
                  </h3>
                  <p style={{
                    color: '#4b5563',
                    fontSize: '1rem',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {product.description}
                  </p>
                </div>
              )}

              {/* Product Specifications */}
              {product.specifications && (
                <div style={{
                  background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                  borderRadius: '16px',
                  padding: '2rem',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                  }}>
                    Specifications
                  </h3>
                  <div style={{
                    display: 'grid',
                    gap: '0.75rem'
                  }}>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.5rem 0',
                        borderBottom: '1px solid rgba(0,0,0,0.1)'
                      }}>
                        <span style={{
                          fontWeight: '600',
                          color: '#374151',
                          fontSize: '0.95rem'
                        }}>
                          {key}:
                        </span>
                        <span style={{
                          color: '#6b7280',
                          fontSize: '0.95rem',
                          textAlign: 'right',
                          maxWidth: '60%'
                        }}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Product Features */}
              {product.features && (
                <div style={{
                  background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                  borderRadius: '16px',
                  padding: '2rem',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    marginBottom: '1rem'
                  }}>
                    Key Features
                  </h3>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0
                  }}>
                    {product.features.map((feature, index) => (
                      <li key={index} style={{
                        padding: '0.5rem 0',
                        color: '#4b5563',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        ✅ {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* General Features */}
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                borderRadius: '16px',
                padding: '2rem',
                marginBottom: '2rem'
              }}>
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: '700',
                  color: '#1a1a1a',
                  marginBottom: '1rem'
                }}>
                  Shop Stack Benefits
                </h3>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  <li style={{
                    padding: '0.5rem 0',
                    color: '#4b5563',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    ✅ Premium quality materials
                  </li>
                  <li style={{
                    padding: '0.5rem 0',
                    color: '#4b5563',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    ✅ 1-year warranty included
                  </li>
                  <li style={{
                    padding: '0.5rem 0',
                    color: '#4b5563',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    ✅ Free shipping on orders above ₹999
                  </li>
                  <li style={{
                    padding: '0.5rem 0',
                    color: '#4b5563',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    ✅ Easy returns within 30 days
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '3rem',
            marginTop: '2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            border: '1px solid rgba(255,255,255,0.3)'
          }}>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#1a1a1a',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              Customer Reviews
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {/* Sample Reviews */}
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                borderRadius: '16px',
                padding: '1.5rem',
                border: '1px solid rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    A
                  </div>
                  <div>
                    <div style={{
                      fontWeight: '600',
                      color: '#1a1a1a',
                      fontSize: '0.95rem'
                    }}>
                      Alex Kumar
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '0.25rem',
                      marginTop: '0.25rem'
                    }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{
                          color: '#fbbf24',
                          fontSize: '0.9rem'
                        }}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p style={{
                  color: '#4b5563',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  "Excellent product! The quality is outstanding and delivery was super fast. Highly recommended!"
                </p>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                borderRadius: '16px',
                padding: '1.5rem',
                border: '1px solid rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    S
                  </div>
                  <div>
                    <div style={{
                      fontWeight: '600',
                      color: '#1a1a1a',
                      fontSize: '0.95rem'
                    }}>
                      Sarah Patel
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '0.25rem',
                      marginTop: '0.25rem'
                    }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{
                          color: '#fbbf24',
                          fontSize: '0.9rem'
                        }}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p style={{
                  color: '#4b5563',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  "Perfect! Exactly as described. Great value for money and the customer service was amazing."
                </p>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                borderRadius: '16px',
                padding: '1.5rem',
                border: '1px solid rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    R
                  </div>
                  <div>
                    <div style={{
                      fontWeight: '600',
                      color: '#1a1a1a',
                      fontSize: '0.95rem'
                    }}>
                      Rahul Singh
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '0.25rem',
                      marginTop: '0.25rem'
                    }}>
                      {[...Array(4)].map((_, i) => (
                        <span key={i} style={{
                          color: '#fbbf24',
                          fontSize: '0.9rem'
                        }}>⭐</span>
                      ))}
                      <span style={{
                        color: '#e5e7eb',
                        fontSize: '0.9rem'
                      }}>⭐</span>
                    </div>
                  </div>
                </div>
                <p style={{
                  color: '#4b5563',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  "Good product overall. Minor issues with packaging but the item itself is great quality."
                </p>
              </div>

              {/* Additional Reviews - Hidden by default */}
              {showAllReviews && (
                <>
                  <div style={{
                    background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    border: '1px solid rgba(0,0,0,0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600'
                      }}>
                        P
                      </div>
                      <div>
                        <div style={{
                          fontWeight: '600',
                          color: '#1a1a1a',
                          fontSize: '0.95rem'
                        }}>
                          Priya Sharma
                        </div>
                        <div style={{
                          display: 'flex',
                          gap: '0.25rem',
                          marginTop: '0.25rem'
                        }}>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} style={{
                              color: '#fbbf24',
                              fontSize: '0.9rem'
                            }}>⭐</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p style={{
                      color: '#4b5563',
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      margin: 0
                    }}>
                      "Absolutely love this product! The build quality is exceptional and it exceeded my expectations. Will definitely buy again!"
                    </p>
                  </div>

                  <div style={{
                    background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    border: '1px solid rgba(0,0,0,0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600'
                      }}>
                        M
                      </div>
                      <div>
                        <div style={{
                          fontWeight: '600',
                          color: '#1a1a1a',
                          fontSize: '0.95rem'
                        }}>
                          Michael Chen
                        </div>
                        <div style={{
                          display: 'flex',
                          gap: '0.25rem',
                          marginTop: '0.25rem'
                        }}>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} style={{
                              color: '#fbbf24',
                              fontSize: '0.9rem'
                            }}>⭐</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p style={{
                      color: '#4b5563',
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      margin: 0
                    }}>
                      "Fast shipping and excellent customer service. The product arrived in perfect condition and works flawlessly. Highly recommended!"
                    </p>
                  </div>

                  <div style={{
                    background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    border: '1px solid rgba(0,0,0,0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600'
                      }}>
                        D
                      </div>
                      <div>
                        <div style={{
                          fontWeight: '600',
                          color: '#1a1a1a',
                          fontSize: '0.95rem'
                        }}>
                          Deepika Reddy
                        </div>
                        <div style={{
                          display: 'flex',
                          gap: '0.25rem',
                          marginTop: '0.25rem'
                        }}>
                          {[...Array(4)].map((_, i) => (
                            <span key={i} style={{
                              color: '#fbbf24',
                              fontSize: '0.9rem'
                            }}>⭐</span>
                          ))}
                          <span style={{
                            color: '#e5e7eb',
                            fontSize: '0.9rem'
                          }}>⭐</span>
                        </div>
                      </div>
                    </div>
                    <p style={{
                      color: '#4b5563',
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      margin: 0
                    }}>
                      "Great value for money! The product quality is good and the design is modern. Only minor issue was the delivery time, but overall satisfied."
                    </p>
                  </div>

                </>
              )}

            </div>

            <div style={{
              textAlign: 'center',
              marginTop: '2rem'
            }}>
              <button 
                onClick={() => setShowAllReviews(!showAllReviews)}
                style={{
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                }}
              >
                {showAllReviews ? 'Show Less Reviews' : 'View All Reviews'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Products data - moved outside component to be shared
  const products = [
    { 
      id: 1, 
      name: 'iPhone 15 Pro', 
      price: '₹1,19,900', 
      originalPrice: '₹1,34,900', 
      discount: '11%', 
      image: '/images/iPhone_15_pro.jpg', 
      category: 'Electronics', 
      rating: 4.8, 
      reviews: 1240, 
      featured: true,
      description: 'The iPhone 15 Pro features the A17 Pro chip, titanium design, and advanced camera system with 5x optical zoom. Experience the future of mobile technology with ProRAW, ProRes video recording, and USB-C connectivity.',
      specifications: {
        'Display': '6.1-inch Super Retina XDR display',
        'Chip': 'A17 Pro chip with 6-core GPU',
        'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
        'Storage': '128GB, 256GB, 512GB, 1TB',
        'Battery': 'Up to 23 hours video playback',
        'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3',
        'Materials': 'Titanium with Ceramic Shield front'
      },
      features: [
        'Action Button for quick access to camera, flashlight, and more',
        'Advanced camera system with 5x optical zoom',
        'A17 Pro chip for console-quality gaming',
        'USB-C with USB 3 for faster data transfer',
        'Titanium design for durability and lightness',
        'ProRAW and ProRes video recording'
      ]
    },
    { 
      id: 2, 
      name: 'Samsung Galaxy S24', 
      price: '₹79,999', 
      originalPrice: '₹99,999', 
      discount: '20%', 
      image: '/images/Samsung_Galaxy_S24.jpg', 
      category: 'Electronics', 
      rating: 4.7, 
      reviews: 892, 
      featured: true,
      description: 'The Samsung Galaxy S24 features AI-powered photography, stunning 6.2-inch Dynamic AMOLED display, and Snapdragon 8 Gen 3 processor. Capture every moment with professional-grade cameras and enjoy all-day battery life.',
      specifications: {
        'Display': '6.2-inch Dynamic AMOLED 2X, 120Hz',
        'Processor': 'Snapdragon 8 Gen 3',
        'Camera': '50MP Main, 12MP Ultra Wide, 10MP Telephoto',
        'Storage': '128GB, 256GB, 512GB',
        'Battery': '4000mAh with 25W fast charging',
        'Connectivity': '5G, Wi-Fi 7, Bluetooth 5.3',
        'Materials': 'Armor Aluminum frame with Gorilla Glass Victus 2'
      },
      features: [
        'AI-powered photo editing and enhancement',
        'Circle to Search with Google',
        'Live Translate for real-time conversations',
        'Advanced night photography',
        'S Pen support (S24 Ultra)',
        'Samsung Knox security'
      ]
    },
    { id: 3, name: 'MacBook Air M3', price: '₹1,14,900', originalPrice: '₹1,24,900', discount: '8%', image: '/images/macbook-air-m3.jpg', category: 'Electronics', rating: 4.9, reviews: 567, featured: false },
    { 
      id: 4, 
      name: 'Nike Air Max', 
      price: '₹12,995', 
      originalPrice: '₹15,995', 
      discount: '19%', 
      image: '/images/Nike_Air_Max.jpg', 
      category: 'Fashion', 
      rating: 4.6, 
      reviews: 2341, 
      featured: true,
      description: 'The Nike Air Max delivers iconic style with visible Air cushioning. Features breathable mesh upper, flexible sole, and classic Air Max design. Perfect for everyday wear and athletic performance.',
      specifications: {
        'Upper': 'Mesh and synthetic materials',
        'Midsole': 'Full-length Air Max unit',
        'Outsole': 'Rubber with waffle pattern',
        'Weight': 'Approximately 300g',
        'Sizes': 'US 6-15',
        'Colors': 'Multiple colorways available',
        'Care': 'Machine washable'
      },
      features: [
        'Visible Air Max cushioning',
        'Breathable mesh upper',
        'Flexible rubber outsole',
        'Classic Air Max design',
        'Comfortable all-day wear',
        'Durable construction'
      ]
    },
    { id: 5, name: 'Adidas T-Shirt', price: '₹1,299', originalPrice: '₹1,799', discount: '28%', image: '/images/adidas-tshirt.jpg', category: 'Fashion', rating: 4.4, reviews: 445, featured: false },
    { 
      id: 6, 
      name: 'Sony WH-1000XM5', 
      price: '₹24,990', 
      originalPrice: '₹29,990', 
      discount: '17%', 
      image: '/images/Sony_WH-1000XM5.jpg', 
      category: 'Electronics', 
      rating: 4.8, 
      reviews: 1890, 
      featured: true,
      description: 'Industry-leading noise canceling headphones with Dual Noise Sensor technology. Experience crystal-clear calls with 30-hour battery life and quick charge. Premium comfort for all-day listening.',
      specifications: {
        'Driver Unit': '30mm dynamic drivers',
        'Frequency Response': '4Hz-40kHz',
        'Battery Life': 'Up to 30 hours (NC on)',
        'Charging': '3 min charge = 3 hours playback',
        'Connectivity': 'Bluetooth 5.2, NFC, 3.5mm jack',
        'Weight': '250g',
        'Microphones': '8 microphones for noise canceling'
      },
      features: [
        'Industry-leading noise canceling',
        'Speak-to-Chat technology',
        'Quick Attention mode',
        'DSEE Extreme upscaling',
        '360 Reality Audio support',
        'Multipoint connection'
      ]
    },
    { id: 7, name: 'Kitchen Mixer', price: '₹4,999', originalPrice: '₹6,999', discount: '29%', image: '/images/kitchen-mixer.jpg', category: 'Home', rating: 4.5, reviews: 678, featured: false },
    { id: 8, name: 'Fitness Tracker', price: '₹2,999', originalPrice: '₹3,999', discount: '25%', image: '/images/fitness-tracker.jpg', category: 'Electronics', rating: 4.3, reviews: 1234, featured: false },
    { id: 9, name: 'HyperX Cloud III Gaming Headset', price: '₹8,999', originalPrice: '₹12,999', discount: '31%', image: '/images/HyperX_Cloud_III_Gaming_Headset.jpg', category: 'Electronics', rating: 4.7, reviews: 1567, featured: true },
    { id: 10, name: 'Wireless Mouse', price: '₹1,299', originalPrice: '₹1,999', discount: '35%', image: '/images/wireless-mouse.jpg', category: 'Electronics', rating: 4.5, reviews: 892, featured: false },
    { id: 11, name: 'boAt Stone Arc Pro Plus Portable Bluetooth Speaker', price: '₹3,499', originalPrice: '₹4,999', discount: '30%', image: '/images/boAt_Stone_Arc_Pro_Plus_Portable_Bluetooth_Speaker.jpg', category: 'Electronics', rating: 4.6, reviews: 1123, featured: true },
    { id: 12, name: 'Apple Watch SE 3 GPS Aluminium Case with Sport Band', price: '₹25,900', originalPrice: '₹28,900', discount: '10%', image: '/images/Apple_Watch_SE_3_GPS_Aluminium_Case_with_Sport_Band.jpg', category: 'Electronics', rating: 4.8, reviews: 2345, featured: true },
    { id: 13, name: 'Samsung 65 Inch 4K Ultra HD OLED Smart TV', price: '₹1,29,990', originalPrice: '₹1,68,900', discount: '23%', image: '/images/Samsung_65_Inch_4K_Ultra_HD_OLED_Smart_TV.jpg', category: 'Electronics', rating: 4.9, reviews: 3456, featured: true }
  ];

function CartPage() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
  
  // Initialize cart and wishlist from localStorage
  const [cartItems, setCartItems] = React.useState<{[key: number]: number}>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : {};
  });
  const [wishlist, setWishlist] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const handleLogout = () => {
    localStorage.removeItem('userAccount');
    navigate('/');
  };

  // Calculate total cart count
  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const updateCartQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(prev => {
        const newCartItems = { ...prev };
        delete newCartItems[productId];
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        return newCartItems;
      });
    } else {
      setCartItems(prev => {
        const newCartItems = {
          ...prev,
          [productId]: newQuantity
        };
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        return newCartItems;
      });
    }
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prev => {
      const newCartItems = { ...prev };
      delete newCartItems[productId];
      localStorage.setItem('cartItems', JSON.stringify(newCartItems));
      return newCartItems;
    });
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  // Get cart products
  const cartProducts = products.filter(product => cartItems[product.id]);

  // Calculate total price
  const totalPrice = cartProducts.reduce((total, product) => {
    const quantity = cartItems[product.id] || 0;
    const price = parseFloat(product.price.replace('₹', '').replace(',', ''));
    return total + (price * quantity);
  }, 0);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        color: '#1a1a1a',
        padding: '1rem 0',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <button 
              onClick={() => navigate('/home')}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#666',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'rgba(0,0,0,0.1)';
                target.style.color = '#000';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'none';
                target.style.color = '#666';
              }}
            >
              ← Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}>
                🛍️
              </div>
              <div style={{ 
                fontSize: '1.8rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Cart Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}
            onClick={() => navigate('/cart')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              🛒
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              color: '#888888',
              fontSize: '1.2rem',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/wishlist')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              {wishlist.length > 0 ? '❤️' : '♡'}
              {wishlist.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </div>
              )}
            </div>

            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}>
                👤
              </div>
              <div>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em'
                }}>
                  {userData.email?.split('@')[0] || 'User'}
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 2rem 1rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '2rem 3rem',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          marginBottom: '1rem'
        }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #ffffff, #f8fafc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)',
            letterSpacing: '-0.02em'
          }}>
            🛒 My Cart
          </h2>
          <div style={{
            display: 'inline-flex',
            gap: '1rem',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.15)',
            padding: '0.75rem 1.5rem',
            borderRadius: '25px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <span style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.95)',
              fontWeight: '600'
            }}>
              {cartProducts.length} {cartProducts.length === 1 ? 'item' : 'items'} • ₹{totalPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
        minHeight: 'calc(100vh - 200px)'
      }}>
        {cartProducts.length === 0 ? (
          /* Empty Cart */
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            position: 'relative',
            zIndex: 1
          }}>
            <div style={{
              fontSize: '6rem',
              marginBottom: '2rem',
              animation: 'float 3s ease-in-out infinite'
            }}>
              🛒
            </div>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}>
              Your cart is empty
            </h2>
            <p style={{
              fontSize: '1.2rem',
              color: '#6b7280',
              marginBottom: '3rem',
              lineHeight: '1.6',
              maxWidth: '400px',
              margin: '0 auto 3rem auto'
            }}>
              Start adding products to your cart and they'll appear here!
            </p>
            <button
              onClick={() => navigate('/home')}
              style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                padding: '1.2rem 2.5rem',
                borderRadius: '20px',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 12px 35px rgba(102, 126, 234, 0.4)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-3px) scale(1.05)';
                target.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.6)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0) scale(1)';
                target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
              }}
            >
              🛍️ Continue Shopping
            </button>
          </div>
        ) : (
          /* Cart Items */
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'grid',
              gap: '2rem',
              marginBottom: '3rem'
            }}>
              {cartProducts.map((product, index) => (
                <div key={product.id} style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '24px',
                  padding: '2rem',
                  border: '1px solid rgba(255,255,255,0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '200px 1fr auto',
                    gap: '2rem',
                    alignItems: 'center'
                  }}>
                    {/* Product Image */}
                    <div style={{ 
                      textAlign: 'center', 
                      filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '150px',
                      background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                      borderRadius: '16px'
                    }}>
                      <img 
                        src={product.image} 
                        alt={product.name}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                          borderRadius: '12px'
                        }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = '📱';
                          target.parentElement!.style.fontSize = '4rem';
                          target.parentElement!.style.color = '#9ca3af';
                        }}
                      />
                    </div>

                    {/* Product Info */}
                    <div>
                      <h3 style={{ 
                        fontSize: '1.5rem', 
                        fontWeight: '700', 
                        marginBottom: '0.5rem', 
                        color: '#1a1a1a',
                        lineHeight: '1.3'
                      }}>
                        {product.name}
                      </h3>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '1rem'
                      }}>
                        <div style={{
                          display: 'flex',
                          gap: '0.25rem'
                        }}>
                          {[...Array(5)].map((_, i) => (
                            <span key={i} style={{
                              color: i < Math.floor(product.rating) ? '#fbbf24' : '#e5e7eb',
                              fontSize: '1rem'
                            }}>⭐</span>
                          ))}
                        </div>
                        <span style={{
                          fontSize: '0.85rem',
                          color: '#6b7280',
                          fontWeight: '500'
                        }}>
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                      
                      <div style={{ marginBottom: '1rem' }}>
                        <span style={{ 
                          fontSize: '1.8rem', 
                          fontWeight: '800', 
                          color: '#1a1a1a'
                        }}>
                          {product.price}
                        </span>
                        <span style={{ 
                          fontSize: '1.2rem', 
                          color: '#9ca3af', 
                          textDecoration: 'line-through',
                          marginLeft: '0.75rem',
                          fontWeight: '500'
                        }}>
                          {product.originalPrice}
                        </span>
                      </div>

                    </div>

                    {/* Quantity Controls */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '1rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'rgba(248,250,252,0.8)',
                        padding: '0.5rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.5)'
                      }}>
                        <button
                          onClick={() => updateCartQuantity(product.id, (cartItems[product.id] || 1) - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          −
                        </button>
                        <span style={{
                          fontSize: '1.2rem',
                          fontWeight: '700',
                          color: '#1a1a1a',
                          minWidth: '40px',
                          textAlign: 'center'
                        }}>
                          {cartItems[product.id] || 1}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(product.id, (cartItems[product.id] || 1) + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          +
                        </button>
                      </div>

                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                      }}>
                        <button
                          onClick={() => {
                            navigate(`/checkout?productId=${product.id}`);
                          }}
                          style={{
                            padding: '1rem 2rem',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '16px',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem'
                          }}
                          onMouseOver={(e) => {
                            const target = e.target as HTMLButtonElement;
                            target.style.transform = 'translateY(-2px)';
                            target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.5)';
                          }}
                          onMouseOut={(e) => {
                            const target = e.target as HTMLButtonElement;
                            target.style.transform = 'translateY(0)';
                            target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                          }}
                        >
                          🛍️ Buy Now
                        </button>

                        <button
                          onClick={() => removeFromCart(product.id)}
                          style={{
                            padding: '1rem 2rem',
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '16px',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 6px 20px rgba(239, 68, 68, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem'
                          }}
                          onMouseOver={(e) => {
                            const target = e.target as HTMLButtonElement;
                            target.style.transform = 'translateY(-2px)';
                            target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.5)';
                          }}
                          onMouseOut={(e) => {
                            const target = e.target as HTMLButtonElement;
                            target.style.transform = 'translateY(0)';
                            target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
                          }}
                        >
                          🗑️ Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Section */}
            <div style={{
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
              }}>
                <div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    marginBottom: '0.5rem'
                  }}>
                    Order Summary
                  </h3>
                  <p style={{
                    fontSize: '1rem',
                    color: '#6b7280',
                    margin: 0
                  }}>
                    {cartProducts.length} {cartProducts.length === 1 ? 'item' : 'items'} in your cart
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: '800',
                    color: '#1a1a1a',
                    marginBottom: '0.5rem'
                  }}>
                    ₹{totalPrice.toLocaleString()}
                  </div>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#6b7280'
                  }}>
                    Total amount
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem'
              }}>
                <button
                  onClick={() => navigate('/home')}
                  style={{
                    flex: 1,
                    padding: '1rem 2rem',
                    background: 'rgba(255,255,255,0.9)',
                    color: '#667eea',
                    border: '2px solid #667eea',
                    borderRadius: '16px',
                    fontSize: '1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => navigate('/checkout')}
                  style={{
                    flex: 1,
                    padding: '1rem 2rem',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                  }}
                >
                  🛒 Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function WishlistPage() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
  
  // Initialize cart and wishlist from localStorage
  const [cartItems, setCartItems] = React.useState<{[key: number]: number}>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : {};
  });
  const [wishlist, setWishlist] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCartNotification, setShowCartNotification] = React.useState(false);
  const [notificationProduct, setNotificationProduct] = React.useState<string>('');

  const handleLogout = () => {
    localStorage.removeItem('userAccount');
    navigate('/');
  };

  // Calculate total cart count
  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const addToCart = (productId: number, productName: string) => {
    setCartItems(prev => {
      const newCartItems = {
        ...prev,
        [productId]: (prev[productId] || 0) + 1
      };
      localStorage.setItem('cartItems', JSON.stringify(newCartItems));
      return newCartItems;
    });
    
    // Show notification
    setNotificationProduct(productName);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  // Get wishlist products
  const wishlistProducts = products.filter(product => wishlist.includes(product.id));

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Cart Notification */}
      {showCartNotification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <span style={{ fontSize: '1.2rem' }}>✅</span>
          <span style={{ fontWeight: '600' }}>
            Added {notificationProduct} to cart!
          </span>
        </div>
      )}
      
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        color: '#1a1a1a',
        padding: '1rem 0',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <button 
              onClick={() => navigate('/home')}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#666',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'rgba(0,0,0,0.1)';
                target.style.color = '#000';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'none';
                target.style.color = '#666';
              }}
            >
              ← Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}>
                🛍️
              </div>
              <div style={{ 
                fontSize: '1.8rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Cart Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}
            onClick={() => navigate('/cart')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              🛒
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              color: '#888888',
              fontSize: '1.2rem',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/wishlist')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              {wishlist.length > 0 ? '❤️' : '♡'}
              {wishlist.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </div>
              )}
            </div>

            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}>
                👤
              </div>
              <div>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em'
                }}>
                  {userData.email?.split('@')[0] || 'User'}
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 2rem 1rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '2rem 3rem',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          marginBottom: '1rem'
        }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #ffffff, #f8fafc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)',
            letterSpacing: '-0.02em'
          }}>
            ❤️ My Wishlist
          </h2>
          <div style={{
            display: 'inline-flex',
            gap: '1rem',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.15)',
            padding: '0.75rem 1.5rem',
            borderRadius: '25px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <span style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.95)',
              fontWeight: '600'
            }}>
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
        minHeight: 'calc(100vh - 200px)'
      }}>
          {wishlistProducts.length === 0 ? (
          /* Empty Wishlist */
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            position: 'relative',
            zIndex: 1
          }}>
            <div style={{
              fontSize: '6rem',
              marginBottom: '2rem',
              animation: 'float 3s ease-in-out infinite'
            }}>
              💔
            </div>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}>
              Your wishlist is empty
            </h2>
            <p style={{
              fontSize: '1.2rem',
              color: '#6b7280',
              marginBottom: '3rem',
              lineHeight: '1.6',
              maxWidth: '400px',
              margin: '0 auto 3rem auto'
            }}>
              Start adding products you love to your wishlist and never lose track of your favorites!
            </p>
            <button
              onClick={() => navigate('/home')}
              style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                padding: '1.2rem 2.5rem',
                borderRadius: '20px',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 12px 35px rgba(102, 126, 234, 0.4)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-3px) scale(1.05)';
                target.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.6)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0) scale(1)';
                target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
              }}
            >
              🛍️ Continue Shopping
            </button>
          </div>
        ) : (
          /* Wishlist Items */
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '2.5rem',
              marginTop: '1rem'
            }}>
              {wishlistProducts.map((product, index) => (
                <div key={product.id} style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '24px',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  border: '1px solid rgba(255,255,255,0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
                onClick={() => handleProductClick(product.id)}
                onMouseOver={(e) => {
                  const target = e.target as HTMLDivElement;
                  target.style.transform = 'translateY(-10px) scale(1.02)';
                  target.style.boxShadow = '0 25px 50px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLDivElement;
                  target.style.transform = 'translateY(0) scale(1)';
                  target.style.boxShadow = 'none';
                }}
                >
                  {/* Discount Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
                    zIndex: 2
                  }}>
                    {product.discount} OFF
                  </div>
                  {/* Product Image */}
                  <div style={{ 
                    textAlign: 'center', 
                    marginBottom: '1.5rem',
                    filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '120px'
                  }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        borderRadius: '12px'
                      }}
                      onError={(e) => {
                        // Fallback to emoji if image fails to load
                        const target = e.target as HTMLImageElement;
                        console.error('Image failed to load:', product.image, 'Error:', e);
                        target.style.display = 'none';
                        target.parentElement!.innerHTML = '📱';
                        target.parentElement!.style.fontSize = '4.5rem';
                      }}
                      onLoad={() => {
                        console.log('Image loaded successfully:', product.image);
                      }}
                    />
                  </div>
                  
                  {/* Product Info */}
                  <h3 style={{ 
                    fontSize: '1.2rem', 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#1a1a1a',
                    lineHeight: '1.3'
                  }}>
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      gap: '0.25rem'
                    }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{
                          color: i < Math.floor(product.rating) ? '#fbbf24' : '#e5e7eb',
                          fontSize: '1rem'
                        }}>⭐</span>
                      ))}
                    </div>
                    <span style={{
                      fontSize: '0.85rem',
                      color: '#6b7280',
                      fontWeight: '500'
                    }}>
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                  
                  {/* Price */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: '800', 
                      color: '#1a1a1a'
                    }}>
                      {product.price}
                    </span>
                    <span style={{ 
                      fontSize: '1rem', 
                      color: '#9ca3af', 
                      textDecoration: 'line-through',
                      marginLeft: '0.75rem',
                      fontWeight: '500'
                    }}>
                      {product.originalPrice}
                    </span>
                  </div>
                  
                  {/* Category */}
                  <div style={{
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{
                      padding: '0.5rem 1rem',
                      background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                      borderRadius: '12px',
                      color: '#6b7280',
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}>
                      {product.category}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div style={{
                    display: 'flex',
                    gap: '0.75rem'
                  }}>
                    {/* Add to Cart Button */}
                    <button style={{
                      flex: 1,
                      padding: '1rem 1.5rem',
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '16px',
                      fontSize: '1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                    }}
                    onMouseOver={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.transform = 'translateY(-2px)';
                      target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.transform = 'translateY(0)';
                      target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product.id, product.name);
                    }}
                    >
                      🛒 Add to Cart
                    </button>

                    {/* Wishlist Button */}
                    <button style={{
                      padding: '1rem',
                      background: wishlist.includes(product.id) 
                        ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                        : 'rgba(255,255,255,0.9)',
                      color: wishlist.includes(product.id) ? 'white' : '#888888',
                      border: wishlist.includes(product.id) ? 'none' : '2px solid #888888',
                      borderRadius: '16px',
                      fontSize: '1.2rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: wishlist.includes(product.id) 
                        ? '0 8px 25px rgba(102, 126, 234, 0.4)'
                        : '0 4px 15px rgba(0,0,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '60px'
                    }}
                    onMouseOver={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.transform = 'translateY(-2px)';
                      if (wishlist.includes(product.id)) {
                        target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)';
                      } else {
                        target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                      }
                    }}
                    onMouseOut={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.transform = 'translateY(0)';
                      if (wishlist.includes(product.id)) {
                        target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                      } else {
                        target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    >
                      {wishlist.includes(product.id) ? '❤️' : '♡'}
                    </button>
                  </div>

                  {/* Buy Now Button */}
                  <button style={{
                    width: '100%',
                    padding: '1rem 1.5rem',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    marginTop: '0.75rem'
                  }}
                  onMouseOver={(e) => {
                    const target = e.target as HTMLButtonElement;
                    target.style.transform = 'translateY(-2px)';
                    target.style.boxShadow = '0 12px 35px rgba(16, 185, 129, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    const target = e.target as HTMLButtonElement;
                    target.style.transform = 'translateY(0)';
                    target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    // Navigate to checkout with only this product
                    navigate(`/checkout?productId=${product.id}`);
                  }}
                  >
                    🛍️ Buy Now
                  </button>
                </div>
              ))}
            </div>
            </div>
          )}
      </main>
    </div>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
  
  // Initialize cart and wishlist from localStorage
  const [cartItems, setCartItems] = React.useState<{[key: number]: number}>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : {};
  });
  const [wishlist, setWishlist] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCartNotification, setShowCartNotification] = React.useState(false);
  const [notificationProduct, setNotificationProduct] = React.useState<string>('');

  const handleLogout = () => {
    localStorage.removeItem('userAccount');
    navigate('/');
  };

  // Calculate total cart count
  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const addToCart = (productId: number, productName: string) => {
    setCartItems(prev => {
      const newCartItems = {
        ...prev,
        [productId]: (prev[productId] || 0) + 1
      };
      localStorage.setItem('cartItems', JSON.stringify(newCartItems));
      return newCartItems;
    });
    
    // Show notification
    setNotificationProduct(productName);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const categories = [
    { name: 'Electronics', icon: '📱', color: '#3b82f6', gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', count: 1247 },
    { name: 'Fashion', icon: '👕', color: '#ef4444', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)', count: 892 },
    { name: 'Home', icon: '🏠', color: '#10b981', gradient: 'linear-gradient(135deg, #10b981, #059669)', count: 567 },
    { name: 'Sports', icon: '⚽', color: '#f59e0b', gradient: 'linear-gradient(135deg, #f59e0b, #d97706)', count: 445 },
    { name: 'Books', icon: '📚', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', count: 234 },
    { name: 'Beauty', icon: '💄', color: '#ec4899', gradient: 'linear-gradient(135deg, #ec4899, #db2777)', count: 189 }
  ];

  const featuredProducts = products.filter(p => p.featured);

  // Add CSS animations
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        33% { transform: translate(30px, -30px) rotate(120deg); }
        66% { transform: translate(-20px, 20px) rotate(240deg); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
      @keyframes slideIn {
        0% { transform: translateX(100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }
      @keyframes fadeInUp {
        from { 
          opacity: 0; 
          transform: translateY(30px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Cart Notification */}
      {showCartNotification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <span style={{ fontSize: '1.2rem' }}>✅</span>
          <span style={{ fontWeight: '600' }}>
            Added {notificationProduct} to cart!
          </span>
        </div>
      )}
      
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        animation: 'float 20s ease-in-out infinite',
        pointerEvents: 'none'
      }}></div>
      
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        color: '#1a1a1a',
        padding: '1rem 0',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                animation: 'pulse 2s ease-in-out infinite'
              }}>
                🛍️
              </div>
              <h1 style={{ 
                margin: 0, 
                fontSize: '2rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </h1>
            </div>
            <div style={{ position: 'relative', width: '450px' }}>
              <input 
                type="text" 
                placeholder="Search for amazing products..."
                style={{
                  width: '100%',
                  padding: '1rem 5rem 1rem 1.5rem',
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  outline: 'none',
                  background: 'rgba(255,255,255,0.9)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  const target = e.target as HTMLInputElement;
                  target.style.background = 'rgba(255,255,255,1)';
                  target.style.transform = 'scale(1.02)';
                  target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.2)';
                }}
                onBlur={(e) => {
                  const target = e.target as HTMLInputElement;
                  target.style.background = 'rgba(255,255,255,0.9)';
                  target.style.transform = 'scale(1)';
                  target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                }}
              />
              <button style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                border: 'none',
                borderRadius: '20px',
                padding: '0.75rem 1.5rem',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-50%) scale(1.05)';
                target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-50%) scale(1)';
                target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
              }}
              >
                🔍 Search
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Cart Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}
            onClick={() => navigate('/cart')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              🛒
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              color: '#888888',
              fontSize: '1.2rem',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/wishlist')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              {wishlist.length > 0 ? '❤️' : '♡'}
              {wishlist.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </div>
              )}
            </div>
            
            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.2)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                position: 'relative'
              }}>
                👤
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '0.25rem'
              }}>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em'
                }}>
                  {userData.email?.split('@')[0] || 'User'}
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div style={{
        maxWidth: '1400px',
        margin: '3rem auto 4rem',
        padding: '0 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '4rem 2rem',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            color: 'white',
            margin: '0 0 1rem 0',
            letterSpacing: '-0.02em',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            Welcome to Shop Stack
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: 'rgba(255,255,255,0.9)',
            margin: '0 0 2rem 0',
            fontWeight: '400'
          }}>
            Discover amazing products at unbeatable prices
          </p>
          <div style={{
            display: 'inline-flex',
            gap: '1rem',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.15)',
            padding: '0.5rem 1rem',
            borderRadius: '25px',
            backdropFilter: 'blur(10px)'
          }}>
            <span style={{ color: 'white', fontSize: '0.9rem' }}>🎉</span>
            <span style={{ color: 'white', fontSize: '0.9rem', fontWeight: '500' }}>
              Free shipping on orders above ₹999
            </span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto 4rem',
        padding: '0 2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'white',
            margin: '0 0 1rem 0',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            Shop by Category
          </h3>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            margin: '0'
          }}>
            Explore our wide range of categories
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          {categories.map((category, index) => (
            <div key={index} style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(20px)',
              padding: '2rem 1.5rem',
              borderRadius: '20px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              border: '1px solid rgba(255,255,255,0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-8px) scale(1.02)';
              target.style.background = 'rgba(255,255,255,0.2)';
              target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0) scale(1)';
              target.style.background = 'rgba(255,255,255,0.1)';
              target.style.boxShadow = 'none';
            }}
            >
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                bottom: '0',
                background: category.gradient,
                opacity: '0.1',
                transition: 'opacity 0.3s ease'
              }}></div>
              <div style={{ 
                fontSize: '3.5rem', 
                marginBottom: '1rem',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
                position: 'relative',
                zIndex: 1
              }}>
                {category.icon}
              </div>
              <div style={{ 
                fontWeight: '700', 
                color: 'white',
                fontSize: '1.1rem',
                letterSpacing: '-0.01em',
                marginBottom: '0.5rem',
                position: 'relative',
                zIndex: 1
              }}>
                {category.name}
              </div>
              <div style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.85rem',
                fontWeight: '500',
                position: 'relative',
                zIndex: 1
              }}>
                {category.count} products
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto 4rem',
        padding: '0 2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'white',
            margin: '0 0 1rem 0',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            ⭐ Featured Products
          </h3>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            margin: '0'
          }}>
            Handpicked items just for you
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {featuredProducts.map((product) => (
            <div key={product.id} style={{
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              padding: '2rem',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              border: '1px solid rgba(255,255,255,0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onClick={() => handleProductClick(product.id)}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-10px) scale(1.02)';
              target.style.boxShadow = '0 25px 50px rgba(0,0,0,0.2)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0) scale(1)';
              target.style.boxShadow = 'none';
            }}
            >
              {/* Discount Badge */}
              <div style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: '700',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
                zIndex: 2
              }}>
                {product.discount} OFF
              </div>
              
              {/* Product Image */}
              <div style={{ 
                textAlign: 'center', 
                marginBottom: '1.5rem',
                filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '120px'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: '12px'
                  }}
                  onError={(e) => {
                    // Fallback to emoji if image fails to load
                    const target = e.target as HTMLImageElement;
                    console.error('Image failed to load:', product.image, 'Error:', e);
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '📱';
                    target.parentElement!.style.fontSize = '4.5rem';
                  }}
                  onLoad={() => {
                    console.log('Image loaded successfully:', product.image);
                  }}
                />
              </div>
              
              {/* Product Info */}
              <h3 style={{ 
                fontSize: '1.2rem', 
                fontWeight: '700', 
                marginBottom: '1rem', 
                color: '#1a1a1a',
                lineHeight: '1.3'
              }}>
                {product.name}
              </h3>
              
              {/* Rating */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1rem'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '0.25rem'
                }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{
                      color: i < Math.floor(product.rating) ? '#fbbf24' : '#e5e7eb',
                      fontSize: '1rem'
                    }}>⭐</span>
                  ))}
                </div>
                <span style={{
                  fontSize: '0.85rem',
                  color: '#6b7280',
                  fontWeight: '500'
                }}>
                  {product.rating} ({product.reviews})
                </span>
              </div>
              
              {/* Price */}
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: '800', 
                  color: '#1a1a1a'
                }}>
                  {product.price}
                </span>
                <span style={{ 
                  fontSize: '1rem', 
                  color: '#9ca3af', 
                  textDecoration: 'line-through',
                  marginLeft: '0.75rem',
                  fontWeight: '500'
                }}>
                  {product.originalPrice}
                </span>
              </div>
              
              {/* Category */}
              <div style={{
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                  borderRadius: '12px',
                  color: '#6b7280',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  {product.category}
                </span>
              </div>
              
              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                gap: '0.75rem'
              }}>
                {/* Add to Cart Button */}
                <button style={{
                  flex: 1,
                  padding: '1rem 1.5rem',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.transform = 'translateY(-2px)';
                  target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product.id, product.name);
                }}
                >
                  🛒 Add to Cart
                </button>

                {/* Wishlist Button */}
                <button style={{
                  padding: '1rem',
                  background: wishlist.includes(product.id) 
                    ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                    : 'rgba(255,255,255,0.9)',
                  color: wishlist.includes(product.id) ? 'white' : '#888888',
                  border: wishlist.includes(product.id) ? 'none' : '2px solid #888888',
                  borderRadius: '16px',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: wishlist.includes(product.id) 
                    ? '0 8px 25px rgba(102, 126, 234, 0.4)'
                    : '0 4px 15px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '60px'
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.transform = 'translateY(-2px)';
                  if (wishlist.includes(product.id)) {
                    target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)';
                  } else {
                    target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                    target.style.color = 'white';
                    target.style.border = 'none';
                    target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.transform = 'translateY(0)';
                  if (wishlist.includes(product.id)) {
                    target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                  } else {
                    target.style.background = 'rgba(255,255,255,0.9)';
                    target.style.color = '#888888';
                    target.style.border = '2px solid #888888';
                    target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                >
                  {wishlist.includes(product.id) ? '❤️' : '♡'}
                </button>
              </div>

              {/* Buy Now Button */}
              <button style={{
                width: '100%',
                padding: '1rem 1.5rem',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                fontSize: '1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                marginTop: '0.75rem'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 12px 35px rgba(16, 185, 129, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
              }}
              onClick={(e) => {
                e.stopPropagation();
                // Navigate to checkout with only this product
                navigate(`/checkout?productId=${product.id}`);
              }}
              >
                🛍️ Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(20px)',
        color: 'rgba(255,255,255,0.9)',
        padding: '4rem 0 2rem',
        marginTop: '6rem',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
            }}>
              🛍️
            </div>
            <div style={{ 
              fontSize: '1.8rem', 
              fontWeight: '800',
              color: 'white',
              letterSpacing: '-0.025em'
            }}>
              Shop Stack
            </div>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem',
            textAlign: 'left'
          }}>
            <div>
              <h4 style={{ 
                fontSize: '1.1rem', 
                fontWeight: '700', 
                marginBottom: '1.5rem', 
                color: 'white',
                letterSpacing: '-0.01em'
              }}>
                🏢 Company
              </h4>
              <div style={{ 
                fontSize: '0.95rem', 
                color: 'rgba(255,255,255,0.7)', 
                lineHeight: '2',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >About Us</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Contact</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Careers</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Press</div>
              </div>
            </div>
            <div>
              <h4 style={{ 
                fontSize: '1.1rem', 
                fontWeight: '700', 
                marginBottom: '1.5rem', 
                color: 'white',
                letterSpacing: '-0.01em'
              }}>
                🛒 Shop
              </h4>
              <div style={{ 
                fontSize: '0.95rem', 
                color: 'rgba(255,255,255,0.7)', 
                lineHeight: '2',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Electronics</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Fashion</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Home & Garden</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Sports</div>
              </div>
            </div>
            <div>
              <h4 style={{ 
                fontSize: '1.1rem', 
                fontWeight: '700', 
                marginBottom: '1.5rem', 
                color: 'white',
                letterSpacing: '-0.01em'
              }}>
                🆘 Support
              </h4>
              <div style={{ 
                fontSize: '0.95rem', 
                color: 'rgba(255,255,255,0.7)', 
                lineHeight: '2',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Help Center</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Shipping</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >Returns</div>
                <div style={{ cursor: 'pointer', transition: 'color 0.3s ease' }}
                onMouseOver={(e) => (e.target as HTMLDivElement).style.color = 'white'}
                onMouseOut={(e) => (e.target as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)'}
                >FAQ</div>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '2rem',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem'
          }}>
            <span>© 2024 Shop Stack. All rights reserved.</span>
            <span>•</span>
            <span>Made with ❤️ for amazing shopping experience</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CheckoutPage() {
  const navigate = useNavigate();
  const location = window.location;
  const urlParams = new URLSearchParams(location.search);
  const buyNowProductId = urlParams.get('productId');
  const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
  
  const [cartItems, setCartItems] = React.useState<{[key: number]: number}>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : {};
  });
  const [wishlist, setWishlist] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Calculate total cart count
  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);
  const [orderDetails, setOrderDetails] = React.useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  });
  const [phoneError, setPhoneError] = React.useState<string>('');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [orderComplete, setOrderComplete] = React.useState(false);
  // Inline field errors
  const [nameError, setNameError] = React.useState<string>('');
  const [emailError, setEmailError] = React.useState<string>('');
  const [addressError, setAddressError] = React.useState<string>('');
  const [cityError, setCityError] = React.useState<string>('');
  const [stateError, setStateError] = React.useState<string>('');
  const [pincodeError, setPincodeError] = React.useState<string>('');

  // Get cart products - if buyNowProductId exists, only show that product
  const cartProducts = buyNowProductId 
    ? [products.find(p => p.id === parseInt(buyNowProductId))].filter(Boolean)
    : products.filter(product => cartItems[product.id]);
    
  // Calculate total price based on whether it's buy now or cart checkout
  // Use useMemo to recalculate when cartItems changes
  const totalPrice = React.useMemo(() => {
    if (buyNowProductId) {
      const product = products.find(p => p.id === parseInt(buyNowProductId));
      if (!product) return 0;
      const quantity = cartItems[product.id] || 1;
      const price = parseFloat(product.price.replace('₹', '').replace(/,/g, ''));
      return price * quantity;
    } else {
      return products.reduce((total, product) => {
        if (!cartItems[product.id]) return total;
    const quantity = cartItems[product.id] || 0;
        const price = parseFloat(product.price.replace('₹', '').replace(/,/g, ''));
        return total + (price * quantity);
  }, 0);
    }
  }, [cartItems, buyNowProductId, products]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Validation for different field types
    let validatedValue = value;
    
    if (name === 'countryCode') {
      // Only allow + and numbers for country code
      validatedValue = value.replace(/[^+0-9]/g, '');
    } else if (name === 'phone') {
      // Only allow numbers, +, -, spaces, and parentheses for phone
      validatedValue = value.replace(/[^0-9+\-\s()]/g, '');
    } else if (name === 'pincode') {
      // Only allow numbers for pincode
      validatedValue = value.replace(/[^0-9]/g, '');
    } else if (name === 'email') {
      // Basic email validation - allow valid email characters
      validatedValue = value.toLowerCase();
    } else if (name === 'name') {
      // Only allow letters, spaces, and common name characters
      validatedValue = value.replace(/[^a-zA-Z\s.'-]/g, '');
    } else if (name === 'city' || name === 'state') {
      // Only allow letters and spaces for city and state
      validatedValue = value.replace(/[^a-zA-Z\s]/g, '');
    }
    
    setOrderDetails(prev => ({
      ...prev,
      [name]: validatedValue
    }));

    // Clear specific field errors while typing
    if (name === 'name') setNameError('');
    if (name === 'email') setEmailError('');
    if (name === 'address') setAddressError('');
    if (name === 'city') setCityError('');
    if (name === 'state') setStateError('');
    if (name === 'pincode') setPincodeError('');
    if (name === 'phone' || name === 'countryCode') setPhoneError('');
  };

  // Country-specific phone validation function
  const validatePhoneByCountry = (countryCode: string, phone: string) => {
    // Remove all non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '');
    
    const phoneRules: { [key: string]: { length: number; message: string } } = {
      '+91': { length: 10, message: 'Indian phone numbers must be exactly 10 digits' },
      '+1': { length: 10, message: 'US/Canada phone numbers must be exactly 10 digits' },
      '+44': { length: 10, message: 'UK phone numbers must be exactly 10 digits' },
      '+33': { length: 9, message: 'French phone numbers must be exactly 9 digits' },
      '+49': { length: 11, message: 'German phone numbers must be exactly 11 digits' },
      '+39': { length: 10, message: 'Italian phone numbers must be exactly 10 digits' },
      '+34': { length: 9, message: 'Spanish phone numbers must be exactly 9 digits' },
      '+31': { length: 9, message: 'Dutch phone numbers must be exactly 9 digits' },
      '+46': { length: 9, message: 'Swedish phone numbers must be exactly 9 digits' },
      '+47': { length: 8, message: 'Norwegian phone numbers must be exactly 8 digits' },
      '+45': { length: 8, message: 'Danish phone numbers must be exactly 8 digits' },
      '+41': { length: 9, message: 'Swiss phone numbers must be exactly 9 digits' },
      '+43': { length: 10, message: 'Austrian phone numbers must be exactly 10 digits' },
      '+32': { length: 9, message: 'Belgian phone numbers must be exactly 9 digits' },
      '+351': { length: 9, message: 'Portuguese phone numbers must be exactly 9 digits' },
      '+30': { length: 10, message: 'Greek phone numbers must be exactly 10 digits' },
      '+48': { length: 9, message: 'Polish phone numbers must be exactly 9 digits' },
      '+420': { length: 9, message: 'Czech phone numbers must be exactly 9 digits' },
      '+421': { length: 9, message: 'Slovak phone numbers must be exactly 9 digits' },
      '+36': { length: 9, message: 'Hungarian phone numbers must be exactly 9 digits' },
      '+40': { length: 9, message: 'Romanian phone numbers must be exactly 9 digits' },
      '+359': { length: 9, message: 'Bulgarian phone numbers must be exactly 9 digits' },
      '+385': { length: 9, message: 'Croatian phone numbers must be exactly 9 digits' },
      '+386': { length: 8, message: 'Slovenian phone numbers must be exactly 8 digits' },
      '+372': { length: 8, message: 'Estonian phone numbers must be exactly 8 digits' },
      '+371': { length: 8, message: 'Latvian phone numbers must be exactly 8 digits' },
      '+370': { length: 8, message: 'Lithuanian phone numbers must be exactly 8 digits' },
      '+7': { length: 10, message: 'Russian phone numbers must be exactly 10 digits' },
      '+380': { length: 9, message: 'Ukrainian phone numbers must be exactly 9 digits' },
      '+375': { length: 9, message: 'Belarusian phone numbers must be exactly 9 digits' },
      '+81': { length: 10, message: 'Japanese phone numbers must be exactly 10 digits' },
      '+82': { length: 10, message: 'South Korean phone numbers must be exactly 10 digits' },
      '+86': { length: 11, message: 'Chinese phone numbers must be exactly 11 digits' },
      '+852': { length: 8, message: 'Hong Kong phone numbers must be exactly 8 digits' },
      '+853': { length: 8, message: 'Macau phone numbers must be exactly 8 digits' },
      '+886': { length: 9, message: 'Taiwanese phone numbers must be exactly 9 digits' },
      '+65': { length: 8, message: 'Singapore phone numbers must be exactly 8 digits' },
      '+60': { length: 10, message: 'Malaysian phone numbers must be exactly 10 digits' },
      '+66': { length: 9, message: 'Thai phone numbers must be exactly 9 digits' },
      '+84': { length: 9, message: 'Vietnamese phone numbers must be exactly 9 digits' },
      '+63': { length: 10, message: 'Filipino phone numbers must be exactly 10 digits' },
      '+62': { length: 11, message: 'Indonesian phone numbers must be exactly 11 digits' },
      '+61': { length: 9, message: 'Australian phone numbers must be exactly 9 digits' },
      '+64': { length: 9, message: 'New Zealand phone numbers must be exactly 9 digits' },
      '+27': { length: 9, message: 'South African phone numbers must be exactly 9 digits' },
      '+20': { length: 10, message: 'Egyptian phone numbers must be exactly 10 digits' },
      '+212': { length: 9, message: 'Moroccan phone numbers must be exactly 9 digits' },
      '+213': { length: 9, message: 'Algerian phone numbers must be exactly 9 digits' },
      '+216': { length: 8, message: 'Tunisian phone numbers must be exactly 8 digits' },
      '+218': { length: 9, message: 'Libyan phone numbers must be exactly 9 digits' },
      '+220': { length: 7, message: 'Gambian phone numbers must be exactly 7 digits' },
      '+221': { length: 9, message: 'Senegalese phone numbers must be exactly 9 digits' },
      '+222': { length: 8, message: 'Mauritanian phone numbers must be exactly 8 digits' },
      '+223': { length: 8, message: 'Malian phone numbers must be exactly 8 digits' },
      '+224': { length: 8, message: 'Guinean phone numbers must be exactly 8 digits' },
      '+225': { length: 8, message: 'Ivorian phone numbers must be exactly 8 digits' },
      '+226': { length: 8, message: 'Burkina Faso phone numbers must be exactly 8 digits' },
      '+227': { length: 8, message: 'Nigerien phone numbers must be exactly 8 digits' },
      '+228': { length: 8, message: 'Togolese phone numbers must be exactly 8 digits' },
      '+229': { length: 8, message: 'Beninese phone numbers must be exactly 8 digits' },
      '+230': { length: 7, message: 'Mauritian phone numbers must be exactly 7 digits' },
      '+231': { length: 7, message: 'Liberian phone numbers must be exactly 7 digits' },
      '+232': { length: 8, message: 'Sierra Leone phone numbers must be exactly 8 digits' },
      '+233': { length: 9, message: 'Ghanaian phone numbers must be exactly 9 digits' },
      '+234': { length: 10, message: 'Nigerian phone numbers must be exactly 10 digits' },
      '+235': { length: 8, message: 'Chadian phone numbers must be exactly 8 digits' },
      '+236': { length: 8, message: 'Central African phone numbers must be exactly 8 digits' },
      '+237': { length: 9, message: 'Cameroonian phone numbers must be exactly 9 digits' },
      '+238': { length: 7, message: 'Cape Verde phone numbers must be exactly 7 digits' },
      '+239': { length: 7, message: 'São Tomé phone numbers must be exactly 7 digits' },
      '+240': { length: 9, message: 'Equatorial Guinean phone numbers must be exactly 9 digits' },
      '+241': { length: 8, message: 'Gabonese phone numbers must be exactly 8 digits' },
      '+242': { length: 9, message: 'Congolese phone numbers must be exactly 9 digits' },
      '+243': { length: 9, message: 'DR Congo phone numbers must be exactly 9 digits' },
      '+244': { length: 9, message: 'Angolan phone numbers must be exactly 9 digits' },
      '+245': { length: 7, message: 'Guinea-Bissau phone numbers must be exactly 7 digits' },
      '+246': { length: 7, message: 'Diego Garcia phone numbers must be exactly 7 digits' },
      '+247': { length: 4, message: 'Ascension phone numbers must be exactly 4 digits' },
      '+248': { length: 7, message: 'Seychelles phone numbers must be exactly 7 digits' },
      '+249': { length: 9, message: 'Sudanese phone numbers must be exactly 9 digits' },
      '+250': { length: 9, message: 'Rwandan phone numbers must be exactly 9 digits' },
      '+251': { length: 9, message: 'Ethiopian phone numbers must be exactly 9 digits' },
      '+252': { length: 8, message: 'Somali phone numbers must be exactly 8 digits' },
      '+253': { length: 8, message: 'Djiboutian phone numbers must be exactly 8 digits' },
      '+254': { length: 9, message: 'Kenyan phone numbers must be exactly 9 digits' },
      '+255': { length: 9, message: 'Tanzanian phone numbers must be exactly 9 digits' },
      '+256': { length: 9, message: 'Ugandan phone numbers must be exactly 9 digits' },
      '+257': { length: 8, message: 'Burundian phone numbers must be exactly 8 digits' },
      '+258': { length: 9, message: 'Mozambican phone numbers must be exactly 9 digits' },
      '+260': { length: 9, message: 'Zambian phone numbers must be exactly 9 digits' },
      '+261': { length: 9, message: 'Malagasy phone numbers must be exactly 9 digits' },
      '+262': { length: 9, message: 'Réunion phone numbers must be exactly 9 digits' },
      '+263': { length: 9, message: 'Zimbabwean phone numbers must be exactly 9 digits' },
      '+264': { length: 9, message: 'Namibian phone numbers must be exactly 9 digits' },
      '+265': { length: 9, message: 'Malawian phone numbers must be exactly 9 digits' },
      '+266': { length: 8, message: 'Lesotho phone numbers must be exactly 8 digits' },
      '+267': { length: 7, message: 'Botswana phone numbers must be exactly 7 digits' },
      '+268': { length: 8, message: 'Swazi phone numbers must be exactly 8 digits' },
      '+269': { length: 7, message: 'Comorian phone numbers must be exactly 7 digits' },
      '+290': { length: 4, message: 'Saint Helena phone numbers must be exactly 4 digits' },
      '+291': { length: 7, message: 'Eritrean phone numbers must be exactly 7 digits' },
      '+297': { length: 7, message: 'Aruban phone numbers must be exactly 7 digits' },
      '+298': { length: 6, message: 'Faroese phone numbers must be exactly 6 digits' },
      '+299': { length: 6, message: 'Greenlandic phone numbers must be exactly 6 digits' },
      '+350': { length: 8, message: 'Gibraltar phone numbers must be exactly 8 digits' },
      '+352': { length: 9, message: 'Luxembourg phone numbers must be exactly 9 digits' },
      '+353': { length: 9, message: 'Irish phone numbers must be exactly 9 digits' },
      '+354': { length: 7, message: 'Icelandic phone numbers must be exactly 7 digits' },
      '+355': { length: 9, message: 'Albanian phone numbers must be exactly 9 digits' },
      '+356': { length: 8, message: 'Maltese phone numbers must be exactly 8 digits' },
      '+357': { length: 8, message: 'Cypriot phone numbers must be exactly 8 digits' },
      '+358': { length: 9, message: 'Finnish phone numbers must be exactly 9 digits' },
      '+359': { length: 9, message: 'Bulgarian phone numbers must be exactly 9 digits' },
      '+370': { length: 8, message: 'Lithuanian phone numbers must be exactly 8 digits' },
      '+371': { length: 8, message: 'Latvian phone numbers must be exactly 8 digits' },
      '+372': { length: 8, message: 'Estonian phone numbers must be exactly 8 digits' },
      '+373': { length: 8, message: 'Moldovan phone numbers must be exactly 8 digits' },
      '+374': { length: 8, message: 'Armenian phone numbers must be exactly 8 digits' },
      '+375': { length: 9, message: 'Belarusian phone numbers must be exactly 9 digits' },
      '+376': { length: 6, message: 'Andorran phone numbers must be exactly 6 digits' },
      '+377': { length: 8, message: 'Monaco phone numbers must be exactly 8 digits' },
      '+378': { length: 10, message: 'San Marino phone numbers must be exactly 10 digits' },
      '+380': { length: 9, message: 'Ukrainian phone numbers must be exactly 9 digits' },
      '+381': { length: 9, message: 'Serbian phone numbers must be exactly 9 digits' },
      '+382': { length: 8, message: 'Montenegrin phone numbers must be exactly 8 digits' },
      '+383': { length: 8, message: 'Kosovo phone numbers must be exactly 8 digits' },
      '+385': { length: 9, message: 'Croatian phone numbers must be exactly 9 digits' },
      '+386': { length: 8, message: 'Slovenian phone numbers must be exactly 8 digits' },
      '+387': { length: 8, message: 'Bosnian phone numbers must be exactly 8 digits' },
      '+389': { length: 8, message: 'Macedonian phone numbers must be exactly 8 digits' },
      '+420': { length: 9, message: 'Czech phone numbers must be exactly 9 digits' },
      '+421': { length: 9, message: 'Slovak phone numbers must be exactly 9 digits' },
      '+423': { length: 7, message: 'Liechtenstein phone numbers must be exactly 7 digits' },
      '+500': { length: 5, message: 'Falkland Islands phone numbers must be exactly 5 digits' },
      '+501': { length: 7, message: 'Belize phone numbers must be exactly 7 digits' },
      '+502': { length: 8, message: 'Guatemalan phone numbers must be exactly 8 digits' },
      '+503': { length: 8, message: 'Salvadoran phone numbers must be exactly 8 digits' },
      '+504': { length: 8, message: 'Honduran phone numbers must be exactly 8 digits' },
      '+505': { length: 8, message: 'Nicaraguan phone numbers must be exactly 8 digits' },
      '+506': { length: 8, message: 'Costa Rican phone numbers must be exactly 8 digits' },
      '+507': { length: 8, message: 'Panamanian phone numbers must be exactly 8 digits' },
      '+508': { length: 6, message: 'Saint Pierre phone numbers must be exactly 6 digits' },
      '+509': { length: 8, message: 'Haitian phone numbers must be exactly 8 digits' },
      '+590': { length: 9, message: 'Guadeloupe phone numbers must be exactly 9 digits' },
      '+591': { length: 8, message: 'Bolivian phone numbers must be exactly 8 digits' },
      '+592': { length: 7, message: 'Guyanese phone numbers must be exactly 7 digits' },
      '+593': { length: 9, message: 'Ecuadorian phone numbers must be exactly 9 digits' },
      '+594': { length: 9, message: 'French Guiana phone numbers must be exactly 9 digits' },
      '+595': { length: 9, message: 'Paraguayan phone numbers must be exactly 9 digits' },
      '+596': { length: 9, message: 'Martinique phone numbers must be exactly 9 digits' },
      '+597': { length: 7, message: 'Surinamese phone numbers must be exactly 7 digits' },
      '+598': { length: 8, message: 'Uruguayan phone numbers must be exactly 8 digits' },
      '+599': { length: 7, message: 'Netherlands Antilles phone numbers must be exactly 7 digits' },
      '+670': { length: 8, message: 'East Timor phone numbers must be exactly 8 digits' },
      '+672': { length: 5, message: 'Australian External Territories phone numbers must be exactly 5 digits' },
      '+673': { length: 7, message: 'Brunei phone numbers must be exactly 7 digits' },
      '+674': { length: 7, message: 'Nauru phone numbers must be exactly 7 digits' },
      '+675': { length: 8, message: 'Papua New Guinea phone numbers must be exactly 8 digits' },
      '+676': { length: 7, message: 'Tongan phone numbers must be exactly 7 digits' },
      '+677': { length: 7, message: 'Solomon Islands phone numbers must be exactly 7 digits' },
      '+678': { length: 7, message: 'Vanuatu phone numbers must be exactly 7 digits' },
      '+679': { length: 7, message: 'Fijian phone numbers must be exactly 7 digits' },
      '+680': { length: 7, message: 'Palau phone numbers must be exactly 7 digits' },
      '+681': { length: 6, message: 'Wallis and Futuna phone numbers must be exactly 6 digits' },
      '+682': { length: 5, message: 'Cook Islands phone numbers must be exactly 5 digits' },
      '+683': { length: 4, message: 'Niue phone numbers must be exactly 4 digits' },
      '+684': { length: 7, message: 'American Samoa phone numbers must be exactly 7 digits' },
      '+685': { length: 7, message: 'Samoa phone numbers must be exactly 7 digits' },
      '+686': { length: 8, message: 'Kiribati phone numbers must be exactly 8 digits' },
      '+687': { length: 6, message: 'New Caledonia phone numbers must be exactly 6 digits' },
      '+688': { length: 5, message: 'Tuvalu phone numbers must be exactly 5 digits' },
      '+689': { length: 8, message: 'French Polynesia phone numbers must be exactly 8 digits' },
      '+690': { length: 4, message: 'Tokelau phone numbers must be exactly 4 digits' },
      '+691': { length: 7, message: 'Micronesia phone numbers must be exactly 7 digits' },
      '+692': { length: 7, message: 'Marshall Islands phone numbers must be exactly 7 digits' },
      '+850': { length: 8, message: 'North Korean phone numbers must be exactly 8 digits' },
      '+852': { length: 8, message: 'Hong Kong phone numbers must be exactly 8 digits' },
      '+853': { length: 8, message: 'Macau phone numbers must be exactly 8 digits' },
      '+855': { length: 9, message: 'Cambodian phone numbers must be exactly 9 digits' },
      '+856': { length: 10, message: 'Laotian phone numbers must be exactly 10 digits' },
      '+880': { length: 10, message: 'Bangladeshi phone numbers must be exactly 10 digits' },
      '+886': { length: 9, message: 'Taiwanese phone numbers must be exactly 9 digits' },
      '+960': { length: 7, message: 'Maldivian phone numbers must be exactly 7 digits' },
      '+961': { length: 8, message: 'Lebanese phone numbers must be exactly 8 digits' },
      '+962': { length: 9, message: 'Jordanian phone numbers must be exactly 9 digits' },
      '+963': { length: 9, message: 'Syrian phone numbers must be exactly 9 digits' },
      '+964': { length: 10, message: 'Iraqi phone numbers must be exactly 10 digits' },
      '+965': { length: 8, message: 'Kuwaiti phone numbers must be exactly 8 digits' },
      '+966': { length: 9, message: 'Saudi Arabian phone numbers must be exactly 9 digits' },
      '+967': { length: 9, message: 'Yemeni phone numbers must be exactly 9 digits' },
      '+968': { length: 8, message: 'Omani phone numbers must be exactly 8 digits' },
      '+970': { length: 9, message: 'Palestinian phone numbers must be exactly 9 digits' },
      '+971': { length: 9, message: 'UAE phone numbers must be exactly 9 digits' },
      '+972': { length: 9, message: 'Israeli phone numbers must be exactly 9 digits' },
      '+973': { length: 8, message: 'Bahraini phone numbers must be exactly 8 digits' },
      '+974': { length: 8, message: 'Qatari phone numbers must be exactly 8 digits' },
      '+975': { length: 8, message: 'Bhutanese phone numbers must be exactly 8 digits' },
      '+976': { length: 8, message: 'Mongolian phone numbers must be exactly 8 digits' },
      '+977': { length: 10, message: 'Nepalese phone numbers must be exactly 10 digits' },
      '+992': { length: 9, message: 'Tajik phone numbers must be exactly 9 digits' },
      '+993': { length: 8, message: 'Turkmen phone numbers must be exactly 8 digits' },
      '+994': { length: 9, message: 'Azerbaijani phone numbers must be exactly 9 digits' },
      '+995': { length: 9, message: 'Georgian phone numbers must be exactly 9 digits' },
      '+996': { length: 9, message: 'Kyrgyz phone numbers must be exactly 9 digits' },
      '+998': { length: 9, message: 'Uzbek phone numbers must be exactly 9 digits' }
    };

    const rule = phoneRules[countryCode];
    if (!rule) {
      return { isValid: true, message: '' }; // Unknown country code, skip validation
    }

    if (cleanPhone.length !== rule.length) {
      return { isValid: false, message: rule.message };
    }

    return { isValid: true, message: '' };
  };

  const handlePlaceOrder = async () => {
    // Validate all required fields
    if (!orderDetails.name || !orderDetails.email || !orderDetails.countryCode || !orderDetails.phone || 
        !orderDetails.address || !orderDetails.city || !orderDetails.state || 
        !orderDetails.pincode) {
      alert('Please fill in all required fields');
      return;
    }

    // Enhanced validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    const pincodeRegex = /^[0-9]{6}$/;

    if (!emailRegex.test(orderDetails.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    // Country-specific phone validation
    const phoneValidation = validatePhoneByCountry(orderDetails.countryCode, orderDetails.phone);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      return;
    }

    if (!pincodeRegex.test(orderDetails.pincode)) {
      setPincodeError('Please enter a valid 6-digit pincode');
      return;
    }

    if (orderDetails.name.length < 2) {
      setNameError('Please enter a valid name (min 2 chars)');
      return;
    }

    if (orderDetails.address.length < 10) {
      setAddressError('Please enter a complete address (min 10 chars)');
      return;
    }

    setIsProcessing(true);
    
    try {
      // Prepare cart items for buy now vs regular checkout
      let itemsToSend;
      if (buyNowProductId) {
        // For buy now, send only the single product with its quantity
        itemsToSend = { [buyNowProductId]: cartItems[parseInt(buyNowProductId)] || 1 };
      } else {
        // For regular checkout, send all cart items
        itemsToSend = cartItems;
      }

      // Call the server API to place the order
      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderDetails,
          cartItems: itemsToSend,
          totalPrice: Math.round(totalPrice) // Send as number
        })
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      const result = await response.json();
      console.log('Order placed successfully:', result);
      
      // Clear cart only if not buy now
      if (!buyNowProductId) {
      setCartItems({});
      localStorage.removeItem('cartItems');
      }
      
      setIsProcessing(false);
      setOrderComplete(true);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
      setIsProcessing(false);
    }
  };

  if (orderComplete) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderBottom: '1px solid #e2e8f0',
          padding: '1rem 0',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}>
                🛍️
              </div>
              <h1 style={{ 
                margin: 0, 
                fontSize: '2rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </h1>
            </div>
            <button
              onClick={() => navigate('/home')}
              style={{
                padding: '0.75rem 1.5rem',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
              }}
            >
              Back to Home
            </button>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 80px)',
          padding: '2rem 1rem'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '3rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          textAlign: 'center',
          maxWidth: '500px',
            width: '100%'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '1rem'
          }}>✅</div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1rem'
          }}>Order Placed Successfully!</h1>
          <p style={{
            color: '#6b7280',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Thank you for your purchase! Your order has been confirmed and will be processed shortly.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center'
          }}>
            <button
              onClick={() => navigate('/home')}
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate('/cart')}
              style={{
                padding: '1rem 2rem',
                background: 'transparent',
                color: '#3b82f6',
                border: '2px solid #3b82f6',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              View Orders
            </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        color: '#1a1a1a',
        padding: '1rem 0',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <button
            onClick={() => navigate('/cart')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
                color: '#666',
                padding: '0.5rem',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'rgba(0,0,0,0.1)';
                target.style.color = '#000';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = 'none';
                target.style.color = '#666';
              }}
            >
              ← Back
          </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            fontSize: '1.5rem',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}>
                🛍️
        </div>
              <div style={{ 
                fontSize: '1.8rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.025em'
              }}>
                Shop Stack
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Cart Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}
            onClick={() => navigate('/cart')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              🛒
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </div>
              )}
      </div>

            {/* Wishlist Button */}
            <div style={{
              position: 'relative',
              padding: '0.5rem',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              color: '#888888',
              fontSize: '1.2rem',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => navigate('/wishlist')}
            onMouseOver={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(-2px)';
              target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLDivElement;
              target.style.transform = 'translateY(0)';
              target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            >
              ♡
              {wishlist.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </div>
              )}
            </div>

            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}>
                👤
              </div>
              <div>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em'
                }}>
                  {userData.email?.split('@')[0] || 'Username'}
                </span>
              </div>
            </div>
            
            <button 
              onClick={() => {
                localStorage.removeItem('userAccount');
                navigate('/');
              }}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(-2px)';
                target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 2rem 1rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '2rem 3rem',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #ffffff, #f8fafc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            textAlign: 'center',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)',
            letterSpacing: '-0.02em'
          }}>
            🧾 Checkout
          </h2>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1rem',
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: '2rem'
      }}>
        {/* Order Form */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1.5rem'
          }}>Shipping Information</h2>
          
          <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={orderDetails.name}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: nameError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  if (orderDetails.name.trim().length < 2) {
                    setNameError('Please enter a valid name (min 2 chars)');
                  } else {
                    setNameError('');
                  }
                }}
              />
              {nameError && (
                <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                  {nameError}
                </span>
              )}
            </div>

          <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>Phone Number *</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <select
                name="countryCode"
                value={orderDetails.countryCode}
                onChange={handleInputChange}
                required
                style={{
                  width: '120px',
                  padding: '0.75rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease',
                  backgroundColor: '#ffffff',
                  cursor: 'pointer'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              >
                <option value="+91">🇮🇳 +91</option>
                <option value="+1">🇺🇸 +1</option>
                <option value="+44">🇬🇧 +44</option>
                <option value="+33">🇫🇷 +33</option>
                <option value="+49">🇩🇪 +49</option>
                <option value="+39">🇮🇹 +39</option>
                <option value="+34">🇪🇸 +34</option>
                <option value="+31">🇳🇱 +31</option>
                <option value="+46">🇸🇪 +46</option>
                <option value="+47">🇳🇴 +47</option>
                <option value="+45">🇩🇰 +45</option>
                <option value="+41">🇨🇭 +41</option>
                <option value="+43">🇦🇹 +43</option>
                <option value="+32">🇧🇪 +32</option>
                <option value="+351">🇵🇹 +351</option>
                <option value="+30">🇬🇷 +30</option>
                <option value="+48">🇵🇱 +48</option>
                <option value="+420">🇨🇿 +420</option>
                <option value="+421">🇸🇰 +421</option>
                <option value="+36">🇭🇺 +36</option>
                <option value="+40">🇷🇴 +40</option>
                <option value="+359">🇧🇬 +359</option>
                <option value="+385">🇭🇷 +385</option>
                <option value="+386">🇸🇮 +386</option>
                <option value="+372">🇪🇪 +372</option>
                <option value="+371">🇱🇻 +371</option>
                <option value="+370">🇱🇹 +370</option>
                <option value="+7">🇷🇺 +7</option>
                <option value="+380">🇺🇦 +380</option>
                <option value="+375">🇧🇾 +375</option>
                <option value="+370">🇱🇹 +370</option>
                <option value="+371">🇱🇻 +371</option>
                <option value="+372">🇪🇪 +372</option>
                <option value="+81">🇯🇵 +81</option>
                <option value="+82">🇰🇷 +82</option>
                <option value="+86">🇨🇳 +86</option>
                <option value="+852">🇭🇰 +852</option>
                <option value="+853">🇲🇴 +853</option>
                <option value="+886">🇹🇼 +886</option>
                <option value="+65">🇸🇬 +65</option>
                <option value="+60">🇲🇾 +60</option>
                <option value="+66">🇹🇭 +66</option>
                <option value="+84">🇻🇳 +84</option>
                <option value="+63">🇵🇭 +63</option>
                <option value="+62">🇮🇩 +62</option>
                <option value="+61">🇦🇺 +61</option>
                <option value="+64">🇳🇿 +64</option>
                <option value="+27">🇿🇦 +27</option>
                <option value="+20">🇪🇬 +20</option>
                <option value="+212">🇲🇦 +212</option>
                <option value="+213">🇩🇿 +213</option>
                <option value="+216">🇹🇳 +216</option>
                <option value="+218">🇱🇾 +218</option>
                <option value="+220">🇬🇲 +220</option>
                <option value="+221">🇸🇳 +221</option>
                <option value="+222">🇲🇷 +222</option>
                <option value="+223">🇲🇱 +223</option>
                <option value="+224">🇬🇳 +224</option>
                <option value="+225">🇨🇮 +225</option>
                <option value="+226">🇧🇫 +226</option>
                <option value="+227">🇳🇪 +227</option>
                <option value="+228">🇹🇬 +228</option>
                <option value="+229">🇧🇯 +229</option>
                <option value="+230">🇲🇺 +230</option>
                <option value="+231">🇱🇷 +231</option>
                <option value="+232">🇸🇱 +232</option>
                <option value="+233">🇬🇭 +233</option>
                <option value="+234">🇳🇬 +234</option>
                <option value="+235">🇹🇩 +235</option>
                <option value="+236">🇨🇫 +236</option>
                <option value="+237">🇨🇲 +237</option>
                <option value="+238">🇨🇻 +238</option>
                <option value="+239">🇸🇹 +239</option>
                <option value="+240">🇬🇶 +240</option>
                <option value="+241">🇬🇦 +241</option>
                <option value="+242">🇨🇬 +242</option>
                <option value="+243">🇨🇩 +243</option>
                <option value="+244">🇦🇴 +244</option>
                <option value="+245">🇬🇼 +245</option>
                <option value="+246">🇮🇴 +246</option>
                <option value="+247">🇦🇨 +247</option>
                <option value="+248">🇸🇨 +248</option>
                <option value="+249">🇸🇩 +249</option>
                <option value="+250">🇷🇼 +250</option>
                <option value="+251">🇪🇹 +251</option>
                <option value="+252">🇸🇴 +252</option>
                <option value="+253">🇩🇯 +253</option>
                <option value="+254">🇰🇪 +254</option>
                <option value="+255">🇹🇿 +255</option>
                <option value="+256">🇺🇬 +256</option>
                <option value="+257">🇧🇮 +257</option>
                <option value="+258">🇲🇿 +258</option>
                <option value="+260">🇿🇲 +260</option>
                <option value="+261">🇲🇬 +261</option>
                <option value="+262">🇷🇪 +262</option>
                <option value="+263">🇿🇼 +263</option>
                <option value="+264">🇳🇦 +264</option>
                <option value="+265">🇲🇼 +265</option>
                <option value="+266">🇱🇸 +266</option>
                <option value="+267">🇧🇼 +267</option>
                <option value="+268">🇸🇿 +268</option>
                <option value="+269">🇰🇲 +269</option>
                <option value="+290">🇸🇭 +290</option>
                <option value="+291">🇪🇷 +291</option>
                <option value="+297">🇦🇼 +297</option>
                <option value="+298">🇫🇴 +298</option>
                <option value="+299">🇬🇱 +299</option>
                <option value="+350">🇬🇮 +350</option>
                <option value="+352">🇱🇺 +352</option>
                <option value="+353">🇮🇪 +353</option>
                <option value="+354">🇮🇸 +354</option>
                <option value="+355">🇦🇱 +355</option>
                <option value="+356">🇲🇹 +356</option>
                <option value="+357">🇨🇾 +357</option>
                <option value="+358">🇫🇮 +358</option>
                <option value="+359">🇧🇬 +359</option>
                <option value="+370">🇱🇹 +370</option>
                <option value="+371">🇱🇻 +371</option>
                <option value="+372">🇪🇪 +372</option>
                <option value="+373">🇲🇩 +373</option>
                <option value="+374">🇦🇲 +374</option>
                <option value="+375">🇧🇾 +375</option>
                <option value="+376">🇦🇩 +376</option>
                <option value="+377">🇲🇨 +377</option>
                <option value="+378">🇸🇲 +378</option>
                <option value="+380">🇺🇦 +380</option>
                <option value="+381">🇷🇸 +381</option>
                <option value="+382">🇲🇪 +382</option>
                <option value="+383">🇽🇰 +383</option>
                <option value="+385">🇭🇷 +385</option>
                <option value="+386">🇸🇮 +386</option>
                <option value="+387">🇧🇦 +387</option>
                <option value="+389">🇲🇰 +389</option>
                <option value="+420">🇨🇿 +420</option>
                <option value="+421">🇸🇰 +421</option>
                <option value="+423">🇱🇮 +423</option>
                <option value="+500">🇫🇰 +500</option>
                <option value="+501">🇧🇿 +501</option>
                <option value="+502">🇬🇹 +502</option>
                <option value="+503">🇸🇻 +503</option>
                <option value="+504">🇭🇳 +504</option>
                <option value="+505">🇳🇮 +505</option>
                <option value="+506">🇨🇷 +506</option>
                <option value="+507">🇵🇦 +507</option>
                <option value="+508">🇵🇲 +508</option>
                <option value="+509">🇭🇹 +509</option>
                <option value="+590">🇬🇵 +590</option>
                <option value="+591">🇧🇴 +591</option>
                <option value="+592">🇬🇾 +592</option>
                <option value="+593">🇪🇨 +593</option>
                <option value="+594">🇬🇫 +594</option>
                <option value="+595">🇵🇾 +595</option>
                <option value="+596">🇲🇶 +596</option>
                <option value="+597">🇸🇷 +597</option>
                <option value="+598">🇺🇾 +598</option>
                <option value="+599">🇧🇶 +599</option>
                <option value="+670">🇹🇱 +670</option>
                <option value="+672">🇦🇶 +672</option>
                <option value="+673">🇧🇳 +673</option>
                <option value="+674">🇳🇷 +674</option>
                <option value="+675">🇵🇬 +675</option>
                <option value="+676">🇹🇴 +676</option>
                <option value="+677">🇸🇧 +677</option>
                <option value="+678">🇻🇺 +678</option>
                <option value="+679">🇫🇯 +679</option>
                <option value="+680">🇵🇼 +680</option>
                <option value="+681">🇼🇫 +681</option>
                <option value="+682">🇨🇰 +682</option>
                <option value="+683">🇳🇺 +683</option>
                <option value="+684">🇦🇸 +684</option>
                <option value="+685">🇼🇸 +685</option>
                <option value="+686">🇰🇮 +686</option>
                <option value="+687">🇳🇨 +687</option>
                <option value="+688">🇹🇻 +688</option>
                <option value="+689">🇵🇫 +689</option>
                <option value="+690">🇹🇰 +690</option>
                <option value="+691">🇫🇲 +691</option>
                <option value="+692">🇲🇭 +692</option>
                <option value="+850">🇰🇵 +850</option>
                <option value="+852">🇭🇰 +852</option>
                <option value="+853">🇲🇴 +853</option>
                <option value="+855">🇰🇭 +855</option>
                <option value="+856">🇱🇦 +856</option>
                <option value="+880">🇧🇩 +880</option>
                <option value="+886">🇹🇼 +886</option>
                <option value="+960">🇲🇻 +960</option>
                <option value="+961">🇱🇧 +961</option>
                <option value="+962">🇯🇴 +962</option>
                <option value="+963">🇸🇾 +963</option>
                <option value="+964">🇮🇶 +964</option>
                <option value="+965">🇰🇼 +965</option>
                <option value="+966">🇸🇦 +966</option>
                <option value="+967">🇾🇪 +967</option>
                <option value="+968">🇴🇲 +968</option>
                <option value="+970">🇵🇸 +970</option>
                <option value="+971">🇦🇪 +971</option>
                <option value="+972">🇮🇱 +972</option>
                <option value="+973">🇧🇭 +973</option>
                <option value="+974">🇶🇦 +974</option>
                <option value="+975">🇧🇹 +975</option>
                <option value="+976">🇲🇳 +976</option>
                <option value="+977">🇳🇵 +977</option>
                <option value="+992">🇹🇯 +992</option>
                <option value="+993">🇹🇲 +993</option>
                <option value="+994">🇦🇿 +994</option>
                <option value="+995">🇬🇪 +995</option>
                <option value="+996">🇰🇬 +996</option>
                <option value="+998">🇺🇿 +998</option>
              </select>
              <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }}>
              <input
                type="tel"
                name="phone"
                value={orderDetails.phone}
                onChange={handleInputChange}
                required
                  maxLength={15}
                style={{
                  padding: '0.75rem',
                    border: phoneError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    // Real-time validation
                    if (orderDetails.phone && orderDetails.countryCode) {
                      const validation = validatePhoneByCountry(orderDetails.countryCode, orderDetails.phone);
                      setPhoneError(validation.isValid ? '' : validation.message);
                    }
                  }}
                />
                {phoneError && (
                  <span style={{
                    marginTop: '0.25rem',
                    color: '#ef4444',
                    fontSize: '0.75rem',
                    lineHeight: '1rem',
                    fontWeight: 500
                  }}>
                    {phoneError}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>Email Address *</label>
            <input
              type="email"
              name="email"
              value={orderDetails.email}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: emailError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                setEmailError(emailRegex.test(orderDetails.email) ? '' : 'Please enter a valid email address');
              }}
            />
            {emailError && (
              <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                {emailError}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>Address *</label>
            <textarea
              name="address"
              value={orderDetails.address}
              onChange={(e) => setOrderDetails(prev => ({ ...prev, address: e.target.value }))}
              required
              rows={3}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: addressError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '1rem',
                resize: 'vertical',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                setAddressError(orderDetails.address.trim().length < 10 ? 'Please enter a complete address (min 10 chars)' : '');
              }}
            />
            {addressError && (
              <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                {addressError}
              </span>
            )}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem',
            marginBottom: '1rem'
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>City *</label>
              <input
                type="text"
                name="city"
                value={orderDetails.city}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: cityError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  setCityError(orderDetails.city.trim().length < 2 ? 'Please enter a valid city' : '');
                }}
              />
              {cityError && (
                <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                  {cityError}
                </span>
              )}
            </div>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>State *</label>
              <input
                type="text"
                name="state"
                value={orderDetails.state}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: stateError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  setStateError(orderDetails.state.trim().length < 2 ? 'Please enter a valid state' : '');
                }}
              />
              {stateError && (
                <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                  {stateError}
                </span>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>Pincode *</label>
              <input
                type="text"
                name="pincode"
                value={orderDetails.pincode}
                onChange={handleInputChange}
                required
              maxLength={6}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: pincodeError ? '2px solid #ef4444' : '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  const pincodeRegex = /^[0-9]{6}$/;
                  setPincodeError(pincodeRegex.test(orderDetails.pincode) ? '' : 'Please enter a valid 6-digit pincode');
                }}
              />
              {pincodeError && (
                <span style={{ marginTop: '0.25rem', color: '#ef4444', fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 500 }}>
                  {pincodeError}
                </span>
              )}
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>Payment Method *</label>
          
          <select
            name="paymentMethod"
            value={orderDetails.paymentMethod}
            onChange={handleInputChange}
              required
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '1rem',
                transition: 'all 0.3s ease',
                backgroundColor: '#ffffff',
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%236b7280\' d=\'M6 9L1 4h10z\'/%3E%3C/svg%3E")',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 0.75rem center',
                backgroundSize: '12px',
                paddingRight: '2.5rem',
                WebkitAppearance: 'none',
                MozAppearance: 'none',
                appearance: 'none',
                cursor: 'pointer'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            >
              <option value="card" style={{ padding: '0.75rem', fontSize: '1rem', backgroundColor: '#ffffff' }}>💳 Credit/Debit Card</option>
              <option value="upi" style={{ padding: '0.75rem', fontSize: '1rem', backgroundColor: '#ffffff' }}>📱 UPI Payment</option>
              <option value="netbanking" style={{ padding: '0.75rem', fontSize: '1rem', backgroundColor: '#ffffff' }}>🏦 Net Banking</option>
              <option value="cod" style={{ padding: '0.75rem', fontSize: '1rem', backgroundColor: '#ffffff' }}>💰 Cash on Delivery</option>
          </select>
          </div>
        </div>

        {/* Order Summary */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          height: 'fit-content'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1.5rem'
          }}>Order Summary</h2>

          {cartProducts.map((product) => {
            if (!product) return null;
            
            const currentQuantity = cartItems[product.id] || 1;
            const updateQuantity = (delta: number) => {
              setCartItems(prev => {
                const currentQty = prev[product.id] || 1;
                const newQty = currentQty + delta;
                if (newQty <= 0) return prev;
                const newCartItems = {
                  ...prev,
                  [product.id]: newQty
                };
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return newCartItems;
              });
            };

            return (
            <div key={product.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 0',
              borderBottom: '1px solid #f1f5f9'
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '0.25rem'
                }}>{product.name}</h4>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginTop: '0.25rem'
                  }}>
                    <span style={{
                  fontSize: '0.75rem',
                      color: '#6b7280',
                      fontWeight: '500'
                    }}>
                      Quantity:
                    </span>
                    <button
                      onClick={() => updateQuantity(-1)}
                      disabled={currentQuantity <= 1}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        border: '1px solid #d1d5db',
                        background: currentQuantity <= 1 ? '#f3f4f6' : 'white',
                        cursor: currentQuantity <= 1 ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        color: currentQuantity <= 1 ? '#9ca3af' : '#374151',
                        transition: 'all 0.2s'
                      }}
                    >
                      −
                    </button>
                    <span style={{
                      fontSize: '0.75rem',
                      color: '#374151',
                      fontWeight: '600',
                      minWidth: '20px',
                      textAlign: 'center'
                    }}>
                      {currentQuantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(1)}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        border: '1px solid #d1d5db',
                        background: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        color: '#374151',
                        transition: 'all 0.2s'
                      }}
                    >
                      +
                    </button>
              </div>
                </div>
                <div style={{ textAlign: 'right' }}>
              <p style={{
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#1f2937'
                  }}>
                    ₹{(parseFloat(product.price.replace('₹', '').replace(/,/g, '')) * currentQuantity).toLocaleString()}
                  </p>
                  {currentQuantity > 1 && (
                    <p style={{
                      fontSize: '0.7rem',
                      color: '#9ca3af',
                      marginTop: '0.25rem'
                    }}>
                      {product.price} each
                    </p>
                  )}
            </div>
              </div>
            );
          })}

          <div style={{
            padding: '1rem 0',
            borderTop: '2px solid #e5e7eb',
            marginTop: '1rem'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '0.5rem'
            }}>
              <span style={{ color: '#6b7280' }}>Subtotal:</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '0.5rem'
            }}>
              <span style={{ color: '#6b7280' }}>Shipping:</span>
              <span>₹0</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#1f2937'
            }}>
              <span>Total:</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address}
            style={{
              width: '100%',
              padding: '1rem',
              background: (isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address)
                ? '#9ca3af'
                : 'linear-gradient(135deg, #10b981, #059669)',
              color: (isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address)
                ? '#6b7280'
                : 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: (isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address)
                ? 'not-allowed'
                : 'pointer',
              opacity: (isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address)
                ? 0.9
                : 1,
              filter: (isProcessing || !orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address)
                ? 'blur(0.4px)'
                : 'none',
              transition: 'all 0.3s ease',
              marginTop: '1.5rem'
            }}
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}

export default App;