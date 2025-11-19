import User from '../models/users.js';

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await User.create({ username, email, password });

    res.status(201).json({
      success: true,
      data: {
        user: { username: user.username, email: user.email },
        message: 'User registered successfully',
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: err.message,
      data: null,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email',
        data: null,
      });
    }
    const isMatch = await user.comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid password',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: { username: user.username, email: user.email },
        message: 'User logged in successfully',
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: err.message,
      data: null,
    });
  }
};

export const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
  });
  res.status(200).json({
    success: true,
    message: 'User logged out successfully',
    data: null,
  });
};

export const isAuth = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.status(200).json({
      success: true,
      data: {
        user,
        message: 'User is authenticated',
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: err.message,
      data: null,
    });
  }
};
