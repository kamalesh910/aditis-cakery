# Aditi's Cakery -- OrderFlow

## Product Requirements Document and Kiro Build Specification

**Document type:** Product Requirements Document (PRD) + Technical Build
Brief\
**Version:** 1.0\
**Status:** Initial implementation specification -- validate with bakery
owner before production use\
**Product owner:** Aditi's Cakery (proposed)\
**Technology partner / developer:** To be agreed\
**Working product name:** Aditi's OrderFlow\
**Primary objective:** Organise custom cake enquiries, design approvals,
quotations, payment verification, preparation and pickup in one
lightweight system.

------------------------------------------------------------------------

# 1. Executive Summary

Aditi's Cakery currently receives customer enquiries primarily through
Instagram and WhatsApp. The published ordering process asks customers to
provide their event/pickup date, cake size, flavour and a reference
image. The bakery reviews whether the requested design is feasible,
shares a quotation or suggests an alternative, collects 100% advance
payment after finalisation, and arranges collection. Regular delivery is
not offered; collection options described by the bakery include
self-pickup, Porter for smaller cakes, and Uber/Ola AC cab pickup for
larger cakes. Special arrangements may be possible for wedding cakes
above approximately 4--5 kg at an additional charge.

The recent increase in enquiries and a reported backlog of 300+ total
orders/enquiries creates a risk of scattered information, missed
follow-ups, duplicate work, quotation delays and pickup-scheduling
mistakes. The exact split between enquiries, approved orders, paid
orders and completed orders is not yet known and must be established
during discovery.

The proposed solution is a mobile-first customer request portal plus a
secure internal dashboard. The portal captures structured requirements
and reference images. The dashboard allows staff to review requests,
discuss feasibility, propose alternatives, create quotations, record
customer approval, verify payments, schedule production/pickup and
update order status.

The first release is deliberately small. It should not attempt to
automate cake design decisions, replace human judgement, or introduce
complex payment/WhatsApp integrations before the bakery has validated
the workflow.

## 1.1 Product vision

Give the bakery one reliable operational view of every customer request
and confirmed order, while keeping WhatsApp available as the familiar
customer communication channel.

## 1.2 Success principle

The system is successful if the bakery team can reliably answer: - What
requests have arrived? - Which requests still need review? - Which
customers are waiting for a quotation? - Which quotations are awaiting
customer approval? - Which payments are awaiting verification? - Which
orders are confirmed and need preparation? - What must be prepared and
collected on each date? - Who is responsible for the next action?

------------------------------------------------------------------------

# 2. Business Context and Current Workflow

## 2.1 Current customer process

1.  Customer contacts the bakery through WhatsApp (often discovered
    through Instagram).
2.  Customer shares:
    -   Event/pickup date
    -   Cake size in kg
    -   Cake flavour
    -   Reference image of desired cake design
    -   Any additional requirements
3.  Bakery reviews whether the requested design is feasible.
4.  Bakery shares a quotation and confirms feasibility.
5.  If the design is not feasible, bakery may suggest alternatives.
6.  Once details are finalised, bakery shares its payment QR code.
7.  The order is confirmed only after receiving 100% advance payment.
8.  Customer provides preferred pickup date and time; bakery
    assigns/accepts a pickup slot.
9.  Customer collects the cake or arranges an appropriate third-party
    pickup. Regular delivery is not offered according to the published
    process.

## 2.2 Current operational risks to validate

-   Enquiries are spread across Instagram and WhatsApp conversations.
-   Customer details and cake requirements may need to be re-read and
    manually copied.
-   Reference images can become difficult to locate later.
-   Staff may not have a shared view of quotation and payment status.
-   Follow-ups may be missed during busy periods.
-   Pickup requests may exceed the bakery's production or collection
    capacity.
-   Staff may duplicate responses or work on the same enquiry without
    clear ownership.

These are hypotheses to validate with the owner and staff, not confirmed
findings.

## 2.3 Discovery facts currently known

-   The bakery has reportedly received 300+ total orders/enquiries in a
    recent backlog period. It is not yet confirmed whether this means
    enquiries, paid orders or a mixture.
-   The team is estimated at 4--8 people.
-   Current ordering channels are Instagram and WhatsApp.
-   The proposed engagement is an exclusive custom system for Aditi's
    Cakery.
-   The proposed role is technology partner responsible for development
    and ongoing technology operations.
-   Initial development should be a low-cost MVP.
-   The developer currently follows the bakery on Instagram but has not
    yet established contact with the owner.

------------------------------------------------------------------------

# 3. Goals, Non-Goals and Product Principles

## 3.1 MVP goals

1.  Capture new customer requests in a consistent format.
2.  Allow staff to register existing enquiries from WhatsApp/Instagram
    manually.
3.  Centralise reference images and customer requirements.
4.  Provide a clear review and quotation workflow.
5.  Record customer approval and payment verification.
6.  Manage pickup dates and time slots with capacity controls.
7.  Provide a shared order dashboard for the bakery team.
8.  Maintain an audit trail for important changes.
9.  Keep customer communication simple through click-to-WhatsApp links
    and manually sent messages in the first release.
10. Provide basic operational reports.

## 3.2 Non-goals for MVP

