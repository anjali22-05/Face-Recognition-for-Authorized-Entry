const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  roll_no:{type:Number,required:true, unique:true},
  name: { type: String, required: true },
  faceDescriptor: { type: [Number], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', employeeSchema);