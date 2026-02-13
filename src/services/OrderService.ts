import { Order, OrderStatus } from '../models/Order';
import { User } from '../models/User';
import { Product } from '../models/Product';
import { generateId } from '../utils/helpers';

/**
 * Service for managing orders
 */
export class OrderService {
  private orders: Map<string, Order>;

  constructor() {
    this.orders = new Map();
  }

  /**
   * Create a new order
   */
  async createOrder(user: User): Promise<Order> {
    const orderId = generateId();
    const order = new Order(orderId, user);
    this.orders.set(orderId, order);

    console.log(`Created order ${orderId} for user ${user.getName()}`);
    return order;
  }

  /**
   * Add product to order
   */
  async addProductToOrder(orderId: string, product: Product, quantity: number): Promise<void> {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error(`Order ${orderId} not found`);
    }

    order.addItem(product, quantity);
    console.log(`Added ${quantity}x ${product.getName()} to order ${orderId}`);
  }

  /**
   * Process order payment
   */
  async processPayment(orderId: string): Promise<boolean> {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error(`Order ${orderId} not found`);
    }

    if (order.getTotal() <= 0) {
      return false;
    }

    order.updateStatus(OrderStatus.Processing);
    console.log(`Processing payment for order ${orderId}`);

    // Simulate payment processing
    await this.simulateDelay(1000);

    order.updateStatus(OrderStatus.Shipped);
    return true;
  }

  /**
   * Cancel an order
   */
  async cancelOrder(orderId: string): Promise<boolean> {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error(`Order ${orderId} not found`);
    }

    if (!order.canBeCancelled()) {
      return false;
    }

    order.updateStatus(OrderStatus.Cancelled);
    console.log(`Cancelled order ${orderId}`);
    return true;
  }

  /**
   * Get order by ID
   */
  getOrder(orderId: string): Order | undefined {
    return this.orders.get(orderId);
  }

  /**
   * List all orders
   */
  getAllOrders(): Order[] {
    return Array.from(this.orders.values());
  }

  /**
   * Simulate async delay
   */
  private async simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