Do not build these in the first release unless the owner explicitly
changes scope: - Full e-commerce storefront or shopping cart. -
Automated cake design generation or AI feasibility decisions. -
Automated pricing based on image recognition. - Direct integration with
Instagram messaging. - Official WhatsApp Business Platform automation. -
Payment gateway checkout or automatic bank reconciliation. - Delivery
fleet or courier management. - Multi-bakery SaaS functionality. -
Inventory, ingredient procurement, recipes or accounting. - Customer
loyalty points, coupons or marketing campaigns. - Native Android/iOS
applications.

## 3.3 Product principles

-   Mobile-first: customers are likely to open the order form from
    Instagram on a phone.
-   Human approval: bakery staff make all feasibility and pricing
    decisions.
-   Payment safety: a screenshot is not proof of payment; authorised
    staff must verify receipt.
-   No false confirmation: a request is not a confirmed order until the
    bakery has accepted it and payment is verified.
-   Capacity-aware scheduling: the system must not promise unavailable
    pickup slots.
-   Minimal customer data: collect only what is needed to fulfil the
    order.
-   Simple operations: the MVP should reduce work, not add a complicated
    process.
-   Clear accountability: record who changed an order and when.

------------------------------------------------------------------------

# 4. Users, Roles and Permissions

## 4.1 Customer (public user)

Can: - View bakery ordering instructions. - Submit an order enquiry. -
Upload reference image(s). - Provide occasion, size, flavour, date and
preferences. - View a secure quotation/approval link if enabled. -
Accept or decline a quotation. - Open WhatsApp to contact the bakery.

Cannot: - View other customers or orders. - Confirm payment. - Change a
confirmed order without bakery approval. - See internal staff notes,
cost information or other private data.

## 4.2 Owner / Administrator

Can: - View all enquiries and orders. - Create, edit and assign staff
accounts. - Configure flavours, sizes, catalogue designs and pickup
capacity. - Review designs and mark feasibility. - Create and revise
quotations. - Record and verify payments. - Confirm, cancel or close
orders. - Manage pickup schedules. - View reports and audit history. -
Configure business settings and message templates.

## 4.3 Staff

Can, subject to permissions: - View assigned or permitted orders. -
Register enquiries received through WhatsApp/Instagram. - Add customer
requirements and images. - Update review and preparation status. - Draft
quotations if authorised. - Update pickup readiness. - Add internal
notes.

Only owner/admin or specifically authorised staff can verify payments,
change critical business settings or perform other privileged actions.

## 4.4 Role-based access matrix

  Capability                          Customer              Staff   Owner/Admin
  --------------------------- ---------------- ------------------ -------------
  Submit public enquiry                    Yes                 No            No
  View all orders                           No   Permission-based           Yes
  Register manual enquiry                   No                Yes           Yes
  Review design feasibility                 No                Yes           Yes
  Create quotation                          No   Permission-based           Yes
  Approve quotation             Own order only                 No            No
  Verify payment                            No   Permission-based           Yes
  Manage pickup capacity                    No                 No           Yes
  Update preparation status                 No                Yes           Yes
  Manage users/settings                     No                 No           Yes
  View audit history                        No            Limited           Yes

------------------------------------------------------------------------

# 5. Customer Experience Requirements

## 5.1 Public pages

### Page 1: Ordering information / landing page

Display: - Bakery name and approved logo/brand assets. - Short ordering
instructions. - Notice that orders are subject to feasibility and
confirmation. - Expected response time (owner-configurable; published
instructions currently mention 24 hours and up to 48 hours during busy
periods). - Notice that regular delivery is not offered, if the owner
confirms this remains current. - "Start an order" call to action. -
WhatsApp contact shortcut.

Do not copy Instagram artwork or use brand assets until the owner
authorises their use.

### Page 2: Customer details

Fields: - Full name (required) - WhatsApp/mobile number (required) -
Email (optional; only if owner wants it) - Occasion/event type (required
or "Other") - Additional occasion details (optional)

Validation: - Normalise phone number to international format where
possible. - Validate required fields and length. - Do not expose the
phone number in public URLs.

### Page 3: Cake requirements

Fields: - Required date (required) - Preferred pickup time or time
window (required as a preference, not guaranteed) - Cake size/weight
(select from owner-configured options, with "Other / discuss" if
enabled) - Flavour (select from active owner-configured flavours) -
Design path: - I have a reference image - I would like help choosing a
design - Design description / message (optional) - Dietary/allergy notes
(optional, with a clear note that the bakery must confirm suitability;
do not claim allergen-free handling without owner confirmation) -
Additional requirements (optional)

The system must not hardcode cake sizes, flavours, prices or available
dates. These are business-configurable values.

### Page 4: Reference image upload

Requirements: - Allow JPG, JPEG, PNG and WEBP initially. - Configurable
maximum file size; recommended initial limit 8 MB per image. - Allow
multiple images only if the owner approves; initial default can be 1--3
images. - Validate file type and size on both client and server. - Store
files in private or access-controlled object storage. - Save image
metadata and secure storage key/URL in the database. - Do not store
image binary data in PostgreSQL. - Avoid publicly guessable image
URLs. - Provide clear upload progress and error states. - Allow customer
to remove an image before submission.

### Page 5: Review and submit

Show a summary of all submitted details and uploaded images. Require
customer confirmation that the details are accurate and that the request
is an enquiry, not a confirmed order.

