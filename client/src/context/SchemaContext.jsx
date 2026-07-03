import { createContext, useContext, useState } from "react";

const SchemaContext = createContext();

export const useSchema = () => useContext(SchemaContext);

export const SchemaProvider = ({ children }) => {
  const [schemas, setSchemas] = useState([]);

  const addSchema = (schema) => {
    setSchemas((prev) => [schema, ...prev]);
  };

  const removeSchema = (id) => {
    setSchemas((prev) => prev.filter((item) => item.id !== id));
  };

  const updateSchema = (id, updatedData) => {
    setSchemas((prev) =>
      prev.map((schema) =>
        schema.id === id
          ? { ...schema, ...updatedData }
          : schema
      )
    );
  };

  const clearSchemas = () => {
    setSchemas([]);
  };

  return (
    <SchemaContext.Provider
      value={{
        schemas,
        addSchema,
        removeSchema,
        updateSchema,
        clearSchemas,
      }}
    >
      {children}
    </SchemaContext.Provider>
  );
};

export default SchemaContext;