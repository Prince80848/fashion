import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { allProducts } from '../context/AppContext';

const outfits = allProducts.slice(0, 12).map(p => ({
  id: p.id,
  name: p.name,
  image: p.image,
  price: p.price,
  originalPrice: p.originalPrice,
}));

function TryOn() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const { addToCart } = useApp();

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleTryOn = () => {
    if (!uploadedImage || !selectedOutfit) return;
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowResult(true);
    }, 2500);
  };

  const resetAll = () => {
    setUploadedImage(null);
    setSelectedOutfit(null);
    setShowResult(false);
    setIsProcessing(false);
  };

  const handleAddToCart = () => {
    if (selectedOutfit) {
      const product = allProducts.find(p => p.id === selectedOutfit.id);
      if (product) {
        addToCart(product);
      }
    }
  };

  return (
    <div className="tryon-page page-enter" id="tryon-page">
      {/* Header */}
      <div className="tryon-header" id="tryon-header">
        <h1>✨ Virtual Try-On</h1>
        <p>Upload your selfie, pick an outfit, and see the magic happen!</p>
      </div>

      <div className="tryon-container" id="tryon-container">
        {/* Left: Upload / Preview */}
        <div>
          <div
            className={`tryon-upload-area ${dragOver ? 'dragover' : ''} ${uploadedImage ? 'has-image' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => !uploadedImage && fileInputRef.current?.click()}
            id="tryon-upload-area"
          >
            {!uploadedImage ? (
              <>
                <div className="tryon-upload-icon">📸</div>
                <h3 className="tryon-upload-title">Upload Your Selfie</h3>
                <p className="tryon-upload-subtitle">
                  Drag & drop your photo here, or click to browse.<br />
                  For best results, use a clear front-facing photo.
                </p>
                <button className="tryon-upload-btn" id="tryon-upload-btn" type="button">
                  📷 Choose Photo
                </button>
              </>
            ) : (
              <div className="tryon-preview">
                <img src={showResult && selectedOutfit ? selectedOutfit.image : uploadedImage} alt="Your photo" />
                {showResult && (
                  <div className="tryon-preview-overlay">
                    <button
                      className="tryon-preview-btn btn-pink"
                      onClick={resetAll}
                      style={{ fontSize: '0.85rem', padding: '10px 16px' }}
                    >
                      🔄 Try Another
                    </button>
                    <button
                      className="tryon-preview-btn btn-primary"
                      onClick={handleAddToCart}
                      style={{ fontSize: '0.85rem', padding: '10px 16px' }}
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                )}
                {!showResult && (
                  <div className="tryon-preview-overlay">
                    <button
                      className="tryon-preview-btn btn-secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedImage(null);
                      }}
                      style={{ fontSize: '0.85rem', padding: '10px 16px', background: 'rgba(255,255,255,0.9)' }}
                    >
                      ✕ Remove
                    </button>
                  </div>
                )}
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => handleFileSelect(e.target.files[0])}
              id="tryon-file-input"
            />
          </div>

          {/* Processing Animation */}
          {isProcessing && (
            <div style={{
              textAlign: 'center',
              padding: '32px',
              background: 'var(--color-white)',
              borderRadius: '20px',
              marginTop: '16px',
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                border: '4px solid var(--color-gray)',
                borderTopColor: 'var(--color-pink)',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px',
              }}></div>
              <p style={{ fontWeight: 600 }}>✨ Working the magic...</p>
              <p style={{ color: 'var(--color-gray-dark)', fontSize: '0.85rem' }}>
                Generating your virtual try-on look
              </p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {/* Try-On Button */}
          {uploadedImage && selectedOutfit && !showResult && !isProcessing && (
            <button
              className="btn-pink"
              onClick={handleTryOn}
              style={{ width: '100%', marginTop: '16px', justifyContent: 'center', padding: '16px' }}
              id="tryon-generate-btn"
            >
              ✨ Generate Try-On Look
            </button>
          )}
        </div>

        {/* Right: Outfit Selection */}
        <div className="tryon-outfits" id="tryon-outfits">
          <h3>👗 Select an Outfit</h3>
          <p style={{ color: 'var(--color-gray-dark)', fontSize: '0.85rem', marginBottom: '16px' }}>
            Choose any outfit to virtually try on
          </p>
          <div className="tryon-outfit-grid">
            {outfits.map(outfit => (
              <div
                key={outfit.id}
                className={`tryon-outfit-item ${selectedOutfit?.id === outfit.id ? 'selected' : ''}`}
                onClick={() => setSelectedOutfit(outfit)}
                id={`outfit-${outfit.id}`}
              >
                <img src={outfit.image} alt={outfit.name} />
              </div>
            ))}
          </div>

          {selectedOutfit && (
            <div style={{
              marginTop: '20px',
              padding: '16px',
              background: 'var(--color-pink-lightest)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <img
                src={selectedOutfit.image}
                alt={selectedOutfit.name}
                style={{ width: 50, height: 65, borderRadius: 8, objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selectedOutfit.name}</div>
                <div style={{ color: 'var(--color-pink)', fontWeight: 700 }}>₹{selectedOutfit.price}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TryOn;