On successful submission: - Generate a human-friendly order reference,
e.g. `AC-YYYY-00001`. - Show acknowledgement that the bakery will review
the request. - Explain that the order is not confirmed until the
quotation is accepted and advance payment is verified. - Provide a
WhatsApp contact shortcut. - Do not display internal database IDs.

## 5.2 Customer quotation approval

For MVP, quotation approval may be handled manually through WhatsApp. If
implementing a web approval link: - Use a cryptographically random,
unguessable, expiring token. - Link must be scoped to one order and one
quotation version. - Customer can accept or decline. - Acceptance must
record timestamp and quotation version. - A revised quotation
invalidates the previous approval link. - Do not allow unauthenticated
access to customer records through a sequential order number. - Provide
a confirmation screen after acceptance/decline.

------------------------------------------------------------------------

# 6. Internal Admin Application Requirements

## 6.1 Login and access

-   Secure staff login.
-   Passwords must be hashed using a modern password hashing algorithm.
-   Role-based authorisation on backend APIs, not just hidden frontend
    buttons.
-   Session/token expiry and logout.
-   Rate-limit login attempts.
-   Owner can deactivate staff accounts.
-   Do not create a public staff registration endpoint.

## 6.2 Dashboard

Show configurable date-range summaries: - New enquiries. - Awaiting
review. - Awaiting quotation. - Quotations awaiting customer response. -
Payment pending. - Confirmed orders. - In preparation. - Ready for
pickup. - Collected. - Overdue or at-risk orders.

Dashboard counts must be calculated from actual data and defined status
rules. Do not use hardcoded sample metrics in production.

## 6.3 Order list

Filters: - Order number. - Customer name / phone
(permission-controlled). - Created date. - Pickup date. - Order
status. - Payment status. - Cake size. - Flavour. - Assigned staff
member. - Source: website, Instagram, WhatsApp, walk-in/other.

Sorting: - Earliest pickup date. - Newest enquiry. - Oldest unreviewed
enquiry. - Status. - Recently updated.

List columns: - Order number. - Customer. - Request date. - Pickup
date. - Cake size/flavour. - Order status. - Payment status. - Assigned
staff. - Last updated.

## 6.4 Order detail page

Sections: 1. Customer details. 2. Cake requirements. 3. Reference
images. 4. Design feasibility decision. 5. Alternative design proposals.
6. Quotation history. 7. Customer approval history. 8. Payment records.
9. Pickup/production details. 10. Internal notes. 11. Activity timeline.

Actions must be permission-controlled and validated by the backend.

## 6.5 Backlog registration

This is a high-priority MVP feature.

Staff must be able to manually enter an enquiry received through
WhatsApp or Instagram.

Required fields: - Customer name. - Phone number, if available. - Source
channel. - Original enquiry date, if known. - Pickup/event date, if
known. - Cake size/flavour, if known. - Design description. - Reference
image, if available. - Current state: enquiry, review, quotation,
awaiting payment, confirmed, completed, cancelled or unknown. - Assigned
staff. - Internal note.

Important: - Distinguish historical enquiries from confirmed orders. -
Do not assume every record in the reported backlog is a paid order. -
Allow unknown/missing details. - Preserve original enquiry date
separately from date entered into the system. - Avoid duplicate records
using configurable duplicate warnings (for example, same phone + same
pickup date), but allow authorised staff to proceed when records are
legitimately separate.

## 6.6 Design review

Staff can: - Mark design as feasible. - Mark design as not feasible. -
Request clarification. - Suggest one or more alternatives. - Add
internal notes. - Attach catalogue designs or images. - Record who made
the decision and when.

The system must not make design feasibility decisions automatically.

## 6.7 Quotation management

A quotation should include: - Order reference. - Quotation version. -
Total price. - Optional itemised components. - Included/excluded
items. - Special instructions. - Valid-until date
(optional/configurable). - Advance payment requirement (default 100%,
configurable by owner). - Created by and timestamp. - Status: draft,
sent, accepted, declined, expired, superseded.

Rules: - Only authorised users can issue quotations. - A sent quotation
is immutable; revisions create a new version. - Customer approval is
tied to a specific version. - If the customer requests changes, create a
new version. - Keep a full quotation history. - Do not calculate price
automatically from design images.

## 6.8 Payment management

MVP payment method: - Existing bakery UPI QR/payment instructions. -
Customer may share transaction reference or screenshot through the
agreed communication channel. - Staff records payment amount, payment
date, method, transaction reference and notes. - Authorised staff
manually verifies receipt.

Payment statuses: - NOT_REQUESTED - PENDING - PARTIALLY_PAID (only if
owner permits partial payments) - PAID - FAILED / NOT_RECEIVED -
REFUNDED - PARTIALLY_REFUNDED

Rules: - Default order confirmation requires 100% advance payment,
reflecting the published process; owner must confirm this rule before
production launch. - Payment screenshot upload does not automatically
mark payment as paid. - Verification must record user, timestamp and
amount. - Prevent duplicate payment references where practical. -
Refunds require an authorised action and audit entry. - Do not store UPI
PINs, card data, bank credentials or other payment secrets.

## 6.9 Pickup scheduling and capacity

Owner can configure: - Working days. - Pickup windows. - Slot
duration. - Maximum orders per slot. - Daily order capacity. - Blackout
dates / holidays. - Special capacity rules.

