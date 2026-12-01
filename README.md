# LUMORA — Perfect Stays

A premium hotel discovery and booking experience built with React, TypeScript and modern frontend technologies.

## Overview

**LUMORA** is a hotel discovery and booking web application designed to help travellers explore beautiful stays across different destinations in India.

Users can browse hotels, search by destination, filter stays, view hotel details, manage their booking cart, enter traveller information and complete a simulated booking process.

The application features a premium **Midnight Plum Luxury** design theme with an elegant and responsive user interface.

## Features

- **Hotel Discovery:** Explore 25 hotel listings across multiple Indian destinations.
- **Search and Filters:** Search hotels by destination and filter by category and price.
- **Hotel Details:** View hotel descriptions, amenities, ratings and pricing.
- **Favourites:** Save favourite hotels.
- **Cart Management:** Add hotels, remove stays and update the number of nights.
- **Persistent Cart:** Cart information is stored using Local Storage.
- **Dynamic Traveller Form:** Add and remove traveller details with React Hook Form.
- **Form Validation:** Validate traveller information using Zod.
- **Protected Routes:** Restrict checkout and confirmation pages based on booking progress.
- **Payment Interface:** Simulated Card and UPI payment flows.
- **Booking Confirmation:** Display booking details and confirmation information.
- **Responsive Design:** Adapted for desktop and mobile screens.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| React Router DOM | Navigation and routing |
| React Hook Form | Form management |
| Zod | Form validation |
| Lucide React | Icons |
| CSS3 | Styling and responsive layouts |
| Local Storage | Cart persistence |
| Session Storage | Traveller and booking data |

## Project Structure

```text
src/
├── components/
│   └── ProtectedRoute.tsx
├── context/
│   └── CartContext.tsx
├── data/
│   └── hotels.ts
├── pages/
│   ├── HotelDetails.tsx
│   ├── Cart.tsx
│   ├── TravellerCheckout.tsx
│   ├── Payment.tsx
│   ├── Confirmation.tsx
│   └── NotFound.tsx
├── types/
├── utils/
│   └── travellerSchema.ts
├── App.tsx
├── App.css
└── main.tsx
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Rajasekar164/Lumora---Perfect-Stays.git
```

### 2. Navigate to the project directory

```bash
cd Lumora---Perfect-Stays
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### 5. Build for production

```bash
npm run build
```

## Booking Flow

The application follows this booking journey:

1. Discover available hotels.
2. Search and filter hotels.
3. View hotel details.
4. Add a hotel to the cart.
5. Select the number of nights.
6. Enter traveller information.
7. Complete the simulated payment.
8. View the booking confirmation.

## Design Theme

**Midnight Plum Luxury**

The application uses a carefully selected colour palette:

| Colour | Hex Code |
|---|---|
| Midnight Plum | `#21182B` |
| Rose Gold | `#C99B88` |
| Soft Ivory | `#F8F4F1` |
| Dusty Mauve | `#A88E9E` |
| Warm Charcoal | `#332D35` |
| Pale Blush | `#EADBD6` |

## Important Note

LUMORA is a frontend demonstration project. Hotel listings use mock data, and the payment process is simulated. No real payments or hotel reservations are processed.

## Author

**Rajasekar**

GitHub: [@Rajasekar164](https://github.com/Rajasekar164)

## License

This project was developed for learning and demonstration purposes.
