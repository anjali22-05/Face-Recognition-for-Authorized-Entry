const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// Register an employee
router.post('/', async (req, res) => {
  try {
    const { roll_no,name, faceDescriptor } = req.body;
    
    if (!name || !faceDescriptor) {
      return res.status(400).json({ error: 'Name and faceDescriptor are required' });
    }

    const newEmployee = new Employee({ roll_no,name, faceDescriptor });
    await newEmployee.save();

    res.status(201).json({ message: 'Employee registered successfully', employee: newEmployee });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all employees
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
