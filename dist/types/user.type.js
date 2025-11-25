"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSchema = void 0;
const zod_1 = __importDefault(require("zod"));
// ---------------- User Schema ----------------
exports.UserSchema = zod_1.default.object({
    id: zod_1.default.string().min(1, "User ID is required"),
    username: zod_1.default.string().min(1, "Username is required"),
    email: zod_1.default.string().email("Valid email is required"),
    name: zod_1.default.string().min(1, "Name is required"),
    age: zod_1.default.number().optional(),
});
// schema: more than type checking - runtime validation
// what defines the shape of data, what validates data -> user
//# sourceMappingURL=user.type.js.map