/**
 * FAQ content shared by the FAQ component (client) and the FAQPage JSON-LD (server).
 * Kept in a plain module: a server component that imports a value from a "use client" file
 * receives a client reference, not the array (this broke the production build on /help).
 */
export const faqs: [string, string][] = [
  [
    "What is PayXa?",
    "PayXa (payxa.in) is UPI payment automation software for Indian businesses, built by CodeXa Agency. It gives merchants hosted UPI checkout, payment links, QR payments, instant payment alerts on the PayXa Merchant Android app, and a developer API with signed webhooks. Customers pay with any UPI app straight into the merchant's own bank account, and PayXa charges a ₹0 platform fee.",
  ],
  [
    "How exactly does PayXa work?",
    "Your site creates an order through PayXa. The customer pays with any UPI app straight to your receiving account. PayXa alerts your phone when checkout starts, matches incoming credit evidence to the order, and marks it verified only after a trusted bank or PSP confirmation.",
  ],
  [
    "Is the merchant app mandatory?",
    "It is strongly recommended. The Android app receives Payment Started alerts and, with your permission, detects supported credit notifications. Without it you still get dashboard and webhook updates from other available sources.",
  ],
  ["Does the customer need to install anything?", "No. Customers pay with the UPI app they already use. There is no PayXa customer app."],
  [
    "When does the Payment Started alert arrive?",
    "PayXa dispatches it the moment a new checkout session is created. Delivery to the phone usually takes seconds but depends on Android, the device and the network, so we cannot guarantee an exact time.",
  ],
  [
    "What does 'Payment Verified' mean?",
    "It means a trusted source, such as a bank or PSP integration, confirmed the payment. A phone notification alone only counts as 'detected'. Fulfil orders only on verified status.",
  ],
  [
    "What if the merchant phone is offline?",
    "Events are kept server-side. The app queues anything it detected and resyncs automatically when it is back online. Verification continues through other trusted sources where available.",
  ],
  ["What if the SMS or notification is late?", "PayXa keeps reconciling. Late evidence is matched when it arrives, and payments after expiry are flagged as late-payment exceptions."],
  [
    "What if two payments have the same amount?",
    "If two open orders share an amount and cannot be uniquely identified, PayXa sends them to review rather than guessing. Two equal payments must never complete the wrong order.",
  ],
  [
    "Does PayXa charge any fees?",
    "The Free Starter plan has a ₹0 PayXa platform fee. Bank or PSP charges, applicable taxes and provider fees may still apply and are separate.",
  ],
  [
    "How are refunds handled?",
    "Money goes directly to you, so PayXa does not hold funds or issue refunds itself. You refund from your own account and record it in PayXa. Integrated refunds may come later where a provider supports them.",
  ],
  ["How do I integrate the API?", "Create orders from your backend with your secret key, open checkout with the JavaScript SDK or a hosted link, and fulfil on the signed payment.verified webhook."],
  [
    "What if the customer pays after checkout expires?",
    "The payment is recorded as a late-payment exception and shown for review. You decide whether to fulfil or refund it.",
  ],
];
