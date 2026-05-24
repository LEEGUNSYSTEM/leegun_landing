'use client';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, type InquiryInput } from '@/lib/inquiry-schema';
import { ProductDropdown, normalizeModelValue } from './ProductDropdown';

interface Props {
  defaultModel?: string;
}

export function ContactForm({ defaultModel }: Props = {}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const normalizedDefault = normalizeModelValue(defaultModel);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: normalizedDefault ? { productInterest: normalizedDefault } : undefined,
  });

  async function onSubmit(data: InquiryInput) {
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('send_failed');
      setSubmitted(true);
      setTimeout(() => {
        document
          .getElementById('form-success')
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    } catch {
      setSubmitError('문의 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div id="form-success" className="form-success" role="status" aria-live="polite">
        <p>
          문의가 성공적으로 접수되었습니다.
          <br />
          담당자가 빠른 시일 내에 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }}
        aria-hidden="true"
        {...register('website')}
      />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="company">
            회사명 <span className="required">*</span>
          </label>
          <input id="company" {...register('company')} placeholder="회사명을 입력해 주세요" />
          <span className="field-error" role="alert">{errors.company?.message}</span>
        </div>
        <div className="form-group">
          <label htmlFor="contactName">
            담당자명 <span className="required">*</span>
          </label>
          <input id="contactName" {...register('contactName')} placeholder="담당자 성함을 입력해 주세요" />
          <span className="field-error" role="alert">{errors.contactName?.message}</span>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">
            이메일 <span className="required">*</span>
          </label>
          <input id="email" type="email" {...register('email')} placeholder="example@company.com" />
          <span className="field-error" role="alert">{errors.email?.message}</span>
        </div>
        <div className="form-group">
          <label htmlFor="phone">연락처</label>
          <input id="phone" type="tel" {...register('phone')} placeholder="010-0000-0000" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="productInterest">관심 제품 · 문의 유형</label>
        <Controller
          name="productInterest"
          control={control}
          render={({ field }) => (
            <ProductDropdown
              id="productInterest"
              value={field.value ?? ''}
              onChange={field.onChange}
            />
          )}
        />
        <span className="field-error" role="alert">{errors.productInterest?.message}</span>
      </div>

      <div className="form-group">
        <label htmlFor="message">
          문의 내용 <span className="required">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          placeholder="포장하려는 제품, 포장 형태, 생산 수량 등 구체적인 정보를 입력해 주시면 더욱 정확한 상담이 가능합니다."
        />
        <span className="field-error" role="alert">{errors.message?.message}</span>
      </div>

      <div className="form-check">
        <input id="privacy" type="checkbox" {...register('privacy')} />
        <label htmlFor="privacy">
          <a href="/privacy" target="_blank" style={{ textDecoration: 'underline' }}>
            개인정보 수집·이용
          </a>
          에 동의합니다. <span className="required">*</span>
        </label>
        <span className="field-error" role="alert">{errors.privacy?.message}</span>
      </div>

      <button type="submit" className="btn btn-submit btn-arrow" disabled={submitting}>
        {submitting ? '접수 중…' : '문의 접수하기'}
      </button>

      {submitError && (
        <p
          role="alert"
          style={{ color: 'var(--clr-error)', fontSize: '0.88rem', marginTop: 8, textAlign: 'center' }}
        >
          {submitError}
        </p>
      )}
    </form>
  );
}
