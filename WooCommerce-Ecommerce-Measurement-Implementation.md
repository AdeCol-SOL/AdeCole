WooCommerce Ecommerce Measurement Implementation

Project: AdeCole Ecommerce Measurement Lab
Platform: WordPress + WooCommerce
Measurement: Google Tag Manager + Google Analytics 4
Environment: LocalWP (local development)
Status: Workflow testing completed; GTM container unpublished
Project type: Independent portfolio implementation

1. Project purpose

This project implements and tests an ecommerce measurement framework for a WooCommerce store.

The objective is to measure the customer journey from product discovery through cart activity, checkout, wishlist engagement and purchase.

The implementation focuses on:

Ecommerce event collection.

Product-level measurement.

Wishlist engagement.

Purchase and transaction data.

Currency and revenue consistency.

Event deduplication.

Validation of dataLayer events and GA4 receipt.

Documentation of implementation limitations.

This is an independent portfolio experiment, not a client engagement or production deployment.

2. Technical environment

Component

Configuration

WordPress environment

LocalWP

Store

AdeCole Ecommerce Measurement Lab

Ecommerce platform

WooCommerce 11.4.1

Wishlist plugin

TI WooCommerce Wishlist 2.15.1

GTM integration

GTM4WP 2.1.2

Google Tag Manager container

GTM-NN9QNJJM

GA4 property

AdeCole Ecommerce Measurement Lab

GA4 property ID

571538401

GA4 Measurement ID

G-FHFD8MYCEB

Reporting currency

NGN

Reporting time zone

Nigeria

Store currency

Nigerian Naira (NGN)

The local development website uses the .local domain and is not publicly accessible over the internet.

3. Test product

Attribute

Value

Product name

AdeCole Test Moisturizer

WooCommerce product ID

13

SKU

AC-SKIN-001

Product type

Simple product

Category

Skincare

Price

₦10,000

Currency

NGN

Stock status

In stock

The SKU is used as the ecommerce item identifier in the GTM4WP product data configuration.

4. Measurement architecture

The implementation follows this collection path:

A visitor interacts with the WooCommerce storefront.

WooCommerce and GTM4WP generate ecommerce dataLayer events.

Custom GTM listeners detect successful wishlist operations.

GTM triggers the corresponding GA4 event tags.

GA4 receives event-level and item-level parameters.

GTM Preview, Tag Assistant and GA4 DebugView are used for validation.

Main customer journey

view_item_list → select_item → view_item → add_to_cart → begin_checkout → purchase

Wishlist journey

view_item → add_to_wishlist → remove_from_wishlist

The wishlist journey can also connect to cart activity through the wishlist page's Add to Cart action.

5. GTM4WP configuration

The GTM4WP plugin connects the WordPress storefront to GTM and provides WooCommerce ecommerce data.

General

Ecommerce tracking enabled.

GTM container ID: GTM-NN9QNJJM.

Product data

Use product SKU instead of product ID enabled.

Data layer content

Cart content enabled.

Customer data disabled.

Order data disabled.

Purchase tracking

Exclude tax from revenue enabled.

Exclude shipping from revenue enabled.

Eligible order statuses: Processing and Completed.

Do not flag orders as being tracked: disabled.

Reliable purchase tracking: disabled.

Transaction ID prefix: blank.

Advanced

Clear ecommerce object before a new event enabled.

select_item timeout: 2000 milliseconds.

CheckoutWC compatibility disabled.

Additional dataLayer configuration

Currency: NGN.

Product impressions per list: 10.

Ecommerce clearing enabled.

Console logging enabled.

6. GTM configuration

Base Google tag

Setting

Value

Tag name

Google Analytics G-FHFD8MYCEB

Tag type

Google tag

Measurement ID

G-FHFD8MYCEB

Trigger

Initialization - All Pages

Firing frequency

Once per event

GA4 event tags

Tag

Event name

Trigger

GA4 - view_item_list

view_item_list

CE - view_item_list

GA4 - select_item

select_item

CE - select_item

GA4 - view_item

view_item

CE - view_item

GA4 - add_to_cart

add_to_cart

CE - add_to_cart

GA4 - begin_checkout

begin_checkout

CE - begin_checkout

GA4 - add_to_wishlist

add_to_wishlist

CE - wishlist_add_success

GA4 - remove_from_wishlist

remove_from_wishlist

CE - wishlist_remove_success

GA4 - purchase

purchase

CE - purchase

The standard ecommerce event tags use the dataLayer as their ecommerce data source.

Custom HTML listeners

Two Custom HTML tags support wishlist measurement:

HTML - Wishlist Success Listener

HTML - Wishlist Removal Listener

Both run on the DOM Ready wishlist listener trigger.

7. Wishlist event implementation

TI WooCommerce Wishlist did not provide a verified native GA4 integration for this implementation. Custom listeners were therefore developed around its AJAX response event.

Successful addition

The listener captures:

tinvwl_wishlist_ajax_response

A successful response is identified by:

response.status === true

A populated response.announce

The listener identifies the associated WooCommerce product and pushes a custom dataLayer event:

wishlist_add_success

The resulting GA4 event is:

add_to_wishlist

The event carries:

Currency.

Value.

Ecommerce item array.

Product ID.

Product type.

The ecommerce item includes:

item_id

item_name

item_category

price

quantity

Successful removal

The removal listener detects a successful wishlist removal and pushes:

wishlist_remove_success

The resulting GA4 event is:

remove_from_wishlist

This is a custom event name rather than a standard recommended GA4 ecommerce event.

The GA4 tag sends individual event-level parameters:

Parameter

Source

product_id

