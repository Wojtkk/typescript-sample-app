# TypeScript Sample Application

A sample e-commerce application written in TypeScript, designed to showcase code analysis capabilities.

## Features

- **User Management**: User class with profile management
- **Product Catalog**: Product inventory with stock management
- **Order Processing**: Complete order lifecycle management
- **Service Layer**: Order service with async operations
- **Utility Functions**: Helper functions for common operations

## Structure

```
src/
├── models/
│   ├── User.ts         # User model with profile management
│   ├── Product.ts      # Product model with inventory
│   └── Order.ts        # Order model with items
├── services/
│   └── OrderService.ts # Order management service
├── utils/
│   └── helpers.ts      # Utility functions
└── index.ts           # Application entry point
```

## Build & Run

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Run the application
npm start

# Build and run in one command
npm run dev
```

## Code Metrics

- **Classes**: User, Product, Order, OrderService
- **Methods**: 30+ methods across all classes
- **Functions**: Helper utility functions
- **Cyclomatic Complexity**: Various complexity levels for testing
- **Async Operations**: Service layer with async/await

## Purpose

This sample project is designed for testing code analysis tools, particularly:
- Call graph generation
- Method extraction
- Cyclomatic complexity calculation
- Control flow analysis
- Module detection
