import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { FooterInfoTab } from './Footer';

export type InfoModalTopic = FooterInfoTab | 'account' | null;

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
}

const INFO_CONTENT: Record<Exclude<InfoModalTopic, null>, { title: string; body: string[] }> = {
  account: {
    title: 'Customer Account',
    body: [
      'Sign in to view your Universal Music Indonesia Store order history, pre-order dispatch dates, and saved vinyl/merchandise items.',
      'Guest checkout is available for all domestic Indonesian deliveries via JNE, SiCepat, and instant courier partners in Jabodetabek.',
    ],
  },
  support: {
    title: 'Customer Support',
    body: [
      'Need help with a pre-order, vinyl pressing inquiry, or shipment tracking? Our Jakarta store support team operates Monday – Friday, 09:00 – 17:00 WIB.',
      'Please have your order reference number ready when reaching out about existing orders.',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    body: [
      'Pre-Order Dispatch: Limited vinyls and collector boxsets ship on or within 3–5 business days of the official release date.',
      'Authenticity Guarantee: Every release sold on Universal Music Indonesia Store is 100% official licensed merchandise and audio stock from PT. Universal Music Indonesia.',
      'Payment Methods: Supports Virtual Account, QRIS, GoPay, OVO, and major credit/debit cards in IDR (Rp).',
    ],
  },
  contact: {
    title: 'Contact PT. Universal Music Indonesia',
    body: [
      'Customer Care Email: support@umusicstore.co.id',
      'Office: PT. Universal Music Indonesia, Jakarta Selatan, Indonesia.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'All purchases on Universal Music Indonesia Store are subject to PT. Universal Music Indonesia terms of sale, stock availability, and limited-edition quantity caps per customer.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Universal Music Group respects your privacy. Personal details collected during newsletter registration or checkout are used strictly to process orders and deliver requested artist updates.',
    ],
  },
};

export function InfoModal({ topic, onClose }: InfoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (topic && !dialog.open) {
      dialog.showModal();
    } else if (!topic && dialog.open) {
      dialog.close();
    }
  }, [topic]);

  if (!topic) {
    return <dialog ref={dialogRef} className="center-modal" />;
  }

  const info = INFO_CONTENT[topic];

  return (
    <dialog
      ref={dialogRef}
      className="center-modal info-modal"
      aria-labelledby="info-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="info-modal-title" className="modal-title">
            {info.title}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close information dialog"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="info-modal-body">
          {info.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}
