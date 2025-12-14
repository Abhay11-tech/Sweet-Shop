# Sweet Shop Application

A modern, responsive e-commerce application for an Indian Sweet Shop. This project is built with React, TypeScript, and Vite, featuring a beautiful UI designed with Tailwind CSS and Shadcn UI.

## Project Explanation

This application serves as an online storefront for a boutique sweet shop. It allows customers to:
- Browse a curated collection of authentic Indian sweets (Gulab Jamun, Kaju Katli, Rasgulla, etc.).
- Filter products by category and price range.
- Add items to a shopping cart.
- Manage cart quantities and view the total price in Indian Rupees (₹).
- Experience a smooth, responsive user interface with reliable performance.

Key features include:
- **Mock Data Engine**: A robust local data simulation that mimics backend responses with realistic network delays.
- **Cart System**: A fully functional shopping cart using React Context API and LocalStorage for persistence.
- **Localization**: Tailored for the Indian market with ₹ currency and cultural specific content.

## Setup Instructions

To run this project locally, follow these steps:

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <YOUR_GIT_URL>
    cd cloud-native-react-main
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```

4.  **Open Application**
    Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:8080`).

## Screenshots

### Landing Page
![Landing Page](./public/screenshot/Landing%20Page.png)

### Shop Page (Home)
![Home Page](./public/screenshot/Home%20page.png)

### Cart Interaction
![Cart Page](./public/screenshot/Cart%20page.png)

### Authentication
![Login Page](./public/screenshot/Log%20in%20page.png)

### Purchase History
![Purchase History](./public/screenshot/Purchase%20History.png)

## My AI Usage

This project was developed with the assistance of advanced AI coding tools.

### AI Tools Used
- **Google Antigravity / Gemini**: Used as the primary pair-programmer and code generation assistant.

### How I Used Them
- **Brainstorming & Planning**: I used the AI to analyze the existing codebase and create implementation plans for the "Demo Data" feature and the "Shopping Cart" architecture.
- **Code Generation**:
    - Asked the AI to generate the `CartContext.tsx` to handle complex state management (add/remove/update logic).
    - Requested the creation of the `CartSheet` component using existing Shadcn UI primitives.
    - Used the AI to generate realistic mock data for Indian sweets, including sourcing specific Unsplash image URLs for "Gulab Jamun", "Kaju Katli", etc.
- **Debugging & Refactoring**:
    - I used the AI to identify why the purchase flow was failing and refactored it into a "Add to Cart" flow.
    - Asked the AI to handle the localization refactor, replacing all instances of `$` with `₹` across multiple components.

### Reflection
AI significantly accelerated the development workflow. It handled the boilerplate setup for Context and UI components rapidly, allowing me to focus on the business logic and user experience. The ability to ask the AI to "find high-quality images for Indian sweets" and have it automatically fetch and update the code was a major time-saver compared to manual asset hunting. The standard cart functionality, which usually takes hours to implement correctly (persistence, state sync), was completed in minutes with high reliability.
