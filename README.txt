EDUMIND AI RESEARCH - SETUP GUIDE

1. Extract this ZIP file.
2. Open the EduMind-AI-Research folder in VS Code.
3. Open index.html in a browser, preferably using the VS Code Live Server extension.
4. Use the top navigation to visit all six pages.

FILES
- index.html: Home
- about.html: About Us
- research.html: Research Areas with search/filter and Read More
- projects.html: Study Planner, Quiz, Performance Analysis, Learning Assistant
- publications.html: Live Crossref publication search
- contact.html: Contact form validation demo
- style.css: Shared responsive styling
- js/app.js: Shared navigation and research-area interactions
- js/projects.js: Interactive student tools
- js/publications.js: Crossref API integration
- js/contact.js: Contact form validation

CROSSREF API
The publications page calls:
https://api.crossref.org/works
It uses the query and rows parameters and requests bibliographic metadata in JSON.
No Crossref API key is required for this basic public API use.
The sample mailto value in js/publications.js is a placeholder. Replace
edumind-student-project@example.com with a real project contact email if you
want to identify your requests to Crossref's polite pool.

IMPORTANT LIMITATIONS
- Crossref returns metadata deposited by its members. Not every record has an abstract.
- A DOI/publication link does not guarantee free full-text access.
- The contact form only validates fields in this demo; it does not send email.
  A backend or trusted form service is needed to receive messages.
- Study tasks and quiz scores are saved in localStorage on the current browser/device.
- Learning Assistant shows prepared notes; it is not a generative AI chatbot.
- This is a front-end educational project. For production, add backend validation,
  privacy information, and test API/network behavior.

If the Crossref request fails when opening the file directly, run the folder
through VS Code Live Server and check your internet connection.
