import mongoose from 'mongoose';

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taha-ecom';

async function addProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Define product schema
    const productSchema = new mongoose.Schema({
      title: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true, min: 0 },
      image: { type: String, required: true },
      category: { type: String, required: true },
      isActive: { type: Boolean, default: true },
    }, { timestamps: true });

    const Product = mongoose.model('Product', productSchema);

    // Additional sample products
    const additionalProducts = [
      {
        title: 'Smart Watch',
        description: 'Fitness tracking smartwatch with heart rate monitor and GPS',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        category: 'Electronics',
      },
      {
        title: 'Wireless Earbuds',
        description: 'True wireless earbuds with active noise cancellation',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
        category: 'Electronics',
      },
      {
        title: 'Laptop Backpack',
        description: 'Water-resistant laptop backpack with multiple compartments',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        category: 'Accessories',
      },
      {
        title: 'Gaming Mouse Pad',
        description: 'Large RGB gaming mouse pad with non-slip base',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
        category: 'Accessories',
      },
      {
        title: 'USB Hub',
        description: '7-port USB 3.0 hub with power adapter',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Electronics',
      },
      {
        title: 'Monitor Stand',
        description: 'Adjustable monitor stand for dual monitors',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        category: 'Accessories',
      },
      {
        title: 'Bluetooth Keyboard',
        description: 'Slim wireless keyboard with rechargeable battery',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
        category: 'Electronics',
      },
      {
        title: 'Phone Mount',
        description: 'Flexible phone mount for car dashboard',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        category: 'Accessories',
      },
      {
        title: 'Portable SSD',
        description: '1TB portable SSD with USB-C connection',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Electronics',
      },
      {
        title: 'Cable Ties',
        description: '100-piece cable management ties in various colors',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Accessories',
      },
      {
        title: 'Wireless Charging Stand',
        description: 'Fast wireless charging stand for phone and watch',
        price: 44.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Electronics',
      },
      {
        title: 'Desk Organizer',
        description: 'Multi-compartment desk organizer for office supplies',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        category: 'Accessories',
      },
      {
        title: 'Bluetooth Speaker',
        description: 'Waterproof portable speaker with 360° sound',
        price: 69.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        category: 'Electronics',
      },
      {
        title: 'Laptop Cooling Pad',
        description: 'USB-powered laptop cooling pad with adjustable fan speed',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        category: 'Accessories',
      },
      {
        title: 'Wireless Presenter',
        description: 'Professional wireless presenter with laser pointer',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
        category: 'Accessories',
      },
      {
        title: 'Phone Case',
        description: 'Shockproof phone case with kickstand',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=400',
        category: 'Accessories',
      },
      {
        title: 'Tablet Stand',
        description: 'Adjustable tablet stand for reading and typing',
        price: 22.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
        category: 'Accessories',
      },
      {
        title: 'Bluetooth Adapter',
        description: 'USB Bluetooth adapter for computers',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Electronics',
      },
      {
        title: 'Cable Organizer',
        description: 'Silicone cable organizer for multiple devices',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        category: 'Accessories',
      },
      {
        title: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with silent clicks',
        price: 32.99,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
        category: 'Electronics',
      }
    ];

    let addedCount = 0;
    for (const product of additionalProducts) {
      const exists = await Product.findOne({ title: product.title });
      if (!exists) {
        await Product.create(product);
        console.log(`Product added: ${product.title}`);
        addedCount++;
      }
    }

    console.log(`\nAdded ${addedCount} new products to the catalog!`);
    console.log('Total products in catalog:', await Product.countDocuments());

  } catch (error) {
    console.error('Error adding products:', error);
  } finally {
    await mongoose.disconnect();
  }
}

addProducts(); 