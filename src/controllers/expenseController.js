const mongoose = require('mongoose');
const Expense = require('../models/expenseModels');

const getAllExpenses = async (req, res) => {
    try {
        let filter = {};
        if(req.query.name) {
            filter.name = { $regex: req.query.name, $options: 'i' };
        } 
        const expenses = await Expense.find(filter);
        expenses.length > 0 ? res.status(200).json(expenses) : res.status(404).json({ message: 'No expenses found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getExpenseById = async (req, res) => {
    try {
        let id = req.params.id;
        const expense = await Expense.findById(id);
        expense ? res.status(200).json(expense) : res.status(404).json({ message: 'Expense not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const createExpense = async (req, res) => {
    try {
        const expense = new Expense(req.body);
        const savedExpense = await expense.save();
        res.status(201).json(savedExpense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateExpense = async (req, res) => {
    try {
        let id = req.params.id;
        const updateExpense = await Expense.findByIdAndUpdate(id, req.body, { new: true });
        updateExpense ? res.status(200).json(updateExpense) : res.status(404).json({ message: 'Expense not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const deleteExpense = async (req, res) => {
    try {
        let id = req.params.id;
        const deletedExpense = await Expense.findByIdAndDelete(id);
        deletedExpense ? res.status(200).json({ message: 'Expense deleted successfully' }) : res.status(404).json({ message: 'Expense not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense
}