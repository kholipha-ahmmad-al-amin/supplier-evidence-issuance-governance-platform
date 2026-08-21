# Supplier Evidence Issuance Governance Platform

## The Problem

Evidence sent outside a supplier assurance team can contain confidential information and create audit exposure. Informal sharing makes it difficult to verify the purpose, recipient, authorizer, and delivery record.

## The Solution

This service controls evidence issuance through request, independent authorization, and delivery confirmation stages. It prevents the requester from authorizing the same release and preserves a clear governance trail.

## Live Demo and Tech Stack

The local health endpoint is `http://localhost:35000/health`. The service binds to `0.0.0.0` for approved LAN access.

| Layer | Technology | Responsibility |
|---|---|---|
| API | Node.js and Express | Issuance, authorization, and delivery endpoints |
| Domain | JavaScript modules | Segregation and release workflow controls |
| Test | Vitest | Issuance authorization verification |
| Automation | GitHub Actions | Continuous integration validation |

## Local Setup and Run Instructions

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-evidence-issuance-governance-platform.git
cd supplier-evidence-issuance-governance-platform
npm install
npm test
npm start
```

```bash
curl http://127.0.0.1:35000/health
```

## System Documentation

### System Architecture Diagram
```mermaid
flowchart LR
  Analyst[Evidence Analyst] --> API[Express API]
  API --> Domain[Issuance Governance Domain]
  Domain --> Register[(Issuance Register)]
  Lead[Compliance Lead] --> API
```

### Entity Relationship Diagram
```mermaid
erDiagram
  SUPPLIER ||--o{ ISSUANCE_REQUEST : has
  ISSUANCE_REQUEST { string issuanceId PK string supplierId FK string recipient string status }
```

### Data Flow Diagram
```mermaid
flowchart TD
  A[Request Evidence Issuance] --> B[Independent Authorization]
  B --> C[Confirm Delivery]
  C --> D[Store Release Record]
```

### Use Case Diagram
```mermaid
flowchart LR
  Analyst[Evidence Analyst] --> Request[Request release]
  Lead[Compliance Lead] --> Authorize[Authorize release]
  Operations[Evidence Operations] --> Deliver[Confirm delivery]
```

### Sequence Diagram
```mermaid
sequenceDiagram
  participant A as Evidence Analyst
  participant S as Service
  participant L as Compliance Lead
  participant O as Evidence Operations
  A->>S: Request evidence release
  L->>S: Authorize release
  O->>S: Confirm delivery
  S-->>O: Return delivery record
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