DLV - wishlist_product_id

product_type

DLV - wishlist_product_type

currency

DLV - ecommerce.currency

value

DLV - ecommerce.value

item_id

DLV - wishlist_removed_item_id

item_name

DLV - wishlist_removed_item_name

item_category

DLV - wishlist_removed_item_category

item_quantity

DLV - wishlist_removed_item_quantity

Reporting limitation: The removal event was validated with scalar event-level product metadata. A standard ecommerce items array was not successfully transmitted for this custom event. It should not be represented as equivalent to standard item-level ecommerce reporting.

Wishlist identity considerations

Three identifiers have different purposes:

WooCommerce product ID: 13

Product SKU / GA4 item_id: AC-SKIN-001

TI Wishlist internal entry ID: an internal wishlist row identifier, such as 31

These identifiers must not be treated as interchangeable.

Wishlist share keys and private wishlist URLs are not sent as GA4 event parameters.

8. Purchase tracking

GTM4WP generates the native WooCommerce purchase dataLayer event on an eligible order-received page.

The validated purchase payload included:

Parameter

Validated value

Event

purchase

Transaction ID

18

Currency

NGN

Value

10000

Tax

0

Shipping

0

Item ID

AC-SKIN-001

Item name

AdeCole Test Moisturizer

Item category

Skincare

Quantity

1

Item price

10000

The GTM purchase tag forwards ecommerce data from the dataLayer.

Duplicate protection

Source-code inspection of GTM4WP confirmed that the plugin checks purchase eligibility, queues the purchase event and then flags an order as tracked.

The tracked flag and browser-side duplicate guard help prevent repeated purchase events for the same order.

This protection also creates an important testing consideration: observing the native purchase dataLayer before a GA4 event tag is configured can consume the order's tracking opportunity.

GTM4WP can mark an eligible order as tracked after generating and pushing its purchase dataLayer event. Consequently, loading an order-received page for an order before the GA4 purchase tag is configured may consume that order's tracking opportunity. The plugin's tracked-order metadata and browser-side cookie guard can then suppress subsequent purchase-event generation. This is plugin-level duplicate suppression, not a guarantee that GA4 successfully received the original event.

Test-order discrepancy

Two controlled COD test orders were created:

Order #17: used for initial native purchase dataLayer inspection before the GA4 purchase tag was configured.

Order #18: used after the GA4 purchase tag was created and validated.

Order #18 fired GA4 - purchase successfully in GTM Preview. GA4 DebugView received the purchase parameters, and a GA4 exploration showed transaction ID 18 with one purchase event.

Order #17 did not appear in the GA4 purchase exploration.

Likely explanation: GTM4WP may have marked Order #17 as tracked during the earlier dataLayer test, preventing a later purchase event from being emitted.

This explanation is supported by the plugin's source-code behaviour but remains unconfirmed because Order #17's _ga_tracked metadata was not verified.

The two orders were test transactions, not actual customer purchases or collected revenue.

9. Validation results

The following workflow tests were completed:

Workflow

Result

Product list impression

Validated

Product selection

Validated

Product detail view

Validated

Add to cart

Validated

Begin checkout

Validated

Add to wishlist

Validated

Remove from wishlist

Validated

Wishlist-to-cart

Validated

Purchase event

Validated using Order #18 

Purchase event — Validated using Order #18 in GTM Preview and GA4 DebugView; transaction ID 18 appeared once in the GA4 purchase exploration.

Validation tools included:

GTM Preview / Tag Assistant.

Browser dataLayer inspection.

GA4 DebugView.

Browser developer tools.

GA4 ecommerce and exploration reports.

An additional event-by-event evidence review is deferred for a later QA session.

10. Known limitations and observations

Local-only environment

The store is hosted locally and is not a public production ecommerce website.

Wishlist removal reporting

The custom remove_from_wishlist event uses event-level product metadata rather than a successfully transmitted standard ecommerce items array.

Purchase test sequencing

GTM4WP purchase deduplication can suppress a subsequent event after an earlier dataLayer test. Future purchase tests should have the GA4 purchase tag configured before the order is used for validation.

Item-price display discrepancy

The GA4 DebugView item details previously displayed an anomalous item-price value, although the dataLayer and outgoing request showed price=10000.

The discrepancy remains unresolved. No price transformation was introduced to compensate for it. Further validation in GA4 item-level reporting is required.

GA4 DebugView previously displayed an item-level price of 10000000000, while the WooCommerce dataLayer and outgoing GA4 request showed 10000. The discrepancy remains unresolved. No price transformation was introduced to compensate for it. Further validation in GA4 item-level reporting is required.

Test revenue

The reported ₦10,000 purchase value comes from a controlled test transaction. It must not be presented as genuine business revenue.

Production readiness

The current implementation has been tested in a local development environment. It has not been validated under real customer traffic, real payment processing or a production hosting configuration.

11. Publication and change control

The GTM container remains unpublished.

No production deployment or live customer measurement is claimed.

Publication should occur only after a separate review of:

Event-by-event QA evidence.

Consent and privacy requirements.

Purchase deduplication.

Ecommerce reporting consistency.

Removal of temporary test payment and shipping configurations.

Final approval of the container changes.

12. Project outcome

The implementation demonstrates an end-to-end WooCommerce measurement workflow using GTM4WP, Google Tag Manager and GA4.

It covers standard ecommerce events, custom wishlist instrumentation, purchase tracking, event validation, source-code investigation and documentation of measurement limitations.

The central implementation principle is:

Measurement integrity before performance reporting.

Document status: Technical implementation record. Update this document when configuration changes, additional QA evidence or reporting findings are verified.