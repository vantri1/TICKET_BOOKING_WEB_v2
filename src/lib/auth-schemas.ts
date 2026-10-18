import { z } from "zod";

// 1. Schema Đăng nhập
export const loginSchema = z.object({
  email: z.email({ message: "Địa chỉ email không hợp lệ" }),
  password: z
    .string()
    .min(1, { message: "Vui lòng nhập mật khẩu" })
    .min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
  rememberMe: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// 2. Schema Đăng ký
export const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(1, { message: "Vui lòng nhập họ và tên" })
      .min(2, { message: "Họ và tên quá ngắn" }),
    email: z.email({ message: "Địa chỉ email không hợp lệ" }),
    phone: z
      .string()
      .min(1, { message: "Vui lòng nhập số điện thoại" })
      .regex(/(84|0[3|5|7|8|9])+([0-9]{8})\b/, {
        message: "Số điện thoại không đúng định dạng Việt Nam",
      }),
    password: z
      .string()
      .min(1, { message: "Vui lòng nhập mật khẩu" })
      .min(8, { message: "Mật khẩu phải có tối thiểu 8 ký tự" })
      .regex(/[a-zA-Z]/, { message: "Mật khẩu phải chứa ít nhất 1 chữ cái" })
      .regex(/[0-9]/, { message: "Mật khẩu phải chứa ít nhất 1 chữ số" }),
    confirmPassword: z
      .string()
      .min(1, { message: "Vui lòng xác nhận mật khẩu" }),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: "Bạn cần đồng ý với Điều khoản dịch vụ và Chính sách bảo mật",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không trùng khớp",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

// 3. Schema Quên mật khẩu
export const forgotPasswordSchema = z.object({
  email: z.email({ message: "Địa chỉ email không hợp lệ" }),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
