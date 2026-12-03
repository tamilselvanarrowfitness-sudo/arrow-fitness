# ARROW FITNESS TODO

## Public website and brand — open
- Home: show a hero banner, a “Join Now” button, gym highlights, a transformation gallery, and testimonials.
- About: show the gym story, facilities, and timings.
- Trainers: show cards with each trainer’s photo, name, specialization, experience, certifications, and a “Book a session” button.
- Membership Plans: show Monthly, Quarterly, Half-Yearly, and Yearly plans with editable prices; include a personal-training add-on and a discount/offer banner.
- Gallery: include photos and videos.
- Contact: show the address “Aalakkudi Road, Vallam, Thanjavur, Tamil Nadu – 613403,” a Google Map of Vallam, Thanjavur, phone, click-to-chat WhatsApp button, and enquiry form.
- Build for English and Tamil with a language toggle; use Indian Rupees (₹); apply the requested bold, energetic, modern, dark theme with an arrow-themed logo and strong red/orange accent; make the experience responsive and mobile-first.
- Include social media links for Instagram, Facebook, and YouTube, using editable placeholder destinations when the owner’s URLs are unknown.

## Store, cart, and checkout — open
- Include supplements such as protein, creatine, pre-workout, and BCAA, plus accessories such as gloves, belts, shakers, and bands.
- Provide categories, product search, product pages, cart, and checkout.
- Include product, stock, price, order, and order-status administration as part of the admin outcome below.
- Clearly distinguish any demo checkout from a connected payment transaction until a payment provider is configured.

## Member portal — open
- Provide sign-up and log-in entry using phone number + OTP, with the actual provider integration status communicated accurately.
- Show profile, active plan, expiry date, and days left.
- Show payment history and a downloadable-receipt affordance for payments.
- Show attendance record, assigned trainer, workout plan, and diet plan.
- Allow members to renew membership online; do not claim a payment succeeded unless a payment provider confirms it.

## Admin / owner dashboard — open
- Members list: add, edit, delete, search, and filter by active, expired, and expiring soon; include photo, phone, plan, join date, and expiry date.
- Trainers list: add, edit, delete, manage schedule, and view assigned members.
- Membership plans and fee management: manage the plan options and editable fees.
- Payments: record cash/UPI/online payments, pending dues, and daily/monthly income reports.
- Store management: manage products, stock, prices, orders, and order status.
- Attendance tracking: support manual tracking and a clearly identified QR check-in integration path.
- Enquiries and leads: manage enquiries from the website.
- Reports: revenue, new members, expiries, and top-selling products.
- Role-based access: Admin, Coach, and Member.

## Notifications and communication — open
- Provide WhatsApp messaging integration status or a click-to-chat fallback for welcome messages, payment confirmation, membership-expiry reminders at 7 days, 3 days, and on expiry day, and offers or announcements.
- Provide SMS and email as backup-channel integration options.
- Include owner and member payment-notification workflow states after each payment.
- Include coach notification workflow states for new member assignments and plan changes.
- Provide broadcast-message composition for all members or selected groups.
- Clearly mark third-party message delivery and automated schedules as disconnected unless the required provider credentials and configuration are supplied.

## Coach workspace — open
- Provide coach login entry to view the coach’s assigned members.
- Allow the coach to add workout and diet plans and track member progress.
- Show notification workflow states for new assignments and renewals.

## Security, editable content, and localization — open
- Keep the website SEO-friendly, fast, and responsive; use HTTPS hosting, hashed-password/session security where applicable, and role-based access for Admin, Coach, and Member.
- Use editable placeholder content for business details, trainers, membership prices, products, offers, photos, gallery, testimonials, contact/social links, and operational records.
- Include Google Maps embed and social media links for Instagram, Facebook, and YouTube.
- Do not claim that unconfigured OTP, payment, WhatsApp, SMS, email, or QR providers are live.

## Diagnostics and delivery — open
- Register the project language diagnostics before the first application-code edit and resolve actionable diagnostics.
- Serve `GET /manus-routes.json` with every implemented page route and keep it synchronized with the route source.
- Validate with static checks, existing project checks, and HTTP requests; save the approved delivery as a project checkpoint.
