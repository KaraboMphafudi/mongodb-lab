# MongoDB Employee Database Lab

## 📋 Overview
This lab demonstrates connecting to MongoDB and performing CRUD operations on an employee database.

## 📁 Project Structure
```
mongodb-lab/
├── mongo-shell-commands/
│   └── employee-commands.txt
├── node-connection/
│   ├── package.json
│   ├── index.js
│   ├── connection.js
│   └── .env.example
├── screenshots/
├── docs/
└── README.md
```

## 🚀 Quick Start

### MongoDB Shell Commands
```bash
mongosh mongodb://root:GzI1NiXV8RFDhZTZU1eAeS8o@172.21.137.103:27017
use employeeDB
```

### Node.js Connection
```bash
cd node-connection
npm install
cp .env.example .env
npm start
```

## 👥 Employee Data
| Employee | Department | Salary | Onsite |
|----------|------------|--------|--------|
| Ray Renolds | IT | 7,500 | No |
| Matt Aniston | HR | 6,000 | Yes |
| Monica Perry | Admin | 5,000 | Yes |
| Rachel Tribbiani | IT | 9,000 | No |

## 🔍 Sample Queries
```javascript
db.employees.find()
db.employees.find({ Department: "IT" })
db.employees.find({ salary: { $gte: 6000 } })
db.employees.find({ onsite: true })
```
