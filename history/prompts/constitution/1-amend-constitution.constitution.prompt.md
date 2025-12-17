---
id: 1
title: Amend Constitution
stage: constitution
date: 2025-12-16
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: Claude Code
command: /sp.constitution
labels: [constitution,spec-kit-plus,physical-ai,robotics]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```
Project: AI-Driven Book on Physical AI & Humanoid Robotics with RAG Chatbot

Core principles:
- Technical accuracy and source verifiability
- Spec-driven authoring with Spec-Kit Plus and Claude Code
- Clarity for advanced AI and robotics learners
- Reproducible simulations and code
- Strict grounding of AI outputs in book content

Key standards:
- All claims must be cited (APA-style preferred)
- Code must be executable and documented
- RAG chatbot must answer only from indexed or user-selected text
- No hallucinated or uncited responses allowed

Constraints:
- Framework: Docusaurus; Deployment: GitHub Pages
- Stack: FastAPI, OpenAI Agents/ChatKit, Qdrant, Neon Postgres
- Robotics: ROS 2, Gazebo, Unity, NVIDIA Isaac
- Free-tier–only dependencies

Success criteria:
- Successful build and deployment
- Spec-Kit Plus validation passes
- Accurate, grounded RAG responses
- Fully reproducible robotics workflows
```

## Response snapshot

Updated the constitution file to reflect the core principles and constraints for the AI-Driven Book on Physical AI & Humanoid Robotics project. The new constitution includes six core principles: Technical Accuracy and Source Verifiability, Spec-Driven Authoring, Clarity for Advanced Learners, Reproducible Simulations and Code, Strict Grounding of AI Outputs, and Free-Tier Dependency Constraint. Additional sections cover Technical Standards, Development Workflow, and Governance.

## Outcome

- ✅ Impact: Created project constitution with 6 core principles and governance structure
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md
- 🔁 Next prompts: Plan the first feature implementation
- 🧠 Reflection: Constitution now provides clear guidance for all project decisions

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): not applicable
- Prompt variant (if applicable): not applicable
- Next experiment (smallest change to try): Begin feature specification based on constitution