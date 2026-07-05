'use client';
import { useSearchParams } from 'next/navigation';
import { ContactForm } from '@/components/ui/ContactForm';
import { ContactInfoCard } from '@/components/ui/ContactInfoCard';

export function ContactPanel() {
  const params = useSearchParams();
  const model = params?.get('model') ?? undefined;

  return (
    <section className="container contact-section contact-section--page">
      <div className="contact-layout">
        <ContactForm defaultModel={model} />
        <aside className="contact-info">
          <ContactInfoCard />
        </aside>
      </div>
    </section>
  );
}
