Database Schema
![Database schema](./01-database-schema.png)
This document accompanies 01-database-schema.png and explains the PostgreSQL database structure used in the AdeCole Digital Lead Measurement Lab.

1. Overview

The lab uses a PostgreSQL table named public.leads to persist lead form submissions.

The schema supports:

Persistent storage of submitted lead records.

Unique identification of each submission.

Duplicate-submission protection through a database constraint.

Reliable handling of repeated or concurrent API requests.

2. Table structure

Column

Data type

Purpose

id

UUID

Primary key identifying each stored lead

submission_id

UUID

Unique identifier for each form submission

full_name

TEXT

Submitted name

email

TEXT

Submitted email address

message

TEXT

Submitted message

received_at

TIMESTAMPTZ

Record creation timestamp; defaults to the database's current time

3. Data integrity

Two constraints are particularly important:

Primary key: id uniquely identifies each database record.

Unique constraint: submission_id prevents the same form submission from being inserted more than once.

The backend uses PostgreSQL's ON CONFLICT handling to recognise duplicate submissions.

In the concurrency test, two simultaneous requests using the same submission ID produced:

HTTP 201 — new record created.

HTTP 200 — existing record recognised as a duplicate.

A database query confirmed that only one record was stored.

4. Role in the measurement architecture

The database is one component of the lead measurement workflow:

Visitor submits the form.

Node.js/Express API receives the submission.

PostgreSQL stores the lead record.

The frontend emits lead_form_success for a newly accepted submission.

Google Tag Manager listens for the event.

GA4 receives the generate_lead event.

Duplicate submissions do not generate another lead_form_success event in this lab.

5. Validation evidence

The implementation was tested locally using:

PostgreSQL queries to inspect stored records.

Concurrent API requests to test duplicate handling.

GTM Preview to verify the data-layer event.

Browser Network inspection to verify the GA4 event parameters.

GA4 DebugView to confirm event receipt.

6. Scope and limitations

This is a locally tested proof of concept, not a production deployment.

Production use would require additional work covering authentication, input validation, rate limiting, privacy and data-retention controls, secure hosting, backups, monitoring, and operational resilience.

Project: AdeCole Digital Lead Measurement Lab
Database: PostgreSQL
Documentation image: 01-database-schema.png 