<!--
Sync Impact Report:
Version change: 0.1.0 → 1.0.0
Added sections: Technical Accuracy, Spec-Driven Authoring, Advanced Learning Clarity, Reproducible Workflows, Grounded AI Responses
Removed sections: None
Modified sections: None (new constitution)
Templates requiring updates: ✅ .specify/templates/plan-template.md, ✅ .specify/templates/spec-template.md, ✅ .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# AI-Driven Book on Physical AI & Humanoid Robotics Constitution

## Core Principles

### I. Technical Accuracy and Source Verifiability (NON-NEGOTIABLE)
All content, claims, and statements in the book must be technically accurate and verifiable through authoritative sources. All claims must be cited using APA-style citations, with primary sources preferred over secondary interpretations. This ensures the educational integrity of the material and allows readers to verify and expand upon the information presented.

### II. Spec-Driven Authoring with Spec-Kit Plus and Claude Code
All development and content creation must follow a spec-driven methodology using Spec-Kit Plus and Claude Code tools. This ensures systematic development, traceability, and consistent quality across all deliverables. Specifications must be complete and validated before implementation begins, with changes properly documented and reviewed.

### III. Clarity for Advanced AI and Robotics Learners
All content, code examples, and explanations must be designed for advanced learners in AI and robotics. Concepts must be explained with sufficient depth and context to enable understanding by readers with strong technical backgrounds, while maintaining accessibility through clear explanations and practical examples.

### IV. Reproducible Simulations and Code
All robotics simulations, code examples, and workflows must be fully reproducible. This includes providing complete setup instructions, dependency specifications, and configuration files. Code must be documented with clear execution instructions and expected outcomes to enable readers to reproduce results exactly.

### V. Strict Grounding of AI Outputs in Book Content
The RAG chatbot must answer only from indexed or user-selected text from the book. No hallucinated or uncited responses are allowed. The system must be designed with strict grounding mechanisms to ensure all responses are traceable to specific content in the book, maintaining the educational integrity of the material.

### VI. Free-Tier Dependency Constraint
All technology choices and implementations must work within free-tier service limitations. This ensures the project remains accessible to all users regardless of budget constraints. When paid services are necessary, clear justification must be provided and alternative free-tier approaches must be documented.

## Technical Standards and Constraints

### Framework and Deployment Requirements
The project must use Docusaurus as the documentation framework with deployment to GitHub Pages. The technology stack is constrained to FastAPI, OpenAI Agents/ChatKit, Qdrant, and Neon Postgres for backend services. Robotics simulation must leverage ROS 2, Gazebo, Unity, and NVIDIA Isaac for comprehensive coverage of the field.

### Code Quality Standards
All code must be executable and well-documented with clear examples. Documentation must include setup instructions, usage examples, and expected outputs. Code must follow established best practices for the respective languages and frameworks, with comprehensive error handling and input validation.

### Performance and Reliability
The RAG chatbot must provide responses with acceptable latency (under 5 seconds for typical queries). The system must be designed for reliability with appropriate error handling, fallback mechanisms, and graceful degradation when services are unavailable.

## Development Workflow

### Build and Deployment Process
The project must have a successful build and deployment pipeline. All changes must pass Spec-Kit Plus validation before merging. Automated testing must verify that all components function correctly together, with specific validation for the RAG response accuracy and grounding mechanisms.

### Content Validation
All new content must undergo technical review to ensure accuracy and proper citation. Code examples must be tested and verified as executable. The RAG system must be validated to ensure responses are properly grounded in the book content with no hallucinations.

### Quality Gates
Before any merge to main branch:
- All automated tests must pass
- Spec-Kit Plus validation must pass
- RAG response accuracy must be verified against test queries
- No new security vulnerabilities introduced
- Performance benchmarks met
- Documentation updated appropriately

## Governance

This constitution supersedes all other development practices and guidelines for this project. Any deviation from these principles requires explicit documentation and approval. Amendments to this constitution require a formal proposal with technical justification and community review. All pull requests and code reviews must verify compliance with these principles. Complexity must be justified with clear benefits to the educational mission of the book.

**Version**: 1.0.0 | **Ratified**: 2025-12-16 | **Last Amended**: 2025-12-16
