import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/store';
import { formatIdr } from '../utils/currency';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  subtotalIdr: number;
  onClose: () => void;
  onUpdateQty: (productId: string, selectedSize: string | undefined, delta: number) => void;
  onRemoveItem: (productId: string, selectedSize: string | undefined) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  subtotalIdr,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setCheckedOut(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearCart();
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="cart-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <h2 id="cart-dialog-title" className="drawer-title">
            Shopping Cart
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close shopping cart"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {checkedOut ? (
            <div className="cart-empty-state">
              <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3>Order Request Received</h3>
              <p>
                Thank you for shopping at Universal Music Indonesia Store. Confirmation details
                would be sent to your email in production checkout.
              </p>
              <button type="button" className="primary-solid-btn" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3>Your cart is empty</h3>
              <p>Explore vinyl records, CDs, and exclusive Indonesian &amp; global artist merch.</p>
              <button type="button" className="primary-solid-btn" onClick={onClose}>
                Browse Store
              </button>
            </div>
          ) : (
            <ul className="cart-item-list">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize ?? 'std'}`}
                  className="cart-item-row"
                >
                  <div className="cart-thumb">
                    <ProductArtwork variant={item.product.artwork} className="cart-thumb-svg" />
                  </div>

                  <div className="cart-item-info">
                    <p className="cart-item-artist">{item.product.artist}</p>
                    <h3 className="cart-item-title">{item.product.title}</h3>
                    {item.selectedSize && (
                      <p className="cart-item-variant">Size: {item.selectedSize}</p>
                    )}
                    <p className="cart-item-price">{formatIdr(item.product.priceIdr)}</p>

                    <div className="cart-qty-row">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.product.title}`}
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedSize, -1)
                          }
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.product.title}`}
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedSize, 1)
                          }
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-item-btn"
                        aria-label={`Remove ${item.product.title} from cart`}
                        onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="drawer-footer">
            <div className="subtotal-row">
              <span>Subtotal</span>
              <strong>{formatIdr(subtotalIdr)}</strong>
            </div>
            <p className="shipping-note">Shipping and taxes calculated at checkout (IDR).</p>
            <button type="button" className="primary-solid-btn full-width" onClick={handleCheckout}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
