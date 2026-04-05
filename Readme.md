# Finance Dashboard UI

## Project Overview
The Finance Dashboard UI is a simple frontend web application that visualizes financial data such as balance, income, expenses, and transaction records. The goal of this project is to create a clean, responsive, and user-friendly financial dashboard interface using basic web technologies.

The application provides users with a dashboard overview, transaction management, and financial insights, along with a simple role-based user interface (Admin / Viewer) simulation on the frontend.

This project demonstrates core frontend development skills including UI design, responsiveness, state management, and interactive features.

---

## Features

### 1. Dashboard Overview
The dashboard provides a quick summary of financial information.

Key components include:

- Total Balance Card – Displays the current balance.
- Total Income Card – Shows the total income amount.
- Total Expenses Card – Displays overall expenses.

#### Visualizations
The dashboard includes placeholders for financial visualizations:

- Balance Trend Chart  
  A time-based visualization showing financial growth or decline over time.

- Spending Breakdown Chart  
  A categorical visualization showing how money is distributed across categories such as food, transport, etc.

These chart placeholders can later be implemented using libraries such as Chart.js.

---

### 2. Transactions Section
The Transactions page displays financial activity in a structured table.

Each transaction includes:

- Date
- Category
- Amount
- Type (Income or Expense)

#### Transaction Features

- Search Filtering  
  Users can search transactions by category.

- Type Filtering  
  Filter transactions by Income or Expense.

- Sorting Capability (Future Feature)

- Edit Button  
  Admin users can edit transactions.

---

### 3. Role-Based UI (Frontend Simulation)

The project includes a simple role simulation system.

A dropdown selector allows switching between roles.

#### Viewer Role
- Can view dashboard data
- Can view transactions
- Cannot add or edit transactions

#### Admin Role
- Can view dashboard data
- Can add transactions
- Can edit transactions

This behavior is implemented only on the frontend to demonstrate role-based UI functionality.

---

### 4. Insights Section

The Insights page displays useful financial observations derived from transaction data.

Example insights include:

- Highest Spending Category  
  Shows which category consumes the most budget.

- Monthly Comparison  
  Highlights spending differences between months.

- Financial Observation  
  Simple insights based on spending behavior.

These insights help users better understand their financial habits.

---

### 5. State Management

The application manages basic state information using Local Storage.

Stored data includes:

- Selected user role (Admin or Viewer)

This allows the application to remember the user's role even after refreshing the page.

Future improvements could include storing:

- Transaction data
- Filter preferences
- User settings

---

### 6. UI and UX Design

The project focuses on providing a clean and readable interface.

#### Design Highlights

- Modern card-based dashboard layout
- Professional color palette
- Clear navigation menu
- Consistent spacing and typography

#### Responsiveness

The layout adapts to different screen sizes using CSS Grid and Media Queries.

The interface works well on:

- Desktop devices
- Tablets
- Mobile phones

---

## Project Structure

finance-dashboard/

index.html  
Dashboard page

transactions.html  
Transactions table page

insights.html  
Insights and analytics page

style.css  
Main styling and layout design

script.js  
Role switching and filtering logic

README.md  
Project documentation

---

## Technologies Used

This project is built using core frontend technologies.

### HTML
Used to create the structure of the dashboard pages.

### CSS
Used for styling, layout design, and responsiveness.

### JavaScript
Used for:

- Role-based UI functionality
- Search filtering
- Basic state management

No external frameworks are used to keep the project beginner friendly.

---

## Optional Enhancements

The following improvements can enhance the dashboard further.

Dark Mode  
Allow users to toggle between light and dark themes.

Charts Integration  
Replace chart placeholders with real charts using Chart.js.

Local Storage Persistence  
Store transaction data locally so it persists after refreshing.

CSV / JSON Export  
Allow users to export transaction records.

Animations  
Add smooth transitions and UI animations.

Advanced Filtering  
Add filters such as:

- Date range
- Category grouping
- Monthly reports

---

## How to Run the Project

Follow these steps to run the application.

Step 1  
Download or clone the project.

Step 2  
Open the project folder.

Step 3  
Open the file:

index.html

in any modern web browser.

No installation or backend setup is required.

---

## Evaluation Criteria Addressed

Design and Creativity  
Clean dashboard layout with modern UI elements.

Responsiveness  
Responsive layout that works across multiple screen sizes.

Functionality  
Includes dashboard overview, transactions table, filtering, and role-based UI simulation.

User Experience  
Simple navigation and intuitive interface.

Technical Quality  
Well-structured code with separation of HTML, CSS, and JavaScript.

State Management  
Role selection stored using Local Storage.

Documentation  
Comprehensive README explaining features, structure, and setup.

Attention to Detail  
Includes filtering, responsive tables, and role-based UI behavior.

---

## Future Improvements

Possible future improvements include:

- Backend API integration
- Authentication system
- Real-time analytics
- Budget tracking
- Category management
- Transaction editing forms

---

## Conclusion

The Finance Dashboard UI demonstrates how a financial management interface can be built using simple web technologies. It focuses on clarity, usability, and modular structure, making it a strong foundation for building more advanced financial applications.