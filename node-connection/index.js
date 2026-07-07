const { connectDB, getDB, closeDB } = require('./connection');
require('dotenv').config();

async function main() {
    try {
        console.log('🚀 Starting Employee Database Demo...');
        
        const db = await connectDB();
        console.log('✅ Connected to:', db.databaseName);
        
        const employees = db.collection('employees');
        
        // Count employees
        const count = await employees.countDocuments();
        console.log(`\n📊 Total Employees: ${count}`);
        
        // Get all employees
        const allEmployees = await employees.find().toArray();
        console.log('\n📋 All Employees:');
        allEmployees.forEach((emp, i) => {
            console.log(`  ${i+1}. ${emp.emp_name} - ${emp.Department} - $${emp.salary}`);
        });
        
        // Get IT employees
        const itEmployees = await employees.find({ Department: "IT" }).toArray();
        console.log(`\n💻 IT Employees (${itEmployees.length}):`);
        itEmployees.forEach((emp) => {
            console.log(`  - ${emp.emp_name} - $${emp.salary}`);
        });
        
        // Get high earners
        const highEarners = await employees.find({ salary: { $gte: 6000 } }).toArray();
        console.log(`\n💰 High Earners (>= $6000) (${highEarners.length}):`);
        highEarners.forEach((emp) => {
            console.log(`  - ${emp.emp_name} - $${emp.salary}`);
        });
        
        // Get onsite employees
        const onsite = await employees.find({ onsite: true }).toArray();
        console.log(`\n🏢 Onsite Employees (${onsite.length}):`);
        onsite.forEach((emp) => {
            console.log(`  - ${emp.emp_name} - ${emp.Department}`);
        });
        
        console.log('\n🎉 All operations completed!');
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await closeDB();
        console.log('\n👋 Done!');
    }
}

main();
