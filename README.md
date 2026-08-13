# SafeSupply – Supplier Query Module

## Overview

SafeSupply is a simple supplier query management interface designed for QA teams in food companies. It helps QA managers raise, manage, and track food safety-related queries to suppliers in one place.

## Problem

Supplier queries related to allergen information, certificates, ingredient safety, and product specifications are often handled through emails, making them difficult to track.

SafeSupply provides a simple interface to organize these queries and make their status easy to understand.

## Key Features

* **Supplier Dashboard** – View suppliers along with their current query status.
* **Search & Filter** – Quickly find suppliers and filter queries by status.
* **Raise New Query** – Submit a query with supplier, category, subject, description, and priority.
* **Query Status** – Track query progress through a visual timeline.
* **Status Indicators** – Clearly identify Pending, In Progress, Resolved, and Urgent queries.
* **Responsive Design** – Designed to work across desktop and tablet screen sizes.

## User Flow

**Select Supplier → Raise New Query → Fill Query Details → Submit Query → View Query Status → Track Resolution**

## UI Screens

### 1. Supplier Dashboard

Provides an overview of suppliers and their query statuses. Summary cards help QA managers quickly understand pending, resolved, and urgent queries.

### 2. Raise New Query

A simple form allows the QA manager to select a supplier, choose a query category, enter the question, set priority, and submit the query.

### 3. Query Status

A visual timeline shows the progress of a query from submission through supplier review and response to resolution.

## Design Approach

* Used a clean dashboard layout with clear information hierarchy so users can quickly scan supplier and query information.
* Used consistent typography, spacing, cards, buttons, and status indicators to maintain visual consistency.
* Kept forms simple with clear labels and used both text and visual indicators for status to improve accessibility.

## Technologies Used

* React
* Vite
* JavaScript
* CSS

## Getting Started

### Installation

```bash
npm install
```

### Run the Project

```bash
npm run dev
```

The application will be available at the local URL provided by Vite.

## Assignment

**UX/UI Intern Task – Supplier Query Module (Food Safety Focus)**

Designed as part of the Smart Foods UX/UI Internship assignment.
