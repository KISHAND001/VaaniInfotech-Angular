ANGULAR + ASP.NET CORE API - VAANI INFOTECH

Requirements:
- .NET 8 SDK
- Node.js 18.13+ (Node 20 LTS recommended)
- npm

BACKEND:
1. Open terminal in VaaniInfotech.API
2. dotnet restore
3. dotnet run
4. Check terminal for API URL. Swagger is available at /swagger in Development.
5. If the URL is not https://localhost:7001, update the `api` property in
   src/app/services/catalog.service.ts to the actual URL.

FRONTEND:
1. Open another terminal in vaani-infotech-ui
2. npm install
3. npm start
4. Browse http://localhost:4200

NOTES:
- This starter uses in-memory catalogue data. Restarting the API resets any runtime changes.
- Contact API currently logs enquiries; it does not email or persist them. Add SQL Server/EF Core and SMTP/email integration before production.
- The listed products/services are starter content based on broad visible categories from the reference site. Verify exact product names, models, images, specifications and services with the company before publishing.
- Add the approved company logo at src/assets/images/logo.png and replace the text brand in app.component.ts with an img tag.
- Update contact phone, email and address placeholders in contact.component.ts.
- CORS currently allows http://localhost:4200. Adjust allowed origin for production.
