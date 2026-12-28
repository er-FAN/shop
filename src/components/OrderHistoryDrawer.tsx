import { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Order } from '../types/shop';

interface OrderHistoryDrawerProps {
  isOpen: boolean;
  orders: Order[];
  onClose: () => void;
  onBuyAgain: (productId: string, variantId: string) => void;
}

export function OrderHistoryDrawer({
  isOpen,
  orders,
  onClose,
  onBuyAgain,
}: OrderHistoryDrawerProps) {
  const {
    t,
    num,
    price,
    productNameById,
    deliveryNameById,
    paymentNameById,
    statusLabel,
  } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.yourOrders}
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-[440px] flex-col bg-white text-[#18201e] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#0e2a24] px-5 py-4 text-white">
          <h2 className="text-base font-bold tabular-nums">
            {t.yourOrders} ({num(orders.length)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeOrders}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#f4f5f2] p-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-[#dfe3dd] bg-white p-8 text-center">
              <p className="text-sm font-bold text-[#0e2a24]">{t.noOrdersYet}</p>
              <p className="mt-1 text-xs text-[#52605b]">{t.noOrdersDesc}</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.orderNumber}
                  className="overflow-hidden rounded-xl border border-[#dfe3dd] bg-white"
                >
                  <div className="flex items-center justify-between border-b border-[#eceee9] bg-[#fafbf9] px-4 py-2.5 text-[11px] text-[#52605b]">
                    <span>
                      {t.orderLabel}{' '}
                      <strong className="text-[#0e2a24] tabular-nums">
                        #{num(order.orderNumber)}
                      </strong>
                    </span>
                    <span className="font-bold text-[#0e2a24] tabular-nums">
                      {price(order.totalCents)}
                    </span>
                  </div>
                  <div className="p-4 text-xs">
                    <p className="font-bold text-[#147a49]">{statusLabel(order.status)}</p>
                    <p className="mt-0.5 text-[#52605b]">
                      {deliveryNameById(order.customer.deliveryMethodId, order.deliveryMethodName)} ·{' '}
                      {paymentNameById(order.customer.paymentMethod, order.paymentMethodName)}
                    </p>
                    <p className="text-[11px] text-[#52605b]">
                      {t.estPrefix} {order.estimatedDelivery}
                    </p>
                    <ul className="mt-3 divide-y divide-[#eceee9]">
                      {order.items.map((item) => (
                        <li
                          key={`${item.productId}-${item.variantId}`}
                          className="flex items-center justify-between gap-2 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#18201e]">
                              {num(item.quantity)} × {productNameById(item.productId, item.productName)}
                            </p>
                            <p className="text-[11px] text-[#52605b]">{item.variantName}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onBuyAgain(item.productId, item.variantId)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0f6e5d] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#0a5447]"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            {t.buyAgain}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
