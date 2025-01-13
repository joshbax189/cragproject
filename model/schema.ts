import { appSchema, tableSchema } from "@nozbe/watermelondb";

export default appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: "areas",
      columns: [
        { name: "area_name", type: "string" },
        { name: "uuid", type: "string" },
      ],
    }),
  ],
});
