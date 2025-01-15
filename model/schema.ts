import { appSchema, tableSchema } from "@nozbe/watermelondb";

export default appSchema({
  version: 3,
  tables: [
    tableSchema({
      name: "areas",
      columns: [
        { name: "area_name", type: "string" },
        { name: "uuid", type: "string" },
      ],
    }),
    tableSchema({
      name: "bookmarks",
      columns: [
        { name: "area_name", type: "string" },
        { name: "uuid", type: "string" },
        { name: "is_leaf", type: "boolean" },
        { name: "path_tokens", type: "string" },
      ],
    }),
  ],
});
