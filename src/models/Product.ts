/**
 * Product category enumeration
 */
export enum ProductCategory {
  Electronics = 'ELECTRONICS',
  Clothing = 'CLOTHING',
  Books = 'BOOKS',
  Food = 'FOOD',
}

/**
 * Represents a product in the inventory
 */
export class Product {
  private id: string;
  private name: string;
  private price: number;
  private category: ProductCategory;
  private stock: number;

  constructor(id: string, name: string, price: number, category: ProductCategory) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = 0;
  }

  /**
   * Get product ID
   */
  getId(): string {
    return this.id;
  }

  /**
   * Get product name
   */
  getName(): string {
    return this.name;
  }

  /**
   * Get product price
   */
  getPrice(): number {
    return this.price;
  }

  /**
   * Update product price
   */
  updatePrice(newPrice: number): void {
    if (newPrice < 0) {
      throw new Error('Price cannot be negative');
    }
    this.price = newPrice;
  }

  /**
   * Add stock to product
   */
  addStock(quantity: number): void {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    this.stock += quantity;
  }

  /**
   * Check if product is in stock
   */
  isInStock(): boolean {
    return this.stock > 0;
  }

  /**
   * Reserve product stock
   */
  reserveStock(quantity: number): boolean {
    if (quantity > this.stock) {
      return false;
    }
    this.stock -= quantity;
    return true;
  }

  /**
   * Calculate discounted price
   */
  calculateDiscountedPrice(discountPercent: number): number {
    if (discountPercent < 0 || discountPercent > 100) {
      throw new Error('Invalid discount percentage');
    }
    return this.price * (1 - discountPercent / 100);
  }
}
