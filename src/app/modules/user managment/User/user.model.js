import bcrypt from 'bcrypt';
import { Schema, model } from 'mongoose';
import { ROLES_ENUM, UserStatus } from './user.constant.js';
import config from '../../../config/index.js';

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  address: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String
  },
  password: {
    type: String,
    required: true,
    // select: 0,
  },
  
  needsPasswordChange: {
    type: Boolean,
    default: true,
  },
  passwordChangedAt: {
    type: Date,
  },
  role: {
    type: String,
    enum: ROLES_ENUM,
    required: true,
  },
  gender: {
    type: String,
  },
  profileImg: {
    type: String,
  },
  status: {
    type: String,
    enum: UserStatus,
    default: 'in-progress',
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
},
{
  timestamps: true,
});


UserSchema.pre('save', async function () {
  const user = this; // doc
  // hashing password and save into DB
  user.password = await bcrypt.hash(
    user.password,
    Number(config.bcrypt_salt_rounds)
  );
});

// set '' after saving password
UserSchema.post('save', function (doc, next) {
  doc.password = '';
  next();
});

UserSchema.statics.isUserExistsByCustomId = async function (id) {
  return await User.findOne({ id }).select('+password');
};

UserSchema.statics.isPasswordMatched = async function (
  plainTextPassword,
  hashedPassword,
) {
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};

UserSchema.statics.isJWTIssuedBeforePasswordChanged = function (
  passwordChangedTimestamp,
  jwtIssuedTimestamp,
) {
  const passwordChangedTime =
    new Date(passwordChangedTimestamp).getTime() / 1000;
  return passwordChangedTime > jwtIssuedTimestamp;
};

export const User = model('User', UserSchema);