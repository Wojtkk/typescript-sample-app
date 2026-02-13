import { User } from './models/User';
import { Product, ProductCategory } from './models/Product';
import { OrderService } from './services/OrderService';
import { formatCurrency, isValidEmail } from './utils/helpers';

/**
 * Main application entry point
 */
async function main(): Promise<void> {
  console.log('=== E-Commerce Sample Application ===\n');

  // Create a user
  const userEmail = 'john.doe@example.com';
  if (!isValidEmail(userEmail)) {
    throw new Error('Invalid email');
  }

  const user = new User('user-1', userEmail, 'John Doe');
  user.updateAddress({
    street: '123 Main St',
    city: 'New York',
    zipCode: '10001',
    country: 'USA',
  });

  console.log(`Created user: ${user.getDisplayName()}`);
  console.log(`Profile complete: ${user.hasCompleteProfile()}\n`);

  // Create products
  const laptop = new Product('prod-1', 'Laptop', 999.99, ProductCategory.Electronics);
  laptop.addStock(10);

  const book = new Product('prod-2', 'TypeScript Handbook', 29.99, ProductCategory.Books);
  book.addStock(50);

  const shirt = new Product('prod-3', 'T-Shirt', 19.99, ProductCategory.Clothing);
  shirt.addStock(100);

  console.log(`Product: ${laptop.getName()} - ${formatCurrency(laptop.getPrice())}`);
  console.log(`Discounted: ${formatCurrency(laptop.calculateDiscountedPrice(10))}\n`);

  // Create order service
  const orderService = new OrderService();

  // Create an order
  const order = await orderService.createOrder(user);
  console.log('');

  // Add items to order
  await orderService.addProductToOrder(order.getId(), laptop, 1);
  await orderService.addProductToOrder(order.getId(), book, 2);
  await orderService.addProductToOrder(order.getId(), shirt, 3);

  console.log(`\n${order.getSummary()}`);
  console.log(`Total: ${formatCurrency(order.getTotal())}\n`);

  // Process payment
  const paymentSuccess = await orderService.processPayment(order.getId());
  if (paymentSuccess) {
    console.log('✓ Payment processed successfully');
    console.log(`Order status: ${order.getStatus()}`);
  }

  console.log('\n=== Application Complete ===');
}

// Run the application
main().catch(error => {
  console.error('Application error:', error);
  process.exit(1);
});
