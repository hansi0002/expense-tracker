# Expense Tracker

A full-stack Expense Tracker application with a **REST API backend** and a **simple frontend** to manage expenses easily.

---

## Features

- **Add Expenses** – Enter amount, category, and description.  
- **View Expenses** – Display all added expenses in a table with ID, amount, category, description, and date.  
- **Update Expenses** – Update an existing expense by providing its ID.  
- **Delete Expenses** – Remove an expense directly from the table.  
- **Frontend & Backend Integration** – Frontend interacts with backend via `fetch()` API calls.  

---

## Technologies Used

- **Backend:** Node.js, Express.js  
- **Frontend:** HTML, JavaScript (vanilla)  
- **Data Storage:** In-memory array (can be upgraded to MongoDB)  
- **Version Control:** Git & GitHub  

---

## How to Run Locally

1. **Clone the repository**  
```bash
git clone https://github.com/hansi0002/expense-tracker.git
```
---
2. **Navigate to the project folder
```
cd expense-tracker
```
3. Install dependencies
```
npm install
```

4.Start the server
```
npx nodemon index.js
```

5.Open the frontend in a browser
```
http://localhost:3000/index.html
```
API Endpoints
------------------------------------------------------------------------
Method	|  Endpoint	               |    Description                    |
-----------------------------------------------------------------------|
GET   	|  /api/expenses	         | Fetch all expenses                |
POST	  |  /api/expenses	         | Add a new expense                 |
PUT	    |  /api/expenses/:id	     | Update an existing expense by ID  |
DELETE	|  /api/expenses/:id	     | Delete an expense by ID           |
-----------------------------------------------------------------------
<img width="1919" height="678" alt="image" src="https://github.com/user-attachments/assets/f472ec95-ff22-4563-85cd-c2839b3d4b3d" />