Important distinction: - Cake production capacity and pickup-slot
capacity are not necessarily the same. Keep them as separate
configurable limits if the owner needs both. - Customer-selected
date/time is a preference until staff confirms it. - Prevent overbooking
using database transactions or an equivalent concurrency-safe
mechanism. - When capacity is full, show alternative dates/slots. -
Allow authorised staff to override capacity with a reason. - Record all
changes to confirmed pickup schedules. - Provide a daily preparation and
collection view.

## 6.10 Production and collection statuses

Suggested statuses: - CONFIRMED - IN_PREPARATION - READY_FOR_PICKUP -
COLLECTED

Optional: - ON_HOLD - CANCELLED

Staff can add internal production notes and mark ready/collected. Do not
add recipe or ingredient inventory management in MVP.

## 6.11 Catalogue management

Basic owner-managed catalogue: - Design name. - Category. - Image(s). -
Description. - Active/inactive. - Indicative starting price (optional;
clearly label as indicative). - Notes on size or customisation
limitations.

Categories can include birthday, anniversary, floral, minimalist,
cartoon, wedding and photo cakes, but the owner must confirm the actual
catalogue.

Catalogue images must be authorised for use.

------------------------------------------------------------------------

# 7. Order State Machine and Business Rules

## 7.1 Suggested lifecycle

`NEW → UNDER_REVIEW → DESIGN_APPROVED → QUOTATION_SENT → CUSTOMER_APPROVED → PAYMENT_PENDING → CONFIRMED → IN_PREPARATION → READY_FOR_PICKUP → COLLECTED`

Alternative paths: -
`UNDER_REVIEW → ALTERNATIVE_PROPOSED → CUSTOMER_APPROVED` or
`CUSTOMER_DECLINED`. - `UNDER_REVIEW → NEEDS_INFORMATION`. - Any
eligible pre-confirmation state may move to `CANCELLED` or `CLOSED`. - A
request may be `REJECTED` by the bakery.

Do not force every order through every status if the actual business
workflow does not require it. Define allowed transitions centrally in
the backend.

## 7.2 Critical rules

1.  An enquiry is not a confirmed order.
2.  Design approval is a human decision.
3.  A quotation must exist before customer approval.
4.  Customer approval applies to a specific quotation version.
5.  Payment must be verified by authorised staff.
6.  Order confirmation occurs only when bakery approval and required
    payment conditions are satisfied.
7.  Pickup is confirmed by staff, not merely selected by the customer.
8.  A confirmed order's price and pickup schedule cannot be silently
    changed.
9.  Every critical status, quotation, payment and scheduling change is
    audited.
10. Notifications must not claim payment is received until verified.
11. Staff must be able to see overdue follow-ups.
12. Cancelled orders must retain history.

------------------------------------------------------------------------

# 8. Notifications and WhatsApp Strategy

## 8.1 MVP communication approach

Do not integrate the official WhatsApp Business API in the first release
unless the owner specifically requests it and accepts setup/usage costs.

Implement: - Click-to-WhatsApp link from customer portal. - Admin button
to open WhatsApp with a prefilled message. - Copy-message action as
fallback. - Message templates stored in configuration. - Record
internally when a message was marked as sent, if useful; do not claim
delivery/read status unless the integration actually provides it.

## 8.2 Suggested templates

### Enquiry acknowledgement

"Hello {customerName}, we have received your cake request. Your
reference number is {orderNumber}. Our team will review your
requirements and get back to you. Your order is not confirmed yet."

### Clarification required

"Hello {customerName}, we need a little more information for request
{orderNumber}: {question}. Please reply here so we can continue."

### Quotation ready

"Hello {customerName}, the quotation for request {orderNumber} is ready.
Cake details: {cakeSummary}. Quoted amount: {amount}. Please review and
confirm if you would like to proceed."

### Alternative design

"Hello {customerName}, the requested design for {orderNumber} may not be
feasible. We would like to suggest this alternative:
{alternativeDescription}. Please let us know if you would like to
proceed with it."

### Payment pending

"Hello {customerName}, your quotation for {orderNumber} has been
accepted. Please complete the requested advance payment using the
payment instructions shared by our team. The order is confirmed only
after payment verification."

### Payment verified

"Hello {customerName}, your payment has been verified and order
{orderNumber} is confirmed. Pickup details: {pickupDate},
{pickupWindow}."

### Ready for pickup

"Hello {customerName}, your cake for order {orderNumber} is ready for
collection. Please follow the agreed pickup instructions."

Templates must be reviewed and approved by the bakery. Use approved
WhatsApp templates and applicable consent rules if official API
automation is added later.

------------------------------------------------------------------------

# 9. Technical Architecture

## 9.1 Recommended stack

  -----------------------------------------------------------------------
  Layer                               Technology
  ----------------------------------- -----------------------------------
  Frontend                            Angular (current stable version
                                      compatible with team environment)

  UI                                  Angular Material or a consistent
                                      lightweight component system

  Backend                             Java 17 or 21 + Spring Boot 3.x

  API                                 REST + JSON

  Database                            PostgreSQL

  ORM                                 Spring Data JPA / Hibernate

  Migrations                          Flyway

  Authentication                      Spring Security

  Image storage                       S3-compatible storage or Cloudinary

  API documentation                   OpenAPI / Swagger

  Testing                             JUnit 5, Mockito, Testcontainers
                                      where practical, Angular testing
                                      tools

  Build                               Maven

  Deployment                          Managed application hosting / cloud
                                      VM / container platform

  Observability                       Structured logs, health checks and
                                      error monitoring
  -----------------------------------------------------------------------

