'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, type InquiryInput } from '@/lib/inquiry-schema';

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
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
        <i className="fas fa-check-circle" />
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
        <label htmlFor="productInterest">관심 제품</label>
        <select id="productInterest" {...register('productInterest')}>
          <option value="">관심 있는 제품을 선택해 주세요</option>
          <optgroup label="수평형 (Horizontal)">
            <option value="HB-104">HB-104 (수평형 표준)</option>
            <option value="HB-104P">HB-104P (수평형 + 인쇄)</option>
            <option value="HB-102P">HB-102P (탈기 내장)</option>
            <option value="HB-104D">HB-104D (더블 실링)</option>
          </optgroup>
          <optgroup label="수직형 (Vertical)">
            <option value="HB-104V">HB-104V (수직형 표준)</option>
            <option value="HB-104VP">HB-104VP (수직형 + 인쇄)</option>
            <option value="HB-3620A">HB-3620A (수직형 5kg)</option>
          </optgroup>
          <optgroup label="중량물용">
            <option value="HB-10420K">HB-10420K (20kg 중량물)</option>
          </optgroup>
          <option value="option">옵션 장치 (자동 계량기)</option>
          <option value="etc">기타 / 상담 필요</option>
        </select>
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

      <button type="submit" className="btn btn-primary btn-submit" disabled={submitting}>
        {submitting ? (
          <>
            <i className="fas fa-spinner fa-spin" /> 접수 중...
          </>
        ) : (
          <>
            <i className="fas fa-paper-plane" /> 문의 접수하기
          </>
        )}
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
