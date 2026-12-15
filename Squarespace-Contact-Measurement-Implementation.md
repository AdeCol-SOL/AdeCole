Squarespace Contact Form Measurement Lab

1. Project Overview

Project: AdeCole Web Services – Squarespace Contact Form Measurement
Project Type: Independent technical proof-of-concept
Platform: Squarespace
Tag Management: Google Tag Manager (GTM)
Analytics: Google Analytics 4 (GA4)
Primary Conversion Event: generate_lead

Objective

Implement and validate reliable lead-form conversion tracking on a Squarespace website using Google Tag Manager and Google Analytics 4.

The objective was to detect a genuinely successful contact-form submission, rather than treating a button click or an attempted form submission as a completed lead.

The implementation demonstrates how custom JavaScript, a MutationObserver, GTM Custom Event triggers, and GA4 event tags can work together to measure successful form submissions.

2. Technical Environment

Component

Configuration

Website

AdeCole Web Services

Website platform

Squarespace

Website page

/contact

GTM container

GTM-M3ST5TBX

GA4 Measurement ID

G-MQVLZ78SRR

GA4 event

generate_lead

GA4 event classification

Key event

Success confirmation

Thank you!

Measurement Scope

This lab focused on the Contact page and its successful form-submission confirmation.

The implementation was tested on a Squarespace trial website. It is an independent portfolio exercise, not a paid client engagement or production deployment.

Measurement Principle

A successful lead conversion should only be recorded after the website displays its successful-submission confirmation.

A form interaction, button click, or cancelled browser form-submit event is not sufficient evidence of a completed lead.
3. Tracking Problem and Investigation

Initial Tracking Problem

The Squarespace Contact form displayed a successful submission confirmation, but standard automatic form tracking did not reliably record a completed lead in GA4.

Initial testing showed:

GA4 recorded page_view.

GA4 recorded form_start.

GA4 did not automatically record a corresponding form_submit event after successful submission.

GTM detected a browser form-submit event, but its gtm.formSubmit data-layer entry contained gtm.formCanceled: true.

This demonstrated that detecting a browser form-submit attempt was not sufficient to establish that Squarespace had successfully processed the submission.

Investigation of the Success State

The successful Squarespace form displayed the confirmation text:

Thank you!

Browser inspection identified the following elements:

Element

CSS selector

Success message

.form-submission-text

Post-submission container

.react-form-post-submit

Form container

.react-form-contents

The success message appeared dynamically after Squarespace processed the submission.

Before submission, the success-message element was absent. After successful submission, the post-submission container and confirmation message appeared in the page DOM.

Initial Element Visibility Approach

A GTM Element Visibility trigger was configured to monitor:

.form-submission-text

The trigger used DOM-change observation and a minimum visible percentage of 1%.

However, live testing did not produce the expected gtm.elementVisibility data-layer event.

The investigation therefore moved away from relying on the Element Visibility trigger.

Technical Decision

A custom JavaScript MutationObserver was selected to monitor changes to the page DOM and detect the successful form confirmation.

This approach allowed the implementation to respond to Squarespace's dynamically rendered success message rather than relying on the browser's native form-submit event.
decoleContactSuccessListener) return;
  window.__adecoleContactSuccessListener = true;

  var eventSent = false;

  function checkForSuccess() {
    if (eventSent || window.location.pathname !== '/contact') return;

    var message = document.querySelector(
      '.react-form-post-submit .form-submission-text'
    );

    if (
      message &&
      message.textContent.trim() === 'Thank you!' &&
      message.getClientRects().length > 0
    ) {
      eventSent = true;

      window.dataLayer.push({
        event: 'squarespace_contact_form_success'
      });
    }
  }

  var observer = new MutationObserver(checkForSuccess);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });

  checkForSuccess();
})();
</script>

How the Code Works

Code component

Function

window.dataLayer

Ensures the GTM data layer is available.

Listener guard

Prevents the listener from being initialized more than once in the same page context.

eventSent

Prevents repeated event pushes during the same page load.

URL path check

Restricts tracking to /contact.

CSS selector

Locates the Squarespace form success message.

Confirmation-text check

Requires the exact text Thank you!.

Visibility check

Uses getClientRects() to verify that the message has a rendered layout.

MutationObserver

Monitors DOM changes for the success message.

dataLayer.push()

Sends the custom event to GTM.

Important Implementation Detail

The listener does not treat a form click or attempted submission as a conversion.

It waits for the expected confirmation message to appear before pushing:

squarespace_contact_form_success

The eventSent flag prevents multiple event pushes from repeated DOM mutations during one page load.

This is a practical implementation for the tested form, but it is not a universal Squarespace tracking solution. Changes to the page path, confirmation text, or form markup may require adjustments.
5. Google Tag Manager Configuration

5.1 Custom Event Trigger

A GTM Custom Event trigger was created to listen for the event pushed by the MutationObserver.

Setting

Configuration

Trigger name

CE - Squarespace Contact Form Success

Trigger type

Custom Event

Event name

squarespace_contact_form_success

Use regex matching

No

Firing condition

All Custom Events

The trigger activates when the custom event is pushed into the GTM data layer.

5.2 GA4 Event Tag

A GA4 Event tag was configured to send the successful form submission to Google Analytics 4.

Setting

Configuration

Tag name

