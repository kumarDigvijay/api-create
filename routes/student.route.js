const express = require('express')
const router = express.Router()
const Student = require('../models/student.model')

//get all students
router.get('/', async (req,res) => {
    try {
        const students = await Student.find()
        console.log(students);
        
        res.json(students)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
//get a single student
router.get('/:id', async (req,res) => {
    try {
        const student = await Student.findById(req.params.id)
        if (!student) return res.status(400).json({ message: "student not found" })
        res.json(student)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//add new student
router.post('/', async (req,res) => {
    try {
        const newStudent = await Student.create(req.body)
        res.status(201).send(newStudent)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

//update student
router.put('/:id', async (req,res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body,
            { new: true }
        )
        if (!updatedStudent) return res.status(400).json({ message: 'student not found' })
        res.json(updatedStudent)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})
//delete student
router.delete('/:id', async (req,res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id)
        if (!student) return res.status(400).send({ message: "student not found" })
        res.json({ message: "student deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
module.exports = router