# Data Table Application

A React-based data table application with filtering, pagination, and search functionality. 
This application displays Users and Products data from the DummyJSON API with a clean, responsive interface.

## Features

### Core Functionality
- **Two Main Pages**: Users and Products with reusable components
- **Context API**: State management using React Context
- **Axios Integration**: HTTP requests to DummyJSON API
- **Responsive Design**: Mobile-friendly interface

### Filtering System
- **Page Size Control**: Dropdown with options (5, 10, 20, 50 entries)
- **Client-Side Search**: Real-time search across all visible data
- **API Filters**: Server-side filtering for specific fields
  - Users: Name, Email, Birth Date, Gender
  - Products: Title, Brand, Category
- **Single Filter Mode**: Only one API filter active at a time

### Data Display
- **Dynamic Tables**: 12 columns displaying comprehensive data
- **Alternating Row Colors**: Enhanced readability
- **Loading States**: Visual feedback during data fetching
- **Error Handling**: Clear error messages

### Pagination
- **Smart Navigation**: Previous/Next buttons with page numbers
- **Dynamic Page Count**: Adjusts based on page size
- **Ellipsis Display**: Shows "..." for large page ranges

### Products Page Extras
- **Tabs**: Switch between "ALL" and "Laptops" categories
- **Category Filtering**: Browse products by category

## Design Specifications

### Color Palette
- **Black**: #322625 (Primary text and navbar)
- **Grey**: #ebebeb (Alternating rows and borders)
- **Blue**: #c0e3e5 (Headers and buttons)
- **Yellow**: #fdc936 (Search button and active states)

### Typography
- **Font Family**: Neutra Text

## Installation & Setup

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd data-in-table
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
data-table-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── DataTable.js      # Reusable table component
│   │   ├── Filters.js        # Filter controls component
│   │   └── Pagination.js     # Pagination component
│   ├── contexts/
│   │   └── DataContext.js    # Context API for state management
│   ├── pages/
│   │   ├── Users.js          # Users page
│   │   └── Products.js       # Products page with tabs
│   ├── App.js                # Main app component with routing
│   ├── App.css               # Global styles
│   └── index.js              # Entry point
├── package.json
└── README.md
```

## Technology Stack

- **React**: ^18.2.0
- **React Router DOM**: ^6.20.0 (Client-side routing)
- **Axios**: ^1.6.2 (HTTP client)
- **Context API**: State management
- **DummyJSON API**: Data source

## Usage Guide

### Users Page
1. Navigate to `/users`
2. Use the page size dropdown to change entries per page
3. Click the search icon to filter data client-side
4. Use filter inputs for API-based filtering:
   - Name: Filter by first name
   - Email: Filter by email address
   - Birth Date: Filter by age
   - Gender: Filter by gender
5. Click pagination numbers to navigate pages

### Products Page
1. Navigate to `/products`
2. Switch between "ALL" and "Laptops" tabs
3. Use filters for:
   - Title: Search products by title
   - Brand: Filter by brand name
   - Category: Filter by category
4. Pagination works the same as Users page

### Important Notes
- **Single Filter Rule**: When using API filters, only one filter can be active at a time
- **Search vs Filters**: Search icon provides client-side filtering, while input filters trigger API requests
- **Page Size Changes**: Resets to page 1 when changing page size
- **Tab Switching**: Resets pagination when switching tabs

## API Reference

This application uses the [DummyJSON API](https://dummyjson.com/):

### Endpoints Used
- `GET /users` - Fetch all users
- `GET /users/filter` - Filter users by field
- `GET /products` - Fetch all products
- `GET /products/search` - Search products
- `GET /products/filter` - Filter products by field
- `GET /products/category/:category` - Get products by category

### Query Parameters
- `limit`: Number of items per page
- `skip`: Number of items to skip (pagination)
- `key`: Field name for filtering
- `value`: Filter value
- `q`: Search query

## Key Features Implementation

### Context API State Management
The application uses React Context to manage:
- Data fetching and storage
- Pagination state (current page, page size)
- Filter states
- Loading and error states
- Client-side search filtering

### Reusable Components
All components are designed to be reusable:
- **DataTable**: Accepts columns configuration
- **Filters**: Accepts filter fields and callbacks
- **Pagination**: Handles any total count and page size

### Responsive Design
- Mobile-friendly navigation
- Scrollable tables on small screens
- Adaptive filter layout
- Touch-friendly buttons

## Known Limitations

- DummyJSON API only supports filtering one field at a time
- Some filter combinations may not work as expected due to API limitations
- Client-side search searches across all columns (case-insensitive)

## Available Scripts

### `npm start`
Run the app in development mode at [http://localhost:3000](http://localhost:3000)
