# Data Model: Physical AI & Humanoid Robotics Modules

**Feature**: Physical AI & Humanoid Robotics Modules
**Date**: 2025-12-16
**Branch**: 1-physical-ai-modules

## Entities

### Module
- **Name**: String (required) - The module name (e.g., "Module 1: ROS 2 Middleware & URDFs")
- **Description**: String (required) - Brief description of the module content
- **Order**: Integer (required) - Sequential order (1-4) for the learning path
- **Chapters**: Array of Chapter references (required) - Contains exactly 2 chapters per module

### Chapter
- **Title**: String (required) - The chapter title
- **Content**: String (required) - The chapter content (~1,000 words in Markdown format)
- **Module**: Module reference (required) - The parent module this chapter belongs to
- **Order**: Integer (required) - Sequential order (1-2) within the module
- **LearningObjectives**: Array of String (required) - Learning objectives for the chapter

### DocumentationPage
- **Path**: String (required) - The file path relative to docs/ directory
- **Title**: String (required) - The page title for navigation
- **Content**: String (required) - The Markdown content of the page
- **Frontmatter**: Object (optional) - Docusaurus frontmatter configuration

## Relationships

- Module 1-to-many Chapters: Each module contains exactly 2 chapters
- Chapter many-to-1 Module: Each chapter belongs to exactly 1 module

## Validation Rules

- Each Module must have exactly 2 Chapters
- Module Order must be between 1 and 4
- Chapter Order within a module must be between 1 and 2
- Chapter Content must be approximately 1,000 words (±100 words)
- Module names must follow the pattern "Module X: <description>" where X is 1-4

## State Transitions

Not applicable for static documentation content.