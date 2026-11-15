import { PageHero } from '@/components/common/page-hero';
import { ContactForm } from '@/components/contact/contact-form';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact us',
  description:
    'Questions about bidding, selling or your account? Send the NobleBid team a message.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Questions about bidding, selling or your account? Send us a message and we will get back to you by email."
      />
      <div className="container max-w-2xl py-14">
        <ContactForm />
      </div>
    </>
  );
}
