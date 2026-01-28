# Product Images

Place your product images in this folder (`client/public/images/`) with the following naming convention:

## Required Image Files:

1. `iphone15pro.jpg` - iPhone 15 Pro image
2. `samsung-galaxy-s24.jpg` - Samsung Galaxy S24 image
3. `macbook-air-m3.jpg` - MacBook Air M3 image
4. `nike-air-max.jpg` - Nike Air Max shoes image
5. `adidas-tshirt.jpg` - Adidas T-Shirt image
6. `sony-headphones.jpg` - Sony WH-1000XM5 headphones image
7. `kitchen-mixer.jpg` - Kitchen Mixer image
8. `fitness-tracker.jpg` - Fitness Tracker image
9. `hyperx-headset.jpg` - HyperX Cloud III Gaming Headset image
10. `wireless-mouse.jpg` - Wireless Mouse image
11. `boat-speaker.jpg` - boAt Stone Arc Pro Plus Speaker image
12. `apple-watch-se3.jpg` - Apple Watch SE 3 image
13. `samsung-tv-65.jpg` - Samsung 65" OLED TV image

## Image Requirements:
- Format: JPG, PNG, or WebP
- Recommended size: 400x400px or larger
- Good quality and clear product photos
- Consistent lighting and background

## How to Add Images:
1. **Option 1**: Add your actual product images to this folder with the exact names above
2. **Option 2**: Use the placeholder generator by opening `generate-placeholders.html` in your browser
3. **Option 3**: Copy the `placeholder.svg` file and rename it for each product (e.g., `iphone15pro.svg`)

## Vite Structure:
Images in the `public` folder are served from the root URL (`/images/filename.jpg`)

## Testing:
- If images are missing, the app will show emoji fallbacks
- Check browser console for any 404 errors
- Images should load automatically when placed in this folder
