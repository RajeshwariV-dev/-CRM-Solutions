const customerModel = require("../models/customer.model");

// GET ALL CUSTOMERS
const getAllCustomer = async (req, res) => {
    try {
        const customerInfo = await customerModel
            .find({ user: req.userId })
            .sort({ createdAt: -1 });

        res.status(200).json(customerInfo);
    } catch (err) {
        res.status(500).json({
            message: "Internal server exception, Please retry after sometime"
        });
    }
};

// CREATE CUSTOMER
const createCustomer = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phone,
            company,
            address,
            city,
            state,
            country
        } = req.body;

        const newCustomer = await customerModel.create({
            firstName,
            lastName,
            email,
            phone,
            company,
            address,
            city,
            state,
            country,
            user: req.userId
        });

        res.status(201).json(newCustomer);

    } catch (err) {
        res.status(500).json({
            message: "Server error, please try again later",
            error: err.message
        });
    }
};

// UPDATE CUSTOMER
const updateCustomer = async (req, res) => {
    try {
        const customer = await customerModel.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!customer) {
            return res.status(401).json({
                message: "Unauthorized Access Denied"
            });
        }

        const updatedCustomer = await customerModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Customer updated successfully",
            data: updatedCustomer
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server exception, Please retry after sometime"
        });
    }
};

// DELETE CUSTOMER
const deleteCustomer = async (req, res) => {
    try {
        const customer = await customerModel.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!customer) {
            return res.status(401).json({
                message: "Unauthorized Access Denied"
            });
        }

        await customerModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server exception, Please retry after sometime"
        });
    }
};

module.exports = {
    getAllCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer
};