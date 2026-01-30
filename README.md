# AI Call Agent – Error Recovery & Resilience System

**Author:** Samir Jamil Shaikh  
**Project Type:** Backend Systems / Distributed Systems (Node.js)
**Core Concepts:** Retry Logic, Circuit Breaker, Observability, Graceful Degradation
**Integrations:** Google Sheets API, Mocked External Services (ElevenLabs)


---

##  Project Overview

This project implements a robust error recovery and resilience system for an **AI Call Agent** that depends on multiple external services (e.g., text-to-speech, LLMs, third-party APIs).

The system is designed to **detect failures**, recover intelligently, prevent cascading outages, and continue operating gracefully even when critical dependencies are unavailable.

In addition to structured local logging, the system logs critical failures and circuit breaker events to **Google Sheets**, providing non-technical, real-time observability for system health.

---

##  Objective

The primary objective of this project is to simulate and implement production-grade reliability patterns commonly used in distributed backend systems, including:

- Differentiating transient vs permanent failures

- Retrying transient failures with exponential backoff

- Preventing overload using the Circuit Breaker pattern

- Providing graceful degradation instead of system crashes

- Alerting humans when intervention is required

- Maintaining operability during partial outages

---

## Core Features
### Error Categorization

- Custom exception hierarchy

- Clear separation between:

   - Transient errors (e.g., 503, timeouts)

   - Permanent errors (e.g., auth failure, invalid payload)

Retry System (Exponential Backoff)

- Configurable retry attempts

- Backoff delay increases exponentially

- Retries apply only to transient errors

Circuit Breaker (Per Service)

- States:

  - CLOSED

  - OPEN

  - HALF_OPEN

- Fail-fast behavior when a service is unhealthy

- Automatic recovery when service health is restored

Graceful Degradation

- Failed calls are skipped

- Queue continues processing next contacts

- No blocking or system crash

Observability & Logging

- Structured local logs

- Google Sheets logging for:

  - Failed calls

  - Circuit breaker state changes

- Designed for non-technical visibility

Alerts

- Telegram alerts for:

   - Call failures

   - Circuit breaker opening

- Alerting is isolated and never blocks the system

---

## Required Failure Scenario (Handled)
**Scenario**: ElevenLabs returns 503 Service Unavailable

**Observed behavior:**
1. Failure detected as transient

2. Retries attempted with exponential backoff

3. After retry exhaustion:

   - Call marked as failed

   - Alert triggered

   - Circuit breaker opens

4. Subsequent calls fail fast

5. Health checks continue

6. Circuit enters HALF_OPEN

7. Successful probe closes circuit

8. Call processing resumes normally

---

##  High-Level Architecture

<p align="center">
  <img src="proof/high-level architecture diagram.png" alt="High-Level Architecture Diagram" width="750"/>
</p>

The diagram highlights the retry layer and circuit breaker as protective boundaries between the call processor and external services, ensuring failures never cascade.

---

##  Project Structure

```
ai-call-agent/
├─ src/
│  ├─ index.js                # Entry point
│  ├─ callProcessor.js        # Core call handling logic
│  ├─ retry.js                # Exponential backoff retry logic
│  ├─ circuitBreaker.js       # Circuit breaker implementation
│  ├─ services.js             # Simulated external services
│  ├─ errors.js               # Custom error hierarchy
│  ├─ logger.js               # Local structured logging
│  ├─ googleSheetLogger.js    # Google Sheets observability
│  ├─ alerts.js               # Alerting system
│  └─ config.js               # Configurable thresholds
│
├─ logs/                      # Runtime logs (gitignored)
├─ .env                       # Environment variables (gitignored)
├─ .gitignore
├─ package.json
├─ package-lock.json
└─ README.md
```
---

## Google Sheets Observability
The system logs **critical failures and circuit breaker events** to Google Sheets to provide **real-time, non-technical visibility** into system health.

| Field            | Description                                                       |
| ---------------- | ----------------------------------------------------------------- |
| **Timestamp**    | UTC time when the failure or event occurred                       |
| **Service**      | Name of the external dependency (e.g., ElevenLabs)                |
| **Error**        | Error message or failure reason                                   |
| **CircuitState** | Circuit breaker state at the time (`OPEN`, `HALF_OPEN`, `CLOSED`) |
| **Contact**      | Identifier of the call/contact being processed                    |

This approach allows operations or non-engineering stakeholders to monitor failures **without accessing backend logs or servers**.

---

## Execution Validation

This section demonstrates that the system was executed successfully and behaved correctly during real runtime conditions.

---

### 1️. Terminal Execution

**File:** `terminal_output.png`
![terminal output image](proof/terminal_output.png)

**Validated behavior:**
- Circuit breaker transitions (`CLOSED → OPEN → HALF_OPEN → CLOSED`)
- Fail-fast behavior when the circuit is `OPEN`
- Graceful continuation of the call queue
- Automatic recovery after service health is restored

---

### 2️. Google Sheets Logging

**File:** `proof/google_sheet`
![Google Sheets Logging](proof/google_sheet.png)

This screenshot confirms that email data was correctly appended to the Google Sheet as new rows.

**Validated behavior:**
- Each failed call is logged as a new row
- Circuit breaker state is correctly recorded
- Timestamps reflect real execution time
- No duplicate or overwritten entries
- Logging does not block or crash the system

---
## Challenges Faced & Solutions

### Challenge:

Ensuring that observability systems (Google Sheets, alerts) do not cause cascading failures.

### Solution:

All logging and alerting calls are isolated with their own error handling so that monitoring failures never impact core call processing.

---

# Conclusion

This project demonstrates:

- Practical distributed systems design

- Production-grade resilience patterns

- Clear separation of concerns

- Config-driven behavior

- Operational observability

- Real-world backend engineering maturity

It focuses on system reliability, not just functional correctness.




