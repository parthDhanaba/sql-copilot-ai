function parseSchema(schema) {
  const tables = [];

  const tableRegex =
    /CREATE\s+TABLE\s+(\w+)\s*\(([\s\S]*?)\);/gi;

  let match;

  while ((match = tableRegex.exec(schema)) !== null) {
    const tableName = match[1];

    const columns = match[2]
      .split(",")
      .map((col) => col.trim().split(/\s+/)[0])
      .filter(Boolean);

    tables.push({
      table: tableName,
      columns,
    });
  }

  return tables;
}

module.exports = parseSchema;