Use a modular monolith. Do not introduce microservices, Kafka, Redis or
Kubernetes in the MVP unless a demonstrated requirement emerges.

## 9.2 High-level architecture

``` text
Customer Mobile Browser       Admin/Staff Browser
          |                            |
          +------------+---------------+
                       |
                 Angular App
                       |
                 HTTPS / REST
                       |
              Spring Boot Application
                       |
       +---------------+----------------+
       |               |                |
   PostgreSQL     Object Storage     Notification
   (business      (reference         Adapter
    records)       images)           (WhatsApp link
                                      / future API)
```

## 9.3 Backend modules

``` text
com.aditiscakery.orderflow
├── auth
├── user
├── customer
├── order
├── design
├── quotation
├── payment
├── scheduling
├── notification
├── report
├── audit
├── configuration
└── common
```

Each module should have clear boundaries. Keep controllers thin,
business rules in services/domain logic, and persistence behind
repositories.

## 9.4 Suggested database tables

### users

-   id (UUID)
-   name
-   email / username
-   password_hash
-   role
-   active
-   created_at
-   updated_at

### customers

-   id (UUID)
-   name
-   phone
-   email (nullable)
-   created_at
-   updated_at

### orders

-   id (UUID)
-   order_number (unique)
-   customer_id
-   source_channel
-   occasion
-   required_date
-   preferred_pickup_start
-   preferred_pickup_end
-   confirmed_pickup_slot_id (nullable)
-   cake_weight
-   flavour
-   design_type
-   design_description
-   allergy_notes (nullable)
-   status
-   payment_status
-   assigned_staff_id (nullable)
-   original_enquiry_at (nullable)
-   created_at
-   updated_at
-   version (optimistic locking)

### order_images

-   id
-   order_id
-   storage_key
-   original_filename
-   content_type
-   file_size
-   uploaded_at

### design_catalogue

-   id
-   name
-   category
-   description
-   image_storage_key
-   indicative_price (nullable)
-   active
-   created_at
-   updated_at

### order_alternatives

-   id
-   order_id
-   catalogue_item_id (nullable)
-   description
-   image_storage_key (nullable)
-   status
-   proposed_by
-   proposed_at
-   customer_response_at (nullable)

### quotations

-   id
-   order_id
-   version_number
-   total_amount
-   currency
-   notes
-   valid_until (nullable)
-   status
-   created_by
-   created_at

### quotation_items (optional for MVP)

-   id
-   quotation_id
-   description
-   amount

### quotation_approvals

-   id
-   quotation_id
-   decision
-   decision_token_hash (if link-based)
-   token_expires_at
-   decided_at

### payments

-   id
-   order_id
-   amount
-   method
-   transaction_reference
-   status
-   recorded_by
-   verified_by (nullable)
-   verified_at (nullable)
-   created_at

### pickup_slots

-   id
-   pickup_date
-   start_time
-   end_time
-   max_capacity
-   allocated_capacity
-   active

### staff_assignments

-   id
-   order_id
-   user_id
-   assigned_by
-   assigned_at

### order_history

-   id
-   order_id
-   actor_user_id (nullable for system/public events)
-   event_type
-   previous_value (JSON)
-   new_value (JSON)
-   note
-   created_at

### internal_notes

-   id
-   order_id
-   user_id
-   note
-   created_at

### business_settings

-   id
-   setting_key
-   setting_value
-   updated_by
-   updated_at

Use foreign keys, indexes, constraints and database migrations. Store
timestamps in UTC and display them in the configured business timezone
(initially Asia/Kolkata).

------------------------------------------------------------------------

# 10. REST API Specification

Use consistent response envelopes, validation errors and pagination.
Exact endpoint names can be adjusted, but preserve the business
capabilities.

## 10.1 Public APIs

  -------------------------------------------------------------------------------------------
  Method                  Endpoint                                    Purpose
  ----------------------- ------------------------------------------- -----------------------
  GET                     `/api/public/config`                        Public ordering
                                                                      configuration

  GET                     `/api/public/catalogue`                     Active catalogue items

  GET                     `/api/public/pickup-availability`           Available request
                                                                      dates/slots

  POST                    `/api/public/orders`                        Submit enquiry

  POST                    `/api/public/orders/{orderNumber}/images`   Upload image using
                                                                      secure upload flow

  GET                     `/api/public/quotations/{token}`            View specific quotation

  POST                    `/api/public/quotations/{token}/decision`   Accept/decline
                                                                      quotation
  -------------------------------------------------------------------------------------------

Public endpoints must not expose internal records or allow enumeration.
Prefer a secure upload flow that validates order ownership or uses a
short-lived upload token.

