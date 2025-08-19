import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://udevtime:Usman11801@cluster0.6vrtls1.mongodb.net/tahaecom?retryWrites=true&w=majority";

// Define the Order schema for debugging
const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "on_the_way", "delivered"],
    default: "pending",
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending",
  },
});

const orderSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  orderItems: {
    type: [orderItemSchema],
    required: true,
    validate: {
      validator: function (items) {
        return items && items.length > 0;
      },
      message: "Order must contain at least one item",
    },
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  commission: {
    type: Number,
    required: true,
    min: 0,
  },
  buyerName: {
    type: String,
    required: true,
  },
  buyerEmail: {
    type: String,
    required: true,
  },
  buyerPhone: {
    type: String,
    required: true,
  },
  buyerAddress: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "on_the_way", "delivered"],
    default: "pending",
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending",
  },
  transactionId: String,
  seenBySeller: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

async function debugOrder() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find the specific order that was just processed
    const orderId = '68a3c6ed28da9a2575235888';
    const order = await Order.findById(orderId);
    
    if (!order) {
      console.log('❌ Order not found');
      return;
    }

    console.log('📦 Order details:');
    console.log('Order ID:', order._id);
    console.log('Overall Status:', order.status);
    console.log('Overall Payment Status:', order.paymentStatus);
    console.log('Order Items:');
    
    order.orderItems.forEach((item, index) => {
      console.log(`  Item ${index + 1}:`);
      console.log(`    Product ID: ${item.productId}`);
      console.log(`    Title: ${item.title}`);
      console.log(`    Quantity: ${item.quantity}`);
      console.log(`    Price: ${item.price}`);
      console.log(`    Status: ${item.status || 'undefined'}`);
      console.log(`    Payment Status: ${item.paymentStatus || 'undefined'}`);
      console.log(`    Has status field: ${item.hasOwnProperty('status')}`);
      console.log(`    Has paymentStatus field: ${item.hasOwnProperty('paymentStatus')}`);
    });

    // Check if the order items have the status fields in the schema
    console.log('\n🔍 Schema check:');
    const orderObj = order.toObject();
    console.log('Order object keys:', Object.keys(orderObj));
    if (orderObj.orderItems && orderObj.orderItems.length > 0) {
      console.log('First item keys:', Object.keys(orderObj.orderItems[0]));
    }

  } catch (error) {
    console.error('❌ Debug failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run debug
debugOrder(); 