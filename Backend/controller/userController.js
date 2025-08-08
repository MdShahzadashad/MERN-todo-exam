import express from "express"
import userSchema from "../model/userSchema.js"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"


// User Registration 
export const Registration = async (req, res) => {
    try {
        const { userName, email, password } = req.body;
        const existing = await userSchema.findOne({ email: email })
        if (existing) {
            return res.status(401).json({
                success: false,
                message: "user already Exist"
            })
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await userSchema.create({
            userName,
            email,
            password: hashPassword
        });
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
            expiresIn: "1h"
        }
        );
        user.token = token;
        await user.save();
        return res.status(201).json({
            success: true,
            message: "successfully registered!",
            data: user
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })

    }
}

//user Login 

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userSchema.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not available"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Check the credentials you provided"
            });
        }

        const accessToken = jwt.sign(
            { id: user._id },
            process.env.SECRET_KEY,
            { expiresIn: "10d" }
        );

        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.SECRET_KEY,
            { expiresIn: "20d" }
        );

        user.isLoggedIn = true;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Successfully logged in",
            accessToken,
            refreshToken,
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};