WooCommerce Ecommerce Measurement — Findings and QA Register

Project: AdeCole Ecommerce Measurement Lab
Platform: WordPress + WooCommerce
Measurement: Google Tag Manager + Google Analytics 4
Environment: LocalWP
GTM Container: GTM-NN9QNJJM
GA4 Measurement ID: G-FHFD8MYCEB
Status: Workflow testing completed; event-by-event evidence review deferred
Project type: Independent portfolio implementation

1. Purpose of this register

This document preserves the technical findings, validation outcomes, implementation observations, unresolved discrepancies and future QA requirements from the WooCommerce ecommerce measurement project.

It complements:

WooCommerce-Ecommerce-Measurement-Implementation.md

The implementation document explains what was configured. This register records what was observed, what was validated, what the evidence supports and what still requires investigation.

Important: Deferred QA does not invalidate the findings already established. It means that additional evidence review remains outstanding.

2. Environment and test data

Component

Value

WooCommerce

11.4.1

GTM4WP

2.1.2

TI WooCommerce Wishlist

2.15.1

GTM container

GTM-NN9QNJJM

GA4 property ID

571538401

GA4 Measurement ID

G-FHFD8MYCEB

Store currency

NGN

Test product

AdeCole Test Moisturizer

WooCommerce product ID

13

Product SKU / GA4 item_id

AC-SKIN-001

Product category

Skincare

Product price

₦10,000

The store is hosted locally. No production customer traffic or genuine commercial transactions are represented by this test environment.

3. Findings and validation register

3.1 Standard ecommerce events

Event

Finding

Validation status

view_item_list

GTM4WP generates product-list ecommerce data

Workflow and GA4 validation completed

select_item

Product selection event includes product identity

Workflow and GA4 validation completed

view_item

Product detail event includes SKU, name, category and price

Workflow and GA4 validation completed

add_to_cart

Cart addition sends ecommerce item data, currency and value

Workflow and GA4 validation completed

begin_checkout

Checkout event includes currency, value and item details

GTM Preview and GA4 DebugView validation completed

purchase

Native WooCommerce purchase dataLayer event is forwarded to GA4

Validated using Order #18

The standard journey implemented was:

view_item_list → select_item → view_item → add_to_cart → begin_checkout → purchase

Finding: GTM4WP provided the standard WooCommerce ecommerce dataLayer foundation. GTM event tags forwarded the corresponding ecommerce events to GA4.

3.2 Wishlist addition

Finding: TI WooCommerce Wishlist exposed a usable AJAX response event:

tinvwl_wishlist_ajax_response

The event was investigated in the plugin's JavaScript implementation and tested in the browser.

A successful addition was identified through:

response.status === true

A populated response.announce

The listener also identified the associated WooCommerce product.

A custom dataLayer event was implemented:

wishlist_add_success

This triggered the GA4 event:

add_to_wishlist

The outgoing GA4 request was inspected. Its ecommerce item payload contained:

item_id: AC-SKIN-001

item_name: AdeCole Test Moisturizer

item_category: Skincare

price: 10000

quantity: 1

Currency and event value were also included.

Outcome: Successful wishlist addition was validated through the custom listener, GTM and GA4.

3.3 Wishlist removal

Finding: Successful wishlist removal required a separate custom listener.

The listener generated:

wishlist_remove_success

The corresponding GA4 event was:

remove_from_wishlist

The event was validated with the following parameters:

Parameter

Validated value

product_id

13

product_type

simple

currency

NGN

value

10000

item_id

AC-SKIN-001

item_name

AdeCole Test Moisturizer

item_category

Skincare

item_quantity

1

Important limitation: The removal event was successfully transmitted with scalar event-level product metadata. A standard ecommerce items array was not successfully transmitted for this custom event.

The implementation must not be described as providing equivalent item-level ecommerce reporting for wishlist removal.

The plugin's internal wishlist entry identifier was also distinguished from the WooCommerce product ID and product SKU.

3.4 Wishlist-to-cart workflow

The wishlist's Add to Cart action was tested.

Observed outcome:

The product was added to the WooCommerce cart.

Cart quantity was one.

Product price and line total were ₦10,000.

The wishlist retained the product after the cart addition.

Finding: Wishlist-to-cart functionality worked with the selected manual wishlist processing configuration.

This validates the user workflow, not a complete wishlist-to-purchase attribution analysis.

4. Purchase tracking investigation

4.1 Native purchase dataLayer

GTM4WP generated the native purchase event on the WooCommerce order-received page.

The inspected payload for Order #17 included:

Transaction ID: 17

Currency: NGN

Value: 10000

Tax: 0

Shipping: 0

Item ID: AC-SKIN-001

Item name: AdeCole Test Moisturizer

Item category: Skincare

Quantity: 1

Item price: 10000

This initial inspection occurred before the GA4 purchase event tag was configured.

4.2 Order #18 validation

Order #18 was created after the GA4 purchase tag was configured.

GTM Preview confirmed:

CE - purchase triggered.

GA4 - purchase fired successfully.

Tag Assistant reported a successful GA4 event tag execution.

GA4 DebugView received the purchase event parameters.

A GA4 exploration subsequently showed:

Dimension

Result

Transaction ID

18

Event name

purchase

Event count

1

Active users

1

Finding: Order #18 provides the validated purchase example for this implementation.

4.3 Order #17 discrepancy

Order #17 was absent from the GA4 purchase exploration, despite its purchase dataLayer payload having been observed.

Source-code investigation of GTM4WP's PurchaseTracking.php and ProductData.php revealed that:

The plugin checks whether an order is eligible for tracking.

It checks whether the order has already been marked as tracked.

It generates and pushes the purchase dataLayer event.

It subsequently marks the order as tracked, subject to its configuration.

