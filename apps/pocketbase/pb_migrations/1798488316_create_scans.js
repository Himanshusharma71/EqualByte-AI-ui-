/// <reference path="../pb_data/types.d.ts" />
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");
    const pw = users.fields.getByName("password");
    pw.min = Math.max(pw.min || 0, 10);
    app.save(users);
    const owner = "@request.auth.id != '' && @request.auth.id = owner";
    const c = new Collection({
      type: "base",
      name: "scans",
      listRule: owner,
      viewRule: owner,
      createRule: "@request.auth.id != '' && @request.auth.id = @request.body.owner",
      updateRule: owner + " && @request.body.owner:changed = false",
      deleteRule: owner,
      fields: [
        { name: "url", type: "url", required: true },
        { name: "status", type: "select", maxSelect: 1, values: ["queued", "running", "completed", "failed"] },
        { name: "mode", type: "select", maxSelect: 1, values: ["demo", "live"] },
        { name: "findings", type: "json", maxSize: 2000000 },
        { name: "error", type: "text", max: 2000 },
        { name: "owner", type: "relation", required: true, maxSelect: 1, collectionId: users.id, cascadeDelete: true },
        { name: "created", type: "autodate", onCreate: true, onUpdate: false },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
      ],
      indexes: ["CREATE INDEX idx_scans_owner ON scans (owner)"],
    });
    app.save(c);
  },
  (app) => {
    app.delete(app.findCollectionByNameOrId("scans"));
  },
);
