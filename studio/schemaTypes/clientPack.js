import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

// A saved Client Pack: company information about a client, made and edited in the Interview Prep Pack
// (the House's Drawing Room, stott2026/interview-prep-pack) and saved to its Client Pack library
// (agreed with Ian, December 2026). Shown here so packs and their history can be looked at; everything is
// read-only, because the pack is edited in the tool (its text is stored as JSON, which the tool reads).
const STATUS = { working: "Working copy", draft: "Draft - with client", approved: "Approved by client" };

export const clientPack = defineType({
  name: "clientPack",
  title: "Client Pack",
  type: "document",
  icon: DocumentTextIcon,
  readOnly: true,
  fields: [
    defineField({ name: "company", title: "Company", type: "string", description: "Edit Client Packs in the Interview Prep Pack (the Drawing Room), not here." }),
    defineField({ name: "website", title: "Website", type: "string" }),
    defineField({
      name: "status", title: "Status", type: "string",
      options: { list: Object.entries(STATUS).map(([value, title]) => ({ title, value })), layout: "radio" },
    }),
    defineField({ name: "statusChanged", title: "Status last changed by", type: "object", fields: [
      defineField({ name: "name", title: "Name", type: "string" }),
      defineField({ name: "email", title: "Email", type: "string" }),
      defineField({ name: "at", title: "When", type: "datetime" }),
    ] }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({ name: "pictures", title: "Pictures (the first is the cover)", type: "array", of: [{ type: "image" }] }),
    defineField({ name: "theme", title: "PDF look", type: "string", options: { list: ["dark", "light"] } }),
    defineField({ name: "updatedBy", title: "Last saved by", type: "object", fields: [
      defineField({ name: "name", title: "Name", type: "string" }),
      defineField({ name: "email", title: "Email", type: "string" }),
    ] }),
    defineField({ name: "createdBy", title: "First saved by", type: "object", fields: [
      defineField({ name: "name", title: "Name", type: "string" }),
      defineField({ name: "email", title: "Email", type: "string" }),
    ] }),
    defineField({ name: "archived", title: "Archived", type: "boolean", description: "Archived packs are hidden from the library. Restore or delete them in the tool (Ian only)." }),
    defineField({ name: "archivedBy", title: "Archived by", type: "object", fields: [
      defineField({ name: "name", title: "Name", type: "string" }),
      defineField({ name: "email", title: "Email", type: "string" }),
      defineField({ name: "at", title: "When", type: "datetime" }),
    ] }),
    defineField({ name: "draft", title: "Draft label (older packs)", type: "boolean", hidden: true }),
    defineField({ name: "packJson", title: "The pack's text (as the tool stores it)", type: "text", rows: 12 }),
  ],
  orderings: [{ title: "Last saved", name: "updated", by: [{ field: "_updatedAt", direction: "desc" }] }],
  preview: {
    select: { company: "company", status: "status", draft: "draft", by: "updatedBy.name", archived: "archived", media: "logo" },
    prepare: ({ company, status, draft, by, archived, media }) => ({
      title: company || "Client Pack",
      subtitle: [archived ? "Archived" : STATUS[status || (draft ? "draft" : "working")], by ? `saved by ${by}` : ""].filter(Boolean).join(" · "),
      media,
    }),
  },
});
