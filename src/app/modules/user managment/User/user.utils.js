// import { Role, User } from "./user.model.js";

// =========================================================CREATE CLIENT ID======================================================>
// const findLastClientId = async () => {
//   try {
//     // Fetch all users and only retrieve the "id" field

//     const role = await Role.findOne({ name: "client" }).select(
//       "-permission -createdAt -updatedAt"
//     );
//     if (!role) {
//       return false;
//     }
//     const currentYear = new Date().getFullYear().toString().slice(-2);
//     const Users = await User.find(
//       { role: role._id, id: { $regex: `^.{6}${currentYear}` } },
//       { id: 1, _id: 0 }
//     ).lean();

//     // If no users exist, return undefined
//     if (!Users.length) return undefined;

//     // OGL-RT25-1001

//     // Extract the numeric part of the ID and find the maximum value
//     const maxId = Users.map((user) =>
//       parseInt(user.id.substring(9), 10)
//     ).reduce((max, current) => (current > max ? current : max), 0);

//     return `OGL-RT${currentYear}-${String(maxId).padStart(2, "0")}`;
//   } catch (error) {
//     console.error("Error in findLastUserId:", error);
//     throw error;
//   }
// };

// export const generateClientId = async () => {
//   try {
//     const lastUserId = await findLastClientId();

//     let currentId = 0;
//     if (lastUserId) {
//       currentId = parseInt(lastUserId.substring(9), 10); // Extract numeric part
//     }
//     const currentYear = new Date().getFullYear().toString().slice(-2);
//     // Increment ID and pad with zeros
//     const incrementId = `OGL-RT${currentYear}-${String(currentId + 1).padStart(
//       2,
//       "0"
//     )}`;
//     return incrementId;
//   } catch (error) {
//     console.error("Error in generateUserId:", error);
//     throw error;
//   }
// };

// const findLastClientId = async () => {
//   try {
//     const role = await Role.findOne({ name: "client" }).select("_id");
//     if (!role) return undefined;

//     // Find the latest created client (not year based)
//     const lastUser = await User.findOne({ role: role._id })
//       .sort({ createdAt: -1 })
//       .select("id")
//       .lean();

//     return lastUser?.id;
//   } catch (error) {
//     console.error("Error in findLastClientId:", error);
//     throw error;
//   }
// };

// export const generateClientId = async () => {
//   try {
//     const lastUserId = await findLastClientId();

//     let currentId = 0;
//     if (lastUserId) {
//       currentId = parseInt(lastUserId.substring(9), 10);
//     }

//     const currentYear = new Date().getFullYear().toString().slice(-2);

//     return `OGL-RT${currentYear}-${String(currentId + 1).padStart(2, "0")}`;
//   } catch (error) {
//     console.error("Error in generateClientId:", error);
//     throw error;
//   }
// };
// =========================================================CREATE USER ID======================================================>
// const findLastUserId = async () => {
//   try {
//     // OGEM-000104

//     const idPattern = /^OGEM-\d{6}$/;

//     const Users = await User.find(
//       { id: { $regex: idPattern } },
//       { id: 1, _id: 0 }
//     ).lean();

//     // If no users exist, return undefined
//     if (!Users.length) return undefined;

//     // OGL-RT25-1001

//     // Extract the numeric part of the ID and find the maximum value
//     const maxId = Users.map((user) =>
//       parseInt(user.id.substring(5), 10)
//     ).reduce((max, current) => (current > max ? current : max), 0);

//     return `OGEM-${String(maxId).padStart(6, "0")}`;
//   } catch (error) {
//     console.error("Error in findLastUserId:", error);
//     throw error;
//   }
// };

// export const generateUserId = async () => {
//   try {
//     const lastUserId = await findLastUserId();

//     let currentId = 100;
//     if (lastUserId) {
//       currentId = parseInt(lastUserId.substring(5), 10); // Extract numeric part
//     }
//     // Increment ID and pad with zeros
//     const incrementId = `OGEM-${String(currentId + 1).padStart(6, "0")}`;
//     return incrementId;
//   } catch (error) {
//     console.error("Error in generateUserId:", error);
//     throw error;
//   }
// };

//=================================================================================
// const findLastOrderId = async () => {
//   const Orders = await Order.find({}, { id: 1, _id: 0 }).lean();

//   if (!Orders.length) return undefined;

//   // Extract the numerical part of the IDs and find the maximum
//   const maxId = Orders.map(order => parseInt(order.id.substring(6), 10))
//     .reduce((max, current) => (current > max ? current : max), 0);

//   return `#OGOIR${String(maxId).padStart(7, '0')}`;
// };

// const findLastOrderId = async () => {
//   const lastOrder = await Order.findOne({}, { id: 1, _id: 0 })
//     .sort({ id: -1 }) // Sort by ID descending
//     .lean();
//   // console.log("113-> ",lastOrder.id);
//   return lastOrder?.id;
//   // return `#OGOIR${String(lastOrder?.id).padStart(7, '0')}`;
// };

// #OGOIR0000001

// export const generateOrderId = async () => {
//   const lastOrderId = await findLastOrderId();

//   let currentId = 0;
//   if (lastOrderId) {
//     currentId = parseInt(lastOrderId.substring(6), 10);
//   }

//   const incrementId = `#OGOIR${String(currentId + 1).padStart(7, "0")}`;
//   return incrementId;
// };

//==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=-=>

// const findLastQuoteId = async () => {
//   const Quotes = await Quote.find().lean();

//   if (!Quotes.length) return undefined;

//   // Extract the numerical part of the IDs and find the maximum
//   const maxId = Quotes.map((order) =>
//     parseInt(order.id.substring(2), 10)
//   ).reduce((max, current) => (current > max ? current : max), 0);

//   return `Q-${String(maxId).padStart(2, "0")}`;
// };

// export const generateQuoteId = async () => {
//   const lastQuoteId = await findLastQuoteId();

//   let currentId = 0;
//   if (lastQuoteId) {
//     currentId = parseInt(lastQuoteId.substring(2), 10);
//   }

//   const incrementId = `Q-${String(currentId + 1).padStart(4, "0")}`;
//   return incrementId;
// };

// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=>

// export const generateCouponCode = async (length = 8) => {
//   const characters =
//     "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz";
//   let couponCode = "";

//   for (let i = 0; i < length; i++) {
//     const randomIndex = Math.floor(Math.random() * characters.length);
//     couponCode += characters[randomIndex];
//   }

//   return couponCode;
// };

// const id = async () => {
//   const _id = await generateOrderId();
//   const lastUser = await findLastOrderId();
//   console.log("lastOrder: ", lastUser);
//   console.log("new_id: ", _id);
// };

// id()