GA4 - Generate Lead - Contact Form Success

Tag type

Google Analytics: GA4 Event

Measurement ID

G-MQVLZ78SRR

Event name

generate_lead

Firing trigger

CE - Squarespace Contact Form Success

No additional event parameters were configured in this implementation.

5.3 Event Flow

The complete measurement sequence is:

A visitor opens the Squarespace Contact page.

The MutationObserver monitors the page DOM.

The visitor submits the contact form.

Squarespace processes the submission and displays Thank you!.

The MutationObserver detects the confirmation.

GTM receives squarespace_contact_form_success.

The Custom Event trigger activates.

The GA4 Event tag sends generate_lead to GA4.

GA4 records the event as a key event.

5.4 Existing Google Analytics Tag

The existing Google Analytics tag remained configured:

Setting

Configuration

Tag name

Google Analytics G-MQVLZ78SRR

Tag type

Google Analytics

Measurement ID

G-MQVLZ78SRR

Firing trigger

Initialization – All Pages

The existing tag was retained while the custom lead-event implementation was added.
6. Testing and Validation

The implementation was tested on the live Squarespace trial website using a dummy form submission.

Validation covered three stages: DOM detection, GTM data-layer event generation, and GA4 event transmission.

6.1 Squarespace Confirmation

After submitting the Contact form, Squarespace displayed:

Thank you!

This confirmed that the form reached its success state.

6.2 GTM Data Layer Validation

The browser console was used to inspect the GTM data layer.

Test command:

window.dataLayer.map(x => x.event)
  .filter(x => x === 'squarespace_contact_form_success')

Observed result:

['squarespace_contact_form_success']

Result: One custom success event was detected.

6.3 GA4 Collection Request Validation

Browser performance resource entries were inspected to verify the GA4 collection request.

Test command:

performance.getEntriesByType('resource')
  .filter(r => r.name.includes('google-analytics.com/g/collect'))
  .map(r => {
    const p = new URL(r.name).searchParams;
    return {
      measurementId: p.get('tid'),
      eventName: p.get('en')
    };
  });

Observed result:

Measurement ID

Event name

G-MQVLZ78SRR

page_view

G-MQVLZ78SRR

form_start

G-MQVLZ78SRR

generate_lead

Result: The browser generated a GA4 collection request for generate_lead using the intended Measurement ID.

6.4 GA4 Realtime Validation

The GA4 Realtime report subsequently displayed:

Event name

Event count

page_view

2

form_start

1

generate_lead

1

session_start

1

user_engagement

1

The Contact page report also showed:

Page path

Active users

Views

/contact

1

2

Result: GA4 Realtime confirmed that the generate_lead event was recorded.

6.5 Key Event Configuration

After the event became available in GA4 administration, generate_lead was enabled as a key event.

Final result: The Contact form lead event was successfully transmitted, observed in GA4 Realtime, and configured as a key event.
7. Technical Challenges and Lessons Learned

Challenges Encountered

1. Automatic form tracking did not capture the successful submission

GA4 recorded form_start, but did not automatically record the successful form submission as form_submit.

Lesson: Automatic event detection should be validated against the website's actual behaviour before being treated as reliable conversion measurement.

2. GTM detected a cancelled form-submit event

The GTM data layer contained a gtm.formSubmit event with gtm.formCanceled: true.

Lesson: A browser form-submit event does not necessarily represent a successfully processed lead.

3. Element Visibility trigger did not fire

The GTM Element Visibility trigger was configured to observe the dynamically rendered success message, but testing did not produce the expected visibility event.

Lesson: Dynamic website behaviour can require a different event-detection strategy.

4. Tag Assistant Preview did not connect reliably

Tag Assistant repeatedly failed to establish a preview connection, even though independent browser inspection confirmed that the GTM container was loaded and functioning.

Lesson: Debugging should use multiple sources of evidence rather than relying exclusively on one debugging interface.

8. Limitations and Considerations

The implementation was tested on one Squarespace Contact form.

The listener depends on the /contact page path and the exact Thank you! confirmation text.

Changes to Squarespace page markup or confirmation behaviour may require code updates.

The eventSent flag prevents repeated event pushes within one page load, but does not provide persistent or backend-level duplicate-submission protection.

The implementation does not attach a unique lead ID to the GA4 event.

No CRM integration or downstream lead-quality validation was implemented.

The test environment does not establish production reliability or performance under real visitor traffic.

The existing Squarespace native GA4 integration and GTM Google tag were retained; duplicate page-view behaviour should be assessed separately before any production deployment.

9. Key Professional Takeaways

This project strengthened practical understanding of:

Google Tag Manager Custom HTML tags.

JavaScript MutationObserver implementation.

DOM inspection and dynamic content detection.

GTM Custom Event triggers.

GA4 event configuration and key-event reporting.

Browser developer tools and data-layer debugging.

Validation of analytics requests and GA4 Realtime reports.

Troubleshooting when automatic tracking and standard debugging tools are insufficient.

The main lesson is that conversion measurement should reflect a verified business outcome rather than an interaction that merely suggests an outcome may have occurred.

10. Project Status

Implementation status: Completed and live-tested.

GA4 event: generate_lead

GA4 key-event status: Enabled.

Project classification: Independent technical proof-of-concept.

Deployment classification: Squarespace trial website; not a paid client implementation or production deployment.