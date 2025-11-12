# **App Name**: AeroSense AI

## Core Features:

- AQI Retrieval & Classification: Fetch real-time Air Quality Index data for a given city and classify it into categories (Good, Moderate, etc.) as defined by standard AQI breakpoints.
- Health Impact Assessment: Provide a summary of the potential health impacts associated with the current AQI, emphasizing specific risks for sensitive groups. The LLM uses reasoning to customize the information and decide when or if to incorporate specific facts; acts as a tool.
- Preventive Recommendations: Offer personalized recommendations and preventive tips based on the AQI category, pollutant levels, and user profile.
- Location-Based AQI Suggestions: If the user doesn’t specify a city or if data is unavailable for their location, suggest nearby cities with available AQI data. The LLM uses reasoning to provide a reasonable and relevant result; acts as a tool.
- Admin Analytics Dashboard: Enable administrators to view analytics dashboards showing air quality trends, top polluted cities, and alert management tools.
- User Authentication and Roles: Implement a secure JWT-based authentication system with separate login panels for users and admins, redirecting them to their respective dashboards after login. Support user registration and admin management by the system owner. Database provider: Cloud SQL
- City Comparison: Allow users to compare the AQI and pollutant levels between two different cities side-by-side for informed decision-making.

## Style Guidelines:

- Primary color: A sky blue (#77B5FE) to evoke a sense of cleanliness and airiness.
- Background color: Very light grey (#F0F2F5) to provide a neutral, clean backdrop that emphasizes content.
- Accent color: A muted orange (#E59549) to highlight important data points and calls to action.
- Body and headline font: 'Inter' sans-serif for a modern, neutral, and easily readable style. 
- Use clear and recognizable icons for pollutants, health recommendations, and other actions.
- Design a clean, data-centric dashboard layout that allows the user to immediately grasp the air quality information, and clearly distinguishes between the citizen dashboard and the admin dashboard
- Use subtle animations to indicate loading states or data updates to enhance the user experience without being intrusive.