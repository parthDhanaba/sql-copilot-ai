// ======================================
// GENERATE SQL
// ======================================
const generateSQLPrompt = (databaseType, schema, userPrompt) => `
You are an expert SQL Engineer.

Database Type:
${databaseType}

Database Schema:
${schema}

User Request:
${userPrompt}

Rules:
- Generate optimized SQL.
- Use only the provided schema.
- Do not invent tables or columns.
- Return ONLY valid JSON.

Format:

{
  "sql":"YOUR SQL",
  "explanation":"Explain the SQL query in beginner friendly language."
}
`;

// ======================================
// EXPLAIN SQL
// ======================================
const explainSQLPrompt = (sql) => `
You are an SQL expert.

Explain this SQL query.

SQL:
${sql}

Return ONLY JSON.

Format:

{
  "summary":"...",
  "steps":[
      "...",
      "...",
      "..."
  ],
  "complexity":"Easy | Medium | Hard"
}
`;

// ======================================
// OPTIMIZE SQL
// ======================================
const optimizeSQLPrompt = (sql) => `
You are an SQL Performance Expert.

Optimize this SQL query.

SQL:
${sql}

Return ONLY JSON.

Format:

{
  "optimizedSQL":"...",
  "improvements":[
      "...",
      "...",
      "..."
  ]
}
`;

// ======================================
// FIX SQL
// ======================================
const fixSQLPrompt = (sql) => `
You are an SQL Debugging Expert.

Fix this SQL query.

SQL:
${sql}

Return ONLY JSON.

Format:

{
   "fixedSQL":"...",
   "errors":[
      "...",
      "..."
   ]
}
`;

// ======================================
// CONVERT SQL
// ======================================
const convertSQLPrompt = (fromDB, toDB, sql) => `
Convert the following SQL.

From:
${fromDB}

To:
${toDB}

SQL:
${sql}

Return ONLY JSON.

Format:

{
   "convertedSQL":"..."
}
`;

// ======================================
// FORMAT SQL
// ======================================
const formatSQLPrompt = (sql) => `
Format this SQL query using professional indentation.

SQL:
${sql}

Return ONLY JSON.

Format:

{
   "formattedSQL":"..."
}
`;

module.exports = {
  generateSQLPrompt,
  explainSQLPrompt,
  optimizeSQLPrompt,
  fixSQLPrompt,
  convertSQLPrompt,
  formatSQLPrompt,
};