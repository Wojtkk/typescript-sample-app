import { User } from './User';
import { Product } from './Product';

export interface OrderItem {
  product: Product;
  quantity: number;
  priceAtPurchase: number;
}

export enum OrderStatus {
  Pending = 'PENDING',
  Processing = 'PROCESSING',
  Shipped = 'SHIPPED',
  Delivered = 'DELIVERED',
  Cancelled = 'CANCELLED',
}

/**
 * Represents a customer order
 */
export class Order {
  private id: string;
  private user: User;
  private items: OrderItem[];
  private status: OrderStatus;
  private createdAt: Date;
  private total: number;

  constructor(id: string, user: User) {
    this.id = id;
    this.user = user;
    this.items = [];
    this.status = OrderStatus.Pending;
    this.createdAt = new Date();
    this.total = 0;
  }

  /**
   * Get order ID
   */
  getId(): string {
    return this.id;
  }

  /**
   * Add item to order
   */
  addItem(product: Product, quantity: number): void {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }

    if (!product.isInStock()) {
      throw new Error(`Product ${product.getName()} is out of stock`);
    }

    const reserved = product.reserveStock(quantity);
    if (!reserved) {
      throw new Error(`Insufficient stock for ${product.getName()}`);
    }

    const orderItem: OrderItem = {
      product,
      quantity,
      priceAtPurchase: product.getPrice(),
    };

    this.items.push(orderItem);
    this.recalculateTotal();
  }

  /**
   * Remove item from order
   */
  removeItem(productId: string): void {
    const index = this.items.findIndex(item => item.product.getId() === productId);
    if (index !== -1) {
      this.items.splice(index, 1);
      this.recalculateTotal();
    }
  }

  /**
   * Recalculate order total
   */
  private recalculateTotal(): void {
    this.total = 0;
    for (const item of this.items) {
      this.total += item.priceAtPurchase * item.quantity;
    }
  }

  /**
   * Get order total
   */
  getTotal(): number {
    return this.total;
  }

  /**
   * Update order status
   */
  updateStatus(newStatus: OrderStatus): void {
    this.status = newStatus;
  }

  /**
   * Get order status
   */
  getStatus(): OrderStatus {
    return this.status;
  }

  /**
   * Get order summary
   */
  getSummary(): string {
    const userName = this.user.getDisplayName();
    const itemCount = this.items.length;
    return `Order ${this.id} for ${userName}: ${itemCount} items, total $${this.total.toFixed(2)}`;
  }

  /**
   * Check if order can be cancelled
   */
  canBeCancelled(): boolean {
    return this.status === OrderStatus.Pending || this.status === OrderStatus.Processing;
  }
}
