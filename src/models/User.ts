export interface Address {
  street: string;
  city: string;
  zipCode: string;
  country: string;
}

/**
 * Represents a user in the system
 */
export class User {
  private id: string;
  private email: string;
  private name: string;
  private address?: Address;
  private createdAt: Date;

  constructor(id: string, email: string, name: string) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.createdAt = new Date();
  }

  /**
   * Get user ID
   */
  getId(): string {
    return this.id;
  }

  /**
   * Get user email
   */
  getEmail(): string {
    return this.email;
  }

  /**
   * Get user name
   */
  getName(): string {
    return this.name;
  }

  /**
   * Update user address
   */
  updateAddress(address: Address): void {
    this.address = address;
  }

  /**
   * Check if user has complete profile
   */
  hasCompleteProfile(): boolean {
    if (!this.name || !this.email) {
      return false;
    }
    if (!this.address) {
      return false;
    }
    return true;
  }

  /**
   * Get user display name with email
   */
  getDisplayName(): string {
    return `${this.name} (${this.email})`;
  }
}