The plugin also uses browser-side cookie protection against repeated tracking.

Likely explanation: Order #17 may have been marked as tracked during the initial dataLayer inspection, before the GA4 purchase tag existed. That could explain why it was not subsequently emitted for GA4.

Evidence limitation: Order #17's _ga_tracked metadata was not verified. Therefore, this explanation remains plausible but unconfirmed.

No order metadata or plugin settings were changed to force another test.

Future QA requirement: Preserve this finding and investigate the order metadata only if a later controlled review makes it necessary. Do not create additional test orders merely to reproduce this discrepancy.

4.4 Test transaction classification

Orders #17 and #18 were controlled Cash on Delivery test orders.

They do not represent:

Actual customer purchases.

Collected payments.

Fulfilled orders.

Genuine business revenue.

The ₦10,000 purchase value must be identified as test data in portfolio reporting.

5. Item-price discrepancy

During GA4 DebugView inspection, an anomalous item-level price was displayed.

Evidence location

Observed item price

WooCommerce dataLayer

10000

Outgoing GA4 request

10000

GA4 DebugView item details

10000000000

The event-level value was also confirmed as 10000.

Finding: The discrepancy exists between the inspected outgoing data and the item-price value displayed in DebugView.

Status: Unresolved.

No GTM price transformation, multiplication or division was introduced to compensate for the discrepancy.

Future QA requirement: Review GA4 item-level reporting and, if necessary, inspect additional event payloads before determining whether the issue is related to data transmission, processing or presentation.

6. GA4 ecommerce reporting observation

The GA4 Ecommerce purchases report displayed:

Metric

Observed result

Total purchased items

1

Item revenue

₦10,000

Product

AdeCole Test Moisturizer

Items added to cart

1

Items purchased

1

These figures reflect the available controlled test data.

They must not be interpreted as evidence of commercial performance or genuine store revenue.

The discrepancy between the two WooCommerce test orders and the single transaction appearing in the GA4 purchase exploration remains documented above.

7. Measurement and implementation decisions

The following decisions were made during implementation:

Decision

Reason

Use SKU instead of WooCommerce product ID as item identifier

Consistent ecommerce item identity

Keep GTM4WP customer and order dataLayer content disabled

Data minimization and current measurement scope

Use custom wishlist listeners

No verified native GA4 wishlist integration was established

Preserve wishlist items after adding to cart

Independent wishlist and cart measurement

Use scalar parameters for wishlist removal

Standard ecommerce item array transmission was unsuccessful

Retain GTM4WP purchase deduplication

Avoid repeated purchase-event generation

Keep GTM unpublished

Separate publication approval and QA required

8. Known limitations

The website is local-only and has not been validated under production hosting.

Wishlist removal does not currently transmit a standard ecommerce items array.

Order #17's missing GA4 purchase record has a likely but unconfirmed explanation.

The GA4 DebugView item-price discrepancy remains unresolved.

Purchase testing used synthetic COD transactions.

Real payment processing and production transaction reconciliation have not been tested.

Consent and privacy behaviour still requires a separate production-oriented review.

The current event-by-event evidence review has not been completed.

9. Deferred QA register

The following work is intentionally deferred. These items are not claims that the implementation failed; they are areas requiring further review.

QA area

Required future review

Status

Event payloads

Review each event's parameters and item data against saved evidence

Deferred

GA4 receipt

Review event-level receipt and reporting consistency

Deferred

Wishlist addition

Revisit item-level reporting evidence

Deferred

Wishlist removal

Reassess whether standard item-array transmission is achievable

Deferred

Purchase deduplication

Further investigate Order #17 only if justified

Deferred

Item price

Investigate the DebugView discrepancy

Deferred

Consent

Review consent behaviour and tag firing under different consent states

Deferred

Reporting

Reconcile ecommerce reporting with controlled test transactions

Deferred

Publication

Review all changes and obtain explicit approval

Pending

QA completion criteria

The later review should distinguish:

DataLayer event generation.

GTM trigger activation.

GTM tag execution.

Outgoing network request.

GA4 DebugView receipt.

GA4 reporting availability and interpretation.

Evidence at one stage must not automatically be treated as proof of every subsequent stage.

10. Publication and cleanup

The GTM container remains unpublished.

Before any future production-oriented deployment, review:

Event-by-event QA evidence.

Consent and privacy configuration.

Purchase deduplication.

Ecommerce item and revenue consistency.

Temporary COD test payment configuration.

Temporary test shipping configuration.

Production hosting and payment integration.

Final GTM publication approval.

No production deployment is claimed.

11. Portfolio communication guidance

The project can demonstrate practical capability in:

WooCommerce ecommerce measurement.

Google Tag Manager implementation.

GA4 ecommerce event configuration.

DataLayer inspection and debugging.

Custom JavaScript event listeners.

Third-party plugin event investigation.

Purchase tracking and deduplication analysis.

Ecommerce data quality assessment.

Technical documentation and measurement QA.

The public-facing case study should communicate the successful implementation and meaningful technical discoveries while clearly identifying unresolved issues.

It should not claim paid client experience, production deployment, genuine commercial revenue or fully completed event-by-event QA.

12. Change history

Stage

Record

Workflow implementation

Completed

Standard ecommerce workflow testing

Completed

Wishlist workflow testing

Completed

Purchase event validation

Completed using Order #18

GTM4WP source-code investigation

Completed for purchase tracking behaviour

Implementation documentation

Created

Findings and QA register

Created

Event-by-event evidence review

Deferred

Production publication

Not approved

Document status: Findings and QA register.

Maintenance rule: Update this register only when a new finding, evidence item, verified correction or QA conclusion becomes available. Preserve unresolved findings until they are actually resolved.