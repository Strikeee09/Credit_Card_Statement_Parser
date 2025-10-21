# Credit-Card-Statement-Parserrr

A powerful parser to extract and process transaction data from credit-card statements in PDF (and/or image) format.  
Build reliable workflows for extracting statement metadata (issuer, card digits, billing cycle, balance) and transaction details.

## Features

- Identify and extract **Card Issuer**, **Card Last 4 Digits**, **Billing Cycle**, **Payment Due Date**, **Total Balance** from statement documents.  
- Parse a detailed list of transactions (date, description, amount, balance) into structured data.  
- Handle multiple statement formats & issuers (extendable).  
- Export parsed data into JSON, CSV or database-friendly formats.  
- Built with modern tools for performance and extensibility.


## How can I edit this code?

There are several ways of editing your application.


**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i or install

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev

➜  Local:   http://localhost:8080/
➜  Network: http://192.168.1.104:8080/
```


**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## Usage
CLI
# Example usage
npm run <script-name> -- --file path/to/statement.pdf --out output.json

In Code
import { parseStatement } from "credit-card-statement-parserrr";

(async () => {
  const result = await parseStatement("path/to/statement.pdf");
  console.log(result);
  /*
    {
      issuer: "Choice Bank",
      last4: "1234",
      billingCycle: {
        start: "2025-06-01",
        end:   "2025-06-30"
      },
      dueDate: "2025-07-25",
      totalBalance: 1234.56,
      transactions: [
        { date: "2025-06-02", description: "...", charge: 72.45, payment: null, balance: 1306.01 },
        ...
      ]
    }
  */
})();

## Configuration

-If your parser supports custom formats, you can define new “issuer profiles” in config/issuers.json (or similar).
-Example:

{
  "Choice Bank": {
    "patterns": {
      "issuerLine": "Choice Bank Platinum",
      "last4Regex": "\\*\\*\\*\\* (\\d{4})",
      ...
    }
  }
}

## Extending with New Issuer Format

-Create a new configuration in config/issuers.json (or equivalent).
-Define regex patterns or layout mapping for the new issuer’s PDF.
-Add test statement files under tests/fixtures/{issuerName}.

-Run tests:
 npm test

## Contributing

Thank you for considering a contribution! Please:
Fork the repository.
Create a new branch: git checkout -b feature/your-feature.
Commit your changes: git commit -m "Add …".
Push to the branch: git push origin feature/your-feature.
Submit a pull request.
Make sure to run existing tests and add new ones for your changes.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS


📜 License

This project is licensed under the MIT License – see the LICENSE
file for details.

Built with ❤️ by Strikeee09
 
---

### Next Steps & Suggestions

- Add screenshots or GIFs of the parser logic running (if you have a UI).  
- Provide sample input statement PDFs in a `tests/fixtures` folder (with dummy data / anonymised).  
- Add badges at the top of README (build status, npm version, license).  
- Add “Usage → Examples” section with multiple real-world issuers.  
- Add “Limitations” section if any (e.g., unsupported layouts, handwriting, scanned images).  
- Add “Security & Privacy” note ensuring statement data remains local/un-shared.

---

If you like, I can generate the **badge markup**, and even create a **screenshot placeholder** for you to drop in. Would you like me to extend the README with badges and images?
::contentReference[oaicite:1]{index=1}
