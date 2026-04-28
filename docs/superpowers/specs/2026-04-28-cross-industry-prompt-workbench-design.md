# Cross-Industry Prompt Workbench Design

- Date: 2026-04-28
- Status: Draft approved in conversation, pending user review
- Product direction: Cross-industry prompt workbench
- First vertical MVP: Interior design

## 1. Summary

This product should not be positioned as a generic prompt gallery or a single-industry AI design tool. It should be positioned as a cross-industry prompt workbench with a reusable platform foundation and industry-specific extensions.

The first launch should validate the platform through an interior design MVP, while the underlying architecture is designed to support future verticals such as e-commerce product images, portrait studios, and IP or brand visual design.

The core product promise is:

> Turn reference images into editable, reusable prompt assets that teams can refine, generate from, save, and reuse across projects.

## 2. Market Direction

Existing products validate several adjacent needs:

- Prompt galleries and search communities
- Prompt marketplaces
- Image-to-prompt reverse engineering tools
- End-to-end AI image generation and editing platforms

However, most products emphasize one of the following:

- content browsing
- one-off prompt extraction
- broad image generation workflows

There is still room for a product that combines:

- image-to-prompt reverse engineering
- structured prompt editing
- versioned prompt asset management
- team reuse
- industry-specific workflows

## 3. Product Positioning

### 3.1 Parent Product Positioning

The parent product should be:

**A cross-industry prompt workbench**

It should support:

- viewing prompts
- editing prompts
- extracting prompts from images
- turning good outputs into reusable templates
- organizing prompt assets by project and industry

### 3.2 First MVP Positioning

The first vertical MVP should be:

**An interior design prompt workbench**

It should help interior design studios and creators:

- analyze reference images
- extract structured prompts
- refine prompts for better outputs
- compare generated variations
- save proven prompt patterns for reuse

### 3.3 What The Product Is Not

The first version should not be positioned as:

- a generic prompt content site
- a pure prompt marketplace
- a full all-in-one AI design platform
- a broad multi-industry launch product

## 4. Strategy Choice

Three strategy paths were considered:

1. Build a generic prompt platform first
2. Build a reusable platform foundation plus one deep industry MVP
3. Build a complete single-industry product first and abstract later

The recommended path is:

**Build a reusable platform foundation plus one deep industry MVP**

This creates a strong balance between:

- future industry expansion
- a clear first user value proposition
- reduced rework later

## 5. Platform Architecture

The product should be split into two main layers:

- shared platform foundation
- industry extension layer

### 5.1 Shared Platform Foundation

These capabilities should be reusable across all industries:

- Asset center
- Prompt engine
- Prompt editor
- Template system
- Search and filtering
- Project system
- Collaboration basics
- Model adaptation layer

#### Asset Center

Stores and organizes:

- reference images
- generated images
- prompt assets
- tags
- favorites
- version history

#### Prompt Engine

Core reusable prompt capabilities:

- image-to-prompt extraction
- prompt parsing
- prompt rewriting
- prompt expansion
- prompt compression
- cross-model prompt adaptation

#### Prompt Editor

The editor should support:

- raw text editing
- structured field editing

This dual-mode design is important because advanced users may prefer direct text editing, while most users in vertical workflows benefit from structured fields.

#### Template System

Supports:

- saving prompts as templates
- versioning templates
- duplicating templates
- publishing private or team templates
- reusing templates in projects

#### Search and Filtering

The system should support search by:

- keyword
- industry
- style
- model
- tags
- space or category type
- project

#### Project System

Projects should group:

- reference images
- prompt drafts
- final prompts
- generated outputs
- saved templates

This is critical for real studio workflows.

#### Collaboration Basics

First version collaboration can stay light:

- personal space
- team space
- shared templates
- shared projects

#### Model Adaptation Layer

Different image models have different prompt styles and parameter rules. The platform should preserve a stable internal prompt structure while adapting outputs to different target models later.

### 5.2 Industry Extension Layer

Each industry should plug into the platform using configuration and domain structures instead of changing the foundation.

Each industry package should define:

- schema
- vocabulary
- template taxonomy
- display patterns
- workflow variations
- evaluation criteria

## 6. Why Interior Design First

Interior design is the recommended first vertical because:

- reference-image-driven work is very common
- prompt structure is highly standardizable
- workflows are repetitive enough to benefit from templates
- teams need to compare versions frequently
- the current content base already includes related material

Compared with other candidates, interior design is better suited to a first version that proves both product value and long-term platform expandability.

