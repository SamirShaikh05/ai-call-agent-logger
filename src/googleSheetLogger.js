const { google } = require("googleapis");

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const KEY_FILE = process.env.GOOGLE_CREDENTIALS_PATH;
const RANGE = "Sheet1!A:E";

const auth = new google.auth.GoogleAuth({
    keyFile: KEY_FILE,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
});

const sheets = google.sheets({ version: "v4", auth });

async function logToGoogleSheet({ service, error, circuitState, contact }) {
    await sheets.spreadsheets.values.append({
        spreadsheetId: SHEET_ID,
        range : RANGE,
        valueInputOption: "RAW",
        requestBody: {
            values: [[
                new Date().toISOString(),
                service,
                error,
                circuitState,
                contact
            ]]
        }
    });
}

module.exports = logToGoogleSheet;
