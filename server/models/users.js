import mongoose from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';

const userSchema = mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      validat: {
        validator: validator.isEmail,
        message: 'Enter a valid email.',
      },
    },
    password: {
      type: String,
      required: [true, 'Password is required.'],
      min: [8, 'Password must be at least 8 characters long.'],
      select: false,
    },
    cartItems: {
      type: Object,
      default: {},
    },
  },
  { timestamps: true, minimize: false }
);

userSchema.pre('save', async function (next) {
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (
  enteredPassword,
  password
) {
  return await bcrypt.compare(enteredPassword, password);
};
const User = mongoose.model('User', userSchema);

export default User;
