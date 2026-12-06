End-to-End Lead Measurement Workflow

This document explains how the AdeCole Digital Lead Measurement Lab connects website form submissions, backend processing, database persistence, and Google Analytics 4 conversion measurement.

1. Objective

The objective is to demonstrate a reliable lead measurement workflow in which a successful new lead submission is recorded by the backend and reported to GA4 through Google Tag Manager.

The lab also demonstrates how duplicate submissions are handled without generating an additional lead conversion event.

2. Measurement Architecture

The implementation follows this sequence:

A visitor completes the website lead form.

The frontend sends the submission to the Express API.

The backend validates the request.

PostgreSQL stores the lead or identifies an existing submission.

The frontend evaluates the API response.

A new successful submission emits a lead_form_success data-layer event.

Google Tag Manager listens for the custom event.

The GA4 Event tag sends generate_lead to Google Analytics 4.

3. Frontend-to-Backend Communication

The website sends a JSON request to:

POST /api/leads

The request includes:

submission_id

full_name

email

message

The submission identifier allows the backend to recognise repeated requests representing the same form submission.

4. Database Persistence

PostgreSQL stores lead records in public.leads.

The table includes:

id

submission_id

full_name

email

message

received_at

The submission_id column has a unique constraint.

The backend uses INSERT ... ON CONFLICT DO NOTHING to prevent duplicate records.

5. Duplicate Protection and Conversion Accuracy

The backend returns different responses for new and duplicate submissions.

Scenario

HTTP response

Duplicate

New lead

201

false

Existing submission

200

true

Invalid request

400

Not applicable

Database failure

500

Not applicable

The frontend emits lead_form_success only for a newly accepted submission.

A duplicate response does not generate another conversion event.

This is important because repeated requests should not automatically inflate reported lead conversions.

6. Google Tag Manager Implementation

The GTM configuration uses:

Custom Event trigger: CE - Lead Form Success

Custom event name: lead_form_success

GA4 Event tag: GA4 - Generate Lead

GA4 event name: generate_lead

The event parameters are:

GA4 parameter

GTM variable

form_id

{{DLV - form_id}}

lead_id

{{DLV - lead_id}}

The values are supplied through the data layer.

7. GA4 Validation

The GA4 event was validated using several independent checks:

GTM Preview / Tag Assistant

Confirmed that the custom event was received and the GA4 Event tag fired successfully.

Browser Network inspection

Inspected the GA4 collection request and verified:

Event name: generate_lead

form_id: lead-form

lead_id: a generated UUID

HTTP response: 204

GA4 DebugView

Confirmed that generate_lead appeared in the DebugView event stream.

These checks demonstrate that the event passed through the browser's measurement implementation.

8. End-to-End Duplicate Testing

A concurrency test sent two requests using the same submission identifier.

The observed responses were:

One HTTP 201 response with duplicate: false.

One HTTP 200 response with duplicate: true.

A PostgreSQL query confirmed that only one database record existed for the submission identifier.

A separate browser duplicate test confirmed that the duplicate response did not emit another lead_form_success event.

9. Measurement Considerations

This implementation demonstrates several important measurement principles:

Conversion events should reflect meaningful business outcomes.

Duplicate form requests should not automatically become additional conversions.

Backend persistence and analytics reporting should be validated separately.

Event parameters should provide useful context for analysis.

Browser-based event delivery should be tested rather than assumed.

A GA4 event confirms that the browser sent a measurement request; it does not independently prove that a lead is genuine, qualified, or commercially valuable.

10. Scope and Limitations

This is a locally tested proof of concept, not a production deployment.

The lab does not establish production-grade delivery guarantees, server-side analytics collection, CRM reconciliation, lead qualification, or revenue attribution.

Production implementation would require additional security, privacy, reliability, consent, and operational controls.

11. Project Outcome

The project demonstrates an end-to-end lead measurement workflow connecting:

Website form interactions.

Express API processing.

PostgreSQL data persistence.

Duplicate-submission protection.

Google Tag Manager event handling.

GA4 conversion-event validation.

Project: AdeCole Digital Lead Measurement Lab
Technologies: Node.js, Express, PostgreSQL, JavaScript, GTM, and GA4
Environment: Local proof of concept