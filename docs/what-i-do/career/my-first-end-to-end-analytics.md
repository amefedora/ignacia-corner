---
title: "Building My First End-to-End Analytics: From Project Initiation to Dashboard Delivery"
description: "My experience transforming manual and inconsistent reporting into a centralized, automated analytics solution, from understanding business requirements to delivering an interactive sales performance dashboard."
category: Analytics Journey
tags:
  - Analytics
  - Data Engineering
  - Data Warehousing
  - Snowflake
  - Airbyte
  - Amazon QuickSight
  - Stakeholder Management
---

My [previous post](./a-blank-canvas.md) touched on
the importance of starting analytics initiatives
in-house as a pilot project, and this experience
solidified my belief in that approach.

## The Challenge: Manual and Inconsistent Reporting
At the time, our business users had to request reports from a technical team member, who would manually generate them through an in-house reporting web application. Different users, different report requests - each generating unique data files that led to inconsistencies and inefficiencies. The manual process meant waiting times, data discrepancies, and an increasing workload for the technical team.

We also had multiple systems built on different databases. Our systems ran on SQL and MSSQL, and generating reports required extracting data from these systems one by one, which was both time-consuming and prone to error.

## Proposing an Analytics Solution
Seeing these challenges, I proposed a data-driven solution: building a data warehouse to centralize our data and creating a dashboard where business users could consume reports seamlessly.

My approach was simple yet strategic:
Data Warehouse: Utilize Snowflake to consolidate data from SQL and MSSQL, ensuring a single source of truth.
ETL Tool: Implement Airbyte for seamless data extraction, transformation, and loading into Snowflake.
Visualization: Develop an interactive dashboard using Amazon QuickSight, embedding it into our internal in-house CRM application so users could access reports within their familiar workflow.

This solution aimed to not only reduce the manual workload but also empower stakeholders with direct access to consistent and timely data, enhancing decision-making processes.

## Understanding Business Processes and Data Requirements
I started working on this project in 2023, right after my probation ended at the end of 2022. Before jumping into implementation, I needed a deep understanding of the business processes tied to each system. This meant identifying the specific reports required by business users and mapping these needs to the data available in our databases. I collaborated closely with stakeholders to:
Clarify Reporting Needs: Understand what metrics and insights they required.
Analyze Current Data Flow: Observe how the current in-house reporting tool fetched data from SQL and MSSQL databases.
Identify Key Tables: Pinpoint which tables held the critical data for each report and ensure only relevant data would be pulled into Snowflake.

One of the key challenges during this phase was understanding the business processes deeply, as the primary output would be sales reports. I needed to ensure that the proposed analytics solution could accurately reflect sales performance while maintaining data consistency across different systems.
Instead of extracting all data, which could lead to inefficiency and bloated storage, I focused on the essentials. By filtering and refining the data extraction approach, I set a strong foundation for the upcoming ETL and data modeling phases.

## Building the Data Mart
With a clear understanding of the business needs, I moved to build the data mart within Snowflake. My goal was to transform raw data into analytics-ready datasets, enabling streamlined reporting and accurate sales insights. This phase involved:
Data Modeling: Designing a star schema that optimized reporting queries and supported the business's sales analytics requirements.
Data Transformation: Writing SQL queries in Snowflake to aggregate, filter, and reshape data as needed.
Data Validation: Ensuring data accuracy and consistency by comparing the generated data mart with the existing in-house reports.

## ETL Implementation with Airbyte
For the ETL process, I set up Airbyte to automate data extraction and loading from our SQL and MSSQL systems into Snowflake. This allowed for scheduled, incremental data updates to keep the data warehouse synchronized with our operational systems. Key steps included:
Source Integration: Configuring Airbyte connectors for both databases.
Data Transformation: Applying lightweight transformations during the load process to ensure data cleanliness.
Automation: Setting up scheduling and monitoring to handle data flow with minimal manual intervention.

## Delivering the Sales Performance Dashboard with Amazon QuickSight
The final step was building a user-friendly dashboard using Amazon QuickSight. The dashboard provided business users with access to key sales performance insights at their convenience, significantly improving their workflow. The dashboard included:
Sales Performance Overview: A high-level view of key sales metrics, including revenue, gross profit, and outstanding accounts receivable (AR).
Filterable Reports: Enabling users to view data by different dimensions like time, product, product category, account manager, and industry.
Seamless Access: The dashboard was embedded directly into our internal in-house application, allowing users to access reports within their daily workflow.
Export Capabilities: Allowing stakeholders to download reports if needed.

## Challenges and Lessons Learned
This project wasn't without its challenges. Understanding business processes, ensuring data consistency, and transitioning stakeholders to a new reporting method required both technical and interpersonal skills. However, the outcome was worth it - our internal analytics became a showcase for how data-driven approaches could enhance business efficiency and decision-making.
Through this project, I learned the importance of:
Stakeholder Communication: Regularly updating stakeholders helped manage expectations and gather valuable feedback.
Iterative Development: Building the solution incrementally allowed for continuous improvement and quick issue resolution.
Data Quality Management: Ensuring data consistency from source systems to the dashboard was critical to gaining user trust.

## Final Thoughts
This end-to-end analytics project was a rewarding experience, demonstrating how a well-implemented analytics solution could streamline operations and drive strategic insights. Until now, we continue to maintain and enhance our internal dashboard, ensuring it evolves alongside business needs. I'm excited to continue exploring new analytics opportunities and sharing my learnings along the way.

---

## Related Content

**Previous story**

[A Blank Canvas: My First Steps into the Professional World](./a-blank-canvas.md)

**Project documentation**

[Internal Analytics Dashboard](../projects/analytics-dashboard.md)