gn attribution is retained across the journey.

Funnel reporting provides a reliable representation of the observed journey.

2. Campaign Configuration

The controlled test used the following campaign URL:

https://cardioid-helicon-3c5t.squarespace.com/contact?utm_source=google&utm_medium=cpc&utm_campaign=adecole_lead_measurement&utm_id=AC-LAB2-001&utm_content=contact_page_cta

Campaign parameters

Parameter

Value

utm_source

google

utm_medium

cpc

utm_campaign

adecole_lead_measurement

utm_id

AC-LAB2-001

utm_content

contact_page_cta

GA4 Measurement ID: G-MQVLZ78SRR

3. GA4 Funnel Configuration

A closed Funnel Exploration was configured with three sequential steps.

Step

Funnel stage

Event condition

1

Contact page landing

event_name exactly matches page_view

2

Form interaction

event_name exactly matches form_start

3

Lead conversion

event_name exactly matches generate_lead

The funnel used:

Visualization: Standard funnel

Funnel type: Closed

Breakdown: Session default channel group

Date range: December 19, 2026

Elapsed time: Enabled during the initial investigation

4. GA4 Reporting Results — December 19

The Free form exploration isolated events associated with the campaign-tagged Contact page URL.

Page title: Contact — AdeCole Web Services

Date-hour dimension: 2026121921

Event counts

Event name

Event count

Total users

session_start

1

1

page_view

3

1

form_start

1

1

generate_lead

1

1

scroll

1

1

Total

7

—

All five event types were associated with the same campaign-tagged page location and page title.

The report therefore provides evidence that GA4 processed the landing, form interaction and lead conversion events within the isolated campaign activity.

Campaign attribution

The controlled campaign was subsequently visible in GA4 reporting with:

Session manual campaign ID: AC-LAB2-001

Session manual campaign name: adecole_lead_measurement

Session source: google

Session medium: cpc

Session manual ad content: contact_page_cta

One controlled lead was attributed to this campaign in the updated reporting results.

An earlier lead remained associated with (not set). The two records should not be treated as equally attributable.

5. Funnel Results

The Funnel Exploration showed one active user progressing through all three stages.

Funnel stage

Active users

Completion rate

Contact page landing

1

100%

Form interaction

1

100%

Lead conversion

1

—

The user was classified under Paid Search in the Session default channel group breakdown.

Interpretation: This represents one observed journey. The 100% completion rate is not a reliable estimate of expected campaign conversion performance because the sample size is one user.

6. Elapsed-Time Investigation

The initial Funnel Exploration reported:

Funnel transition

Reported elapsed time

Contact page landing → Form interaction

22m 01s

Form interaction → Lead conversion

1m 43s

The first interval conflicted with the tester's observation that the form was submitted almost immediately after opening the campaign preview.

Investigation findings

The December 19 Free form exploration showed:

One session_start

Three page_view events

One form_start

One generate_lead

One scroll

All five event types appeared in the same date-hour bucket: 2026121921.

The available Date + hour dimension does not provide sufficient precision to establish the exact sequence or elapsed seconds between events.

The discrepancy remained unresolved. The reported 22m 01s should not be described as active browsing time or time spent completing the form.

7. Browser-Level Validation — December 20

A separate controlled test was performed on December 20.

Chrome DevTools Network inspection used the filter:

collect?v=2

Four GA4 collection requests were observed:

Event parameter (en)

Request count

page_view

1

form_start

1

generate_lead

1

scroll

1

Total

4

Request metadata

The three key event requests shared the following values:

Parameter

Value

tid

G-MQVLZ78SRR

cid

1220285437.1797614627

sid

1797757792

_p

1797757811220

The dl parameter contained the complete campaign-tagged Contact URL with all five UTM parameters.

Interpretation

This confirms that the December 20 browser test sent the three key events to the expected GA4 property using the same client ID, session ID and page identifier.

The browser-level test supports collection and session continuity for that test.

It does not establish the cause of the three page_view events in the December 19 GA4 report because the two observations relate to different test dates.

8. Limitations

The December 19 GA4 report recorded three page views for one active user, while the separate December 20 browser capture showed one page-view request.

The available evidence does not establish whether the three December 19 page views resulted from repeated navigation, duplicate collection or another collection/reporting behaviour.

The 22m 01s funnel elapsed-time result conflicts with the tester's observation and remains unexplained.

Date + hour reporting cannot independently establish exact event timestamps.

The funnel sample contains only one user and cannot support a meaningful conversion-rate benchmark.

The Squarespace website remains a private trial environment. The results do not establish production tracking reliability or real advertising campaign performance.

Browser-level validation and GA4 processed reporting are separate forms of evidence and should not be presented as interchangeable.

9. Conclusion

The controlled campaign-to-lead journey was validated at the GA4 reporting level. A separate browser test also confirmed collection of page_view, form_start and generate_lead events with consistent client and session identifiers and retained UTM parameters.

GA4 successfully associated the controlled lead with the adecole_lead_measurement campaign.

Two investigation findings remain open:

The discrepancy between three reported page views and one page-view request in the separate browser capture.

The unexplained 22m 01s elapsed-time result between landing and form interaction.

These findings are retained as limitations rather than attributed to an unverified technical cause.

Final status: Campaign attribution and visitor journey collection validated in controlled testing; elapsed-time and page-view discrepancies unresolved.

Independent portfolio laboratory exercise. Not a client implementation or production advertising campaign.