## 10.2 Admin APIs

  ---------------------------------------------------------------------------------------------
  Method                  Endpoint                                      Purpose
  ----------------------- --------------------------------------------- -----------------------
  POST                    `/api/auth/login`                             Staff login

  POST                    `/api/auth/logout`                            Logout / token
                                                                        invalidation as
                                                                        applicable

  GET                     `/api/admin/dashboard`                        Dashboard summary

  GET                     `/api/admin/orders`                           Paginated order search

  POST                    `/api/admin/orders`                           Manually register
                                                                        enquiry

  GET                     `/api/admin/orders/{id}`                      Order detail

  PATCH                   `/api/admin/orders/{id}`                      Update editable fields

  POST                    `/api/admin/orders/{id}/assignments`          Assign staff

  POST                    `/api/admin/orders/{id}/design-decision`      Record feasibility
                                                                        decision

  POST                    `/api/admin/orders/{id}/alternatives`         Propose alternative

  POST                    `/api/admin/orders/{id}/quotations`           Create quotation
                                                                        version

  POST                    `/api/admin/orders/{id}/payments`             Record payment

  POST                    `/api/admin/payments/{id}/verify`             Verify payment

  POST                    `/api/admin/orders/{id}/status-transitions`   Validated status
                                                                        transition

  GET                     `/api/admin/pickup-slots`                     List slots

  POST                    `/api/admin/pickup-slots`                     Create/configure slots

  PATCH                   `/api/admin/pickup-slots/{id}`                Update slot

  GET                     `/api/admin/reports/summary`                  Operational report

  GET                     `/api/admin/audit`                            Audit search
  ---------------------------------------------------------------------------------------------

For every write API: - Validate permissions. - Validate business
state. - Use transactions where multiple records change. - Return
meaningful validation errors. - Write audit history. - Prevent lost
updates with optimistic locking or equivalent concurrency controls.

------------------------------------------------------------------------

# 11. UI / UX Design Direction

## 11.1 Brand direction

Use the bakery's approved visual identity only after permission.

The supplied Instagram ordering slides suggest: - Soft blush/pastel pink
backgrounds. - Rose/mauve accent tones. - Deep burgundy text. - Elegant
serif headings paired with readable sans-serif body text. - Rounded
cards and subtle borders. - Small decorative bakery motifs used
sparingly.

Do not overdecorate the admin interface. Operational readability is more
important than decorative styling.

## 11.2 Responsive requirements

Customer portal: - Mobile-first. - Large touch targets. - Simple
multi-step form. - Clear progress indicator. - Image preview. -
Save/retry behaviour where feasible. - Accessible labels and validation
messages.

Admin: - Desktop-friendly table and dashboard. - Responsive tablet
layout. - Mobile staff view for quick status updates. - Search and
filters should remain usable on smaller screens.

## 11.3 Core admin navigation

-   Dashboard
-   Orders
-   Calendar
-   Design Catalogue
-   Customers
-   Reports
-   Staff & Settings

Only show navigation items permitted for the logged-in role.

## 11.4 Design system tokens (initial suggestions)

Use CSS variables and centralise tokens. Values below are initial design
suggestions, not extracted brand specifications.

``` css
:root {
  --color-brand-primary: #B84F6B;
  --color-brand-dark: #7D2944;
  --color-brand-soft: #F9E5EA;
  --color-background: #FFF9FA;
  --color-surface: #FFFFFF;
  --color-text-primary: #38252B;
  --color-text-secondary: #78666C;
  --color-border: #EBD5DC;
  --color-success: #287A52;
  --color-warning: #A66A19;
  --color-danger: #B33A48;
  --radius-card: 16px;
}
```

------------------------------------------------------------------------

# 12. Security, Privacy and Reliability

Minimum requirements: - HTTPS only in deployed environments. - Strong
password hashing. - Role-based backend authorisation. - Input validation
and output encoding. - CSRF protection if cookie-based authentication is
used. - CORS restricted to approved frontend origins. - Rate limiting on
public submission, login and upload endpoints. - Secure, non-public
image storage. - Upload file type, size and content validation. -
Randomised, expiring customer approval tokens. - No secrets committed to
source control. - Environment-based configuration and secret
management. - Database backups with a tested restore procedure. - Audit
log for privileged actions. - Avoid logging full phone numbers, payment
references or private customer details unnecessarily. - Data retention
and deletion policy agreed with the bakery. - Error messages must not
reveal stack traces or sensitive information. - Dependency and container
image updates should be reviewed periodically.

Do not use customer data or reference images for unrelated purposes.
Define access and retention with the bakery.

------------------------------------------------------------------------

# 13. Testing Strategy

## 13.1 Backend tests

-   Order submission validation.
-   Duplicate warning logic.
-   Allowed/blocked status transitions.
-   Quotation versioning.
-   Customer approval tied to correct version.
-   Payment verification permissions.
-   100% advance-payment rule (if confirmed by owner).
-   Pickup capacity concurrency.
-   Staff role permissions.
-   Audit event creation.
-   Image upload validation.

## 13.2 Frontend tests

-   Customer form validation.
-   Image upload and preview.
-   Mobile responsiveness.
-   Admin order filters.
-   Quotation creation.
-   Payment status display.
-   Calendar and capacity states.
-   Role-specific navigation and actions.
-   Error/loading/empty states.

## 13.3 End-to-end scenarios

1.  Customer submits a request with a reference image.
2.  Staff reviews and approves design.
3.  Staff creates quotation.
4.  Customer accepts quotation.
5.  Staff records and verifies full payment.
6.  Order becomes confirmed.
7.  Staff moves order into preparation.
8.  Staff marks order ready.
9.  Customer collects cake.
10. Order is marked collected and history is preserved.

Alternative scenario: 1. Customer submits an infeasible design. 2. Staff
proposes alternative. 3. Customer declines. 4. Enquiry is closed without
creating a confirmed order.

Backlog scenario: 1. Staff manually registers an existing WhatsApp
enquiry. 2. Staff records original enquiry date and source. 3. Missing
information remains explicitly unknown. 4. Staff assigns an owner and
follows up. 5. Enquiry proceeds through the normal workflow.

------------------------------------------------------------------------

# 14. Delivery Plan

This is a proposed part-time delivery plan. Actual dates should be
agreed after discovery.

## Phase 0 -- Discovery and approval (3--5 working days)

Deliverables: - Owner/staff workflow discussion. - Current backlog
classification. - Confirmed roles and permissions. - Confirmed cake
sizes/flavours/catalogue requirements. - Confirmed payment and pickup
rules. - Approved MVP scope. - Written pilot agreement.

Exit criteria: owner approves requirements and pilot scope.

## Phase 1 -- Foundation (Week 1)

-   Repository setup.
-   Angular and Spring Boot applications.
-   PostgreSQL and Flyway.
-   Authentication and roles.
-   Common error handling.
-   Initial UI theme and navigation.
-   CI/build checks.

## Phase 2 -- Order intake and backlog (Week 2)

-   Public order form.
-   Customer validation.
-   Image upload.
-   Order number generation.
-   Admin order listing and details.
-   Manual backlog entry.
-   Search and filters.

## Phase 3 -- Review, quotation and payment (Week 3)

-   Feasibility review.
-   Alternative design flow.
-   Quotation creation/versioning.
-   Customer decision flow or manual WhatsApp approval recording.
-   Payment recording and verification.
-   Audit history.

## Phase 4 -- Scheduling and operations (Week 4)

-   Pickup availability.
-   Capacity controls.
-   Production and collection statuses.
-   Staff assignment.
-   WhatsApp message shortcuts.
-   Basic reports.

## Phase 5 -- UAT and pilot (Week 5)

-   Test with owner and staff.
-   Import a small, verified subset of backlog.
-   Run limited new enquiries through the system.
-   Fix critical defects.
-   Train staff.
-   Confirm backup and support process.

A 5--7 week overall target is more realistic if the developer is working
part-time or owner feedback is delayed.

------------------------------------------------------------------------

# 15. MVP Acceptance Criteria

The MVP is ready for a controlled pilot when:

1.  A customer can submit an enquiry on mobile.
2.  Required fields are validated.
3.  Reference images are securely uploaded and viewable by authorised
    staff.
4.  Every request receives a unique human-readable order number.
5.  Staff can manually register existing Instagram/WhatsApp enquiries.
6.  Admin can search and filter orders.
7.  Staff can record design feasibility and alternatives.
8.  Authorised users can create and revise quotations.
9.  Customer approval is recorded against a quotation version.
10. Payment can be recorded and manually verified by an authorised user.
11. An order is not confirmed before required approval and payment
    conditions are satisfied.
12. Pickup capacity is checked without race-condition overbooking.
13. Staff can update preparation and collection status.
14. Important changes are recorded in order history.
15. Role-based access is enforced by backend APIs.
16. Backups are configured and restore steps documented.
17. Owner and designated staff complete UAT.
18. No critical or high-severity security defect remains open.

------------------------------------------------------------------------

# 16. Operational Reports

MVP reports: - Enquiries received by day/week. - Enquiries by source
channel. - Enquiries awaiting review. - Quotations awaiting customer
response. - Payment pending. - Confirmed orders by pickup date. - Orders
by preparation status. - Orders collected. - Cancelled/rejected
enquiries. - Staff workload (basic assignment counts).

Do not label enquiries as revenue. Revenue reporting should use verified
payments and clearly distinguish gross order value, amounts received,
refunds and outstanding amounts.

------------------------------------------------------------------------

# 17. Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Owner is not interested             Validate interest before building

  Staff resist a new process          Involve staff in discovery and
                                      pilot

  Backlog data is incomplete          Allow unknown fields and gradual
                                      entry

  Customer continues WhatsApp-only    Keep manual enquiry entry and
                                      WhatsApp shortcuts

  Pickup capacity is inaccurate       Owner-configured capacity and
                                      manual override

  Payment screenshot is misleading    Manual verification

  Scope expands                       Written MVP scope and change
                                      requests

  Developer has limited time          Prioritise critical features and
                                      realistic schedule

  Customer images are exposed         Private storage and access controls

  Hosting costs grow                  Monitor usage and set alerts

  Business rules change               Configuration where practical and
                                      documented decisions
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 18. Commercial and Ownership Assumptions

These are discussion proposals, not agreed terms.

Suggested introductory commercial structure: - Discovery discussion: no
charge. - Limited clickable prototype: no charge. - MVP pilot:
indicative ₹20,000--₹35,000 depending on final scope. - Ongoing
maintenance: indicative ₹3,000--₹5,000 per month. - Hosting, domain,
storage, messaging and gateway fees: separately agreed. - Major features
and integrations: separately estimated.

Suggested milestone payment: - 30% on commencement. - 40% on core
workflow demonstration. - 30% after deployment and handover.

Before production work: - Sign a written scope and services agreement. -
Define source-code and bespoke deliverable ownership. - Define ownership
of domain, cloud, database and business accounts. - Define data access,
retention, backups and deletion. - Define maintenance hours, response
targets and exclusions. - Define change request pricing. - Define
termination and handover. - Check the developer's employment agreement
and outside-work/IP policy before accepting paid work.

The bakery should own its business data and accounts. The developer
should receive only the access needed to perform the agreed services.

------------------------------------------------------------------------