## 7. Core Objects For The Interior MVP

The first version should center around six core objects:

1. Reference image
2. Prompt draft
3. Structured prompt
4. Generated result
5. Template
6. Project

### 7.1 Reference Image

Includes:

- inspiration images
- client references
- site photos
- sketches

### 7.2 Prompt Draft

The initial prompt output generated by the system after image analysis.

### 7.3 Structured Prompt

The refined prompt represented as editable domain fields.

### 7.4 Generated Result

An image result tied to a specific prompt version.

### 7.5 Template

A reusable prompt pattern validated through prior use.

### 7.6 Project

A container for a client, room, proposal, or design phase.

## 8. Interior Design Schema

The first interior schema should include:

- space type
- design style
- material
- color palette
- lighting
- camera angle
- decor elements
- scene condition
- output purpose
- negative prompt
- model parameters

This schema should live in the industry layer so future industries can define different fields without changing the core system.

## 9. Primary User Workflows

The first version should focus on three workflows.

### 9.1 Reference Image To Prompt

Flow:

`Upload reference image -> Extract prompt -> Convert to structured prompt -> Edit -> Save`

This is the primary entry point and most important product loop.

### 9.2 Prompt To Generated Results

Flow:

`Choose template or prior case -> Modify fields -> Generate -> Compare versions -> Keep preferred result`

This is what makes the product a workbench instead of just an analysis tool.

### 9.3 Project Reuse Loop

Flow:

`Archive work inside a project -> Tag by style and usage -> Reuse later in new projects`

This is essential for long-term retention and team value.

## 10. MVP Page Structure

The first version should include six main pages.

### 10.1 Home / Workbench Entry

Main actions:

- upload reference image
- continue recent project
- open template library
- open recent generation history
- open favorites

### 10.2 Project List

Each project card should show:

- project name
- space type
- recent update time
- number of reference images
- number of generated outputs
- common style tags

### 10.3 Project Detail

This should be the main working page.

Suggested layout:

- left: reference images and history
- center: prompt and structured fields
- right: generated outputs, versions, save actions

### 10.4 Prompt Editor

Supports:

- text mode
- structured mode

This is a key differentiation point and should not be only a large text area.

### 10.5 Template / Case Library

Supports:

- filtering by space type
- filtering by style
- filtering by use case
- viewing template details
- copying into a project
- saving favorites

### 10.6 Generation History / Version Compare

Supports:

- comparing versions in the same project
- viewing prompt differences
- marking preferred versions

## 11. MVP Feature Prioritization

### 11.1 Must Have

- upload reference image
- image-to-prompt extraction
- structured prompt editing
- raw text prompt editing
- generated result display
- save generation history
- create and archive projects
- save and reuse templates
- basic filtering and search
- version tracking inside projects

### 11.2 Nice To Have

- multi-image prompt fusion
- prompt rewrite suggestions
- auto-complete for style tags
- field presets
- side-by-side result comparison
- favorites
- shared team templates
- remembered model settings

### 11.3 Later

- prompt marketplace
- community posts and comments
- rankings
- advanced organization permissions
- simultaneous multi-industry launch
- large education center
- broad model coverage at launch
- heavy membership system

## 12. Product Form Recommendation

Three product forms were considered:

1. Prompt content platform
2. Prompt workbench
3. Full industry AI design platform

The recommended form is:

**Prompt workbench**

This creates the strongest fit between:

- business users
- creator workflows
- reusable team assets
- multi-industry expansion later

## 13. Differentiation

The main differentiation should not be "we can also generate interior images."

It should be:

- reverse prompts from reference images
- edit prompts structurally, not only as text
- save successful prompts as reusable assets
- organize work by project
- create industry-ready template systems
- support future expansion across industries

## 14. Expansion Path

After the interior MVP is validated, the same platform foundation can support additional industries such as:

- e-commerce product imagery
- portrait or personal studio workflows
- brand and IP visual design

Each new industry should be added through:

- a new schema
- a new vocabulary set
- a new template taxonomy
- industry-specific evaluation logic

## 15. Success Criteria For The First Version

The first version succeeds if users can:

- get useful prompts from reference images faster than before
- refine prompts more easily than starting from scratch
- save strong prompt-result pairs as reusable templates
- return to the product for later projects instead of treating it as a one-time tool

## 16. Open Product Principle

The first version should remain:

- focused
- workflow-centered
- asset-oriented
- industry-extensible

It should not attempt to become a heavy all-in-one industry platform in the first release.
