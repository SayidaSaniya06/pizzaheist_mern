# How to Run the Project

## 1. Clone the repository

git clone <repository-url>
cd <project-folder>

## 2. Install dependencies
* 1. cd frontend
*    npm install

* 2. cd backend
*    npm install

## 3. Run the project
- 3.1 Initialise the db with sample data
* 1. cd backend/utils
*    node seeds.js

- 3.2 Run backend first
* 2. cd backend
*    node server.js

- 3.3 Run forntend
* 3. cd frontend
*    npm run dev

# API Testing:

## 1. Get Category list:
- End point: http://localhost:5000/api/category/list
- Method: GET
- Sample Response:
[
    {
        "_id": "6909464604bfd8dd73ef43fd",
        "name": "Full Pizza @ 69",
        "slug": "full-pizza-69",
        "sortOrder": 1,
        "__v": 0
    },
    {
        "_id": "6909464604bfd8dd73ef43fe",
        "name": "Bestsellers",
        "slug": "bestsellers",
        "sortOrder": 2,
        "__v": 0
    },
    {
        "_id": "6909464604bfd8dd73ef43ff",
        "name": "Students Pizza",
        "slug": "students-pizza",
        "sortOrder": 3,
        "__v": 0
    }
]

## 2. Get Products list:
- End point: http://localhost:5000/api/products/list
- Method : GET
- Sample Response:
[
    {
        "_id": "6909464604bfd8dd73ef4401",
        "name": "Margherita Pizza",
        "imageUrl": "https://via.placeholder.com/300x220.png?text=Margherita",
        "discountPercent": 40,
        "oldPrice": 150,
        "newPrice": 90,
        "categoryId": "6909464604bfd8dd73ef43fe",
        "badgeText": "40% OFF",
        "__v": 0
    },
    {
        "_id": "6909464604bfd8dd73ef4402",
        "name": "Pepperoni Pizza",
        "imageUrl": "https://via.placeholder.com/300x220.png?text=Pepperoni",
        "discountPercent": 30,
        "oldPrice": 200,
        "newPrice": 140,
        "categoryId": "6909464604bfd8dd73ef43fe",
        "badgeText": "30% OFF",
        "__v": 0
    },
    {
        "_id": "6909464604bfd8dd73ef4403",
        "name": "Student Special",
        "imageUrl": "https://via.placeholder.com/300x220.png?text=Student+Pizza",
        "discountPercent": 50,
        "oldPrice": 120,
        "newPrice": 60,
        "categoryId": "6909464604bfd8dd73ef43ff",
        "badgeText": "STUDENT",
        "__v": 0
    }
]