# 19. Discovery Questions for the Bakery Owner

These must be answered before finalising production requirements.

## Business volume

1.  Does 300+ mean enquiries, paid orders, or a combination?
2.  How many new enquiries arrive per day/week?
3.  How many become confirmed orders?
4.  What is the typical lead time between enquiry and pickup?

## Team and roles

5.  Who replies to Instagram and WhatsApp?
6.  Who checks design feasibility?
7.  Who decides pricing?
8.  Who verifies payments?
9.  Who manages production and pickup?

## Cake configuration

10. Which cake sizes are offered?
11. Which flavours are available?
12. Are there design categories or a catalogue?
13. Are there minimum notice periods?
14. Are there restrictions for particular designs or weights?

## Capacity and pickup

15. How many cakes can be prepared daily?
16. Are there different capacities for simple and complex cakes?
17. What pickup slots and hours are available?
18. How are holidays and fully booked dates handled?
19. Are third-party pickup arrangements still supported?

## Payment and cancellation

20. Is 100% advance payment required for every order?
21. What payment methods are accepted?
22. What is the cancellation/refund policy?
23. How are quotation changes handled?

## Technology

24. Does the bakery already use WhatsApp Business?
25. Does it use labels, spreadsheets or any other system?
26. Who owns the domain and social accounts?
27. Who will approve the software and maintain business information?

------------------------------------------------------------------------

# 20. Instructions for Kiro -- How to Build This Project

Kiro should treat this document as the initial source of truth, but must
not invent unresolved business rules.

## Required working approach

1.  Inspect the repository before changing anything.
2.  Identify whether an existing Angular/Spring Boot project exists.
3.  If no project exists, propose and scaffold a clean monorepo or
    clearly separated frontend/backend directories.
4.  Create architecture, requirements and implementation plans before
    coding.
5.  Build a modular monolith.
6.  Implement one end-to-end vertical slice at a time.
7.  Add unit and integration tests with each feature.
8.  Use database migrations.
9.  Use environment variables for configuration and secrets.
10. Never hardcode production credentials, business prices, cake
    flavours or capacity.
11. Use mock/sample data only in development.
12. Keep all unresolved business decisions documented.
13. Do not integrate paid external services without approval.
14. Do not use real customer data until the bakery authorises the pilot.
15. Do not claim a feature is complete unless it builds and its tests
    pass.

## Suggested Kiro project documents

Create and maintain:

``` text
.kiro/
  steering/
    product.md
    tech.md
    structure.md
    business-rules.md
  specs/
    customer-ordering/
      requirements.md
      design.md
      tasks.md
    admin-order-management/
      requirements.md
      design.md
      tasks.md
    quotation-payment/
      requirements.md
      design.md
      tasks.md
    pickup-scheduling/
      requirements.md
      design.md
      tasks.md
    notifications/
      requirements.md
      design.md
      tasks.md

docs/
  PRD.md
  architecture.md
  data-model.md
  api-contract.md
  deployment.md
  operations-runbook.md
  decisions/
    ADR-001-database-choice.md
    ADR-002-modular-monolith.md
    ADR-003-whatsapp-integration.md
```

## Recommended implementation sequence

1.  Repository inspection and architecture proposal.
2.  Product steering and business rules.
3.  Authentication and application foundation.
4.  Customer order submission.
5.  Admin backlog and order dashboard.
6.  Design review and alternatives.
7.  Quotation versioning and customer approval.
8.  Payment recording and verification.
9.  Pickup capacity and scheduling.
10. Production/collection status.
11. Notifications and reports.
12. UAT, security review and deployment.

## Kiro's first task

Before writing application code, produce: - Repository assessment. -
Proposed folder structure. - Architecture diagram. - Database ER
diagram. - User stories and acceptance criteria. - API contract. - List
of unresolved business questions. - A realistic task breakdown.

Present the plan for review before implementing the full application.

------------------------------------------------------------------------

# 21. Open Decisions -- Must Not Be Assumed

The following need owner confirmation:

-   Final bakery name, logo and authorised brand assets.
-   Actual meaning and status of the reported 300+ backlog.
-   Cake sizes and flavours.
-   Number of reference images allowed.
-   Minimum advance notice.
-   Daily production capacity.
-   Pickup hours and slot limits.
-   Whether partial payment is ever permitted.
-   Cancellation and refund policy.
-   Customer quotation approval method.
-   Whether customer accounts are needed (default: no).
-   Whether official WhatsApp API integration is required (default: no).
-   Whether a payment gateway is required (default: no).
-   Whether email is required (default: no).
-   Hosting provider and budget.
-   Data retention period.
-   Staff role permissions.

Use sensible development defaults only where they do not create a
business commitment. Clearly label those defaults and make them
configurable.

------------------------------------------------------------------------

# 22. Definition of Done

The first release is complete when: - The agreed MVP requirements are
implemented. - The application builds successfully. - Automated tests
pass. - Database migrations work from a clean database. - Security and
access checks pass. - Owner and staff complete the agreed UAT. -
Production configuration and backups are documented. - Staff receive
basic training. - The owner accepts the pilot release. - Support
responsibilities and maintenance terms are agreed.

**Final product principle:** Build a reliable, simple operational system
that fits how Aditi's Cakery actually works. Do not over-engineer,
automate decisions that belong to the bakery, or expand scope before the
first workflow is working in real operations.
