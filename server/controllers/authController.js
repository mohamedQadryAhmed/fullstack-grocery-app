import User from '../models/users.js';

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await User.create({ username, email, password });
    res
      .status(201)
      .json({
        success: true,
        data: { user, message: 'User registered successfully' },
      });
  } catch (err) {
    res
      .status(500)
      .json({
        success: false,
        message: 'Server Error',
        error: err.message,
        data: null,
      });
  }
};
