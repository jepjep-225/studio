# **App Name**: Sentinel Track

## Core Features:

- Violation Reporting Interface: A user-friendly form for officers and administrators to submit detailed violation records, including student identification, category, timestamp, and descriptive notes. Includes validation for required fields.
- Student Violation History Lookup: A search functionality allowing authorized personnel to quickly retrieve and review a specific student's complete violation history, including all past incidents and current status.
- AI Violation Description Tool: An AI tool that analyzes officer input notes to suggest standardized violation categories or pre-fill descriptive text, improving data consistency and categorization efficiency.
- Automated Student Status Flagging: Backend logic to automatically update a student's disciplinary status (e.g., 'Warning', 'Disciplinary Action') based on predefined thresholds of cumulative violations.
- Real-time Metrics Dashboard: A dashboard displaying key insights such as the most common violation types over a period, overall violation trends, and active disciplinary cases.
- Secure Record Storage & API: A robust backend service managing the storage and retrieval of all violation records in a PostgreSQL or MongoDB database, ensuring data integrity and quick access.
- Role-Based Access Control (RBAC): Implementation of user roles (e.g., Officer, Administrator) with distinct permissions to ensure appropriate data access and adhere to privacy guidelines.

## Style Guidelines:

- Primary color: A sophisticated, professional deep blue (#2457A3) conveying trust and authority, suitable for a system dealing with sensitive data.
- Background color: A subtle, desaturated cool grey-blue (#D8E5ED) to provide a clean and calm canvas, preventing visual fatigue during extended use.
- Accent color: A vibrant cyan-blue (#24CCEB) to highlight interactive elements, calls to action, and important alerts without being overly distracting.
- Body and headline font: 'Inter', a grotesque-style sans-serif for its modern, clear, and objective appearance, ensuring readability and professionalism for all data and reports.
- Use clean, minimalist line icons that clearly communicate their function, maintaining a consistent and serious tone for administrative tasks.
- Implement a structured, grid-based layout to organize data and forms clearly, promoting efficient navigation and information processing by administrators and officers.
- Subtle, smooth transition animations for page changes and data loading indicators to provide a responsive and polished user experience without hindering speed.