import { z } from 'zod';

export const inquirySchema = z.object({
  company: z.string().trim().min(1, '회사명을 입력해 주세요.').max(100),
  contactName: z.string().trim().min(1, '담당자명을 입력해 주세요.').max(50),
  email: z.string().trim().email('올바른 이메일 형식을 입력해 주세요.'),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  productInterest: z.string().trim().max(50).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, '문의 내용은 10자 이상 입력해 주세요.')
    .max(2000, '문의 내용이 너무 깁니다.'),
  privacy: z.literal(true, {
    errorMap: () => ({ message: '개인정보 수집·이용에 동의해 주세요.' }),
  }),
  website: z.string().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
