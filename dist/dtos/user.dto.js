"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserDTO = void 0;
const user_type_1 = require("../types/user.type");
// Data Transfer Object - DTO
// How to process request and response data
exports.CreateUserDTO = user_type_1.UserSchema.pick({ id: true, title: true });
//# sourceMappingURL=user.dto.js.map