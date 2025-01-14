import { appSchema, tableSchema } from "@nozbe/watermelondb";

export default appSchema({
  version: 2,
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
      ],
    }),
  ],
});
