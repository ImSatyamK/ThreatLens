import bcryptjs from 'bcryptjs';
import User from '../models/user.model.js';
import { genToken } from '../lib/genToken.js';

export async function signUp (req, res) {
    try{
        let { name, email, password } = req.body;
        if (!name || !name.trim() || !email || !email.trim() || !password || !password.trim()){
            return res.status(400).json({ message: 'Name, email and password are required' });
        }

        name = name.trim();
        email = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email });
        if (existingUser){
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        genToken(newUser._id, res);

        return res.status(201).json({ message: 'User created successfully', user: { id: newUser._id, name: newUser.name, email: newUser.email } });
    } catch (error){
        console.error(`Error in signUp: ${error.message}`);
        return res.status(500).json({ message: 'Internal server error' });
    };
};

export async function signIn (req, res) {
    try{
        let { email, password } = req.body;
        if (!email || !email.trim() || !password || !password.trim()){
            return res.status(400).json({ message: 'Email and password are required' });
        }

        email = email.trim().toLowerCase();

        const user = await User.findOne({ email });
        if (!user){
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isPasswordValid = await bcryptjs.compare(password, user.password);
        if (!isPasswordValid){
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        genToken(user._id, res);

        return res.status(200).json({ message: 'User signed in successfully', user: { id: user._id, name: user.name, email: user.email } });
    } catch (error){
        console.error(`Error in signIn: ${error.message}`);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

export async function signOut (req, res) {
    try{
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });
        return res.status(200).json({ message: 'User signed out successfully' });
    } catch (error){
        console.error(`Error in signOut: ${error.message}`);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

export async function getUser (req, res) {
    return res.status(200).json({ user: {id: req.user._id, name: req.user.name, email: req.user.email} });
};