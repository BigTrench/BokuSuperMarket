const bcrypt = require('bcryptjs');
const user = require('../Models/users');


//create user
exports.createUser = async (req, res) => {
    try {
        //request body 
        const { name, email, password, gender, HasAdminAccess, phone, role } = req.body;


        if (!name || !email || !password || !gender || !HasAdminAccess || !phone || !role) {
            return res.status(400).json({ message: 'All fields are required' });
        }

       //email check
        const existingUser = await user.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        //phone number check
        const existingPhone = await user.findOne({ phone: req.body.phone });
        if (existingPhone) {
            return res.status(400).json({ message: 'Phone number already exists' });
        }

        //encrypt password
        const salt = await bcrypt.genSalt(2);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        //create new user
        const newUser = new user({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            gender: req.body.gender,
            HasAdminAccess: req.body.HasAdminAccess || false, // Default is false if not provided
            phone: req.body.phone,
            role: req.body.role || 'user' // Default role is 'user' if not provided
        });

        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }



};


//login user
exports.loginUser = async (req, res) => {
    try {
        const { name, email, password, gender, HasAdminAccess, phone, role } = req.body;

        // Check if all required fields are provided
        if (  !email || !password ) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        //check if user exists
        const existingUser = await user.findOne({ email });
        if (!existingUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        //check if password is correct
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }

        //generate a token (you can use JWT or any other method)
        //const token = generateToken(existingUser); // Implement your token generation logic here

        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: existingUser._id, email: existingUser.email, name: existingUser.name, role: existingUser.role, HasAdminAccess: existingUser.HasAdminAccess }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ message: 'Login successful', token, role: existingUser.role });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

//get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await user.find();
        res.status(200).json({ message: 'Users fetched successfully', users });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
};

//get user by id
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const userById = await user.findById(id);
        if (!userById) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User fetched successfully', user: userById });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user', error: error.message });
    }
};

//update user
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params; //where id is the user to be updated
        const { name, email, password, gender, HasAdminAccess, phone, role } = req.body;
        const updatedUser = await user.findByIdAndUpdate(id, { name, email, password, gender, HasAdminAccess, phone, role }, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

//delete user
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await user.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully', user: deletedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
};