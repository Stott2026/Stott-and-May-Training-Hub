import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

// The words on the House's front door and in its hallway. There is only one of these.
// Used by the House (a separate app, stott2026/the-house), not by the Training Hub.
// Optional words (the wings): an empty one is simply left out.
const optional = (name, title, description, max) =>
  defineField({ name, title, type: "string", description, validation: (r) => r.max(max) });
const line = (name, title, description, max, initialValue) =>
  defineField({ name, title, type: "string", description, initialValue, validation: (r) => r.required().max(max) });

export const houseSettings = defineType({
  name: "houseSettings",
  title: "House settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "door", title: "Front door" },
    { name: "hallway", title: "Hallway" },
    { name: "wings", title: "Wings" },
    { name: "may", title: "May" },
  ],
  fields: [
    { ...line("houseName", "House name", "Shown in the top bar, browser tabs and sign-in pages.", 30, "The House"), group: "general" },
    defineField({
      name: "season",
      title: "Seasonal decorations",
      type: "string",
      group: "general",
      description: "Decorates the front door for the season. Christmas: falling snow, snow on the roof, twinkling lights and a wreath on the door. Choose None to take them down. Changes show within a minute or so of publishing.",
      options: { list: [{ title: "None", value: "none" }, { title: "Christmas", value: "christmas" }], layout: "radio", direction: "horizontal" },
      initialValue: "none",
    }),

    { ...line("doorEyebrow", "Small label above the heading", "For example: Welcome to.", 30), group: "door" },
    { ...line("doorHeading", "Heading", "For example: The House.", 30), group: "door" },
    { ...line("doorHeadingAccent", "Heading, second line", "Shown in aquamarine, for example: that Stott built.", 40), group: "door" },
    { ...line("doorIntro", "Introduction", "A sentence or two under the heading.", 240), group: "door" },
    { ...line("doorButton", "Button", "For example: Step inside.", 24), group: "door" },

    defineField({
      name: "hallTheme",
      title: "Hallway look",
      type: "string",
      group: "hallway",
      description: "Light matches the Training Hub. Dark carries on the night-time look of the front door. Changes show in the House within a minute or so of publishing.",
      options: { list: [{ title: "Light", value: "light" }, { title: "Dark", value: "dark" }], layout: "radio", direction: "horizontal" },
      initialValue: "light",
    }),
    { ...line("hallEyebrow", "Small label above the heading", "For example: Welcome home.", 30), group: "hallway" },
    defineField({
      name: "hallImage",
      title: "Person beside the rooms (optional)",
      type: "image",
      group: "hallway",
      description: "A cut-out photo of a person (on a clear background, PNG or WebP), shown rising out of a brand shape behind the doorways, as in the brand guidelines. Only shown on wider screens, and treated as decoration (screen readers skip it). Leave it empty to show no one.",
    }),
    { ...line("hallHeading", "Heading", "For example: Everything you need,", 40), group: "hallway" },
    { ...line("hallHeadingAccent", "Heading, second line", "Shown in teal, for example: under one roof.", 40), group: "hallway" },
    { ...line("hallIntro", "Introduction", "A sentence under the heading.", 200), group: "hallway" },
    { ...line("roomsEyebrow", "Rooms: small label", "For example: The rooms.", 30), group: "hallway" },
    { ...line("roomsHeading", "Rooms: heading", "For example: Where would you like to go?", 60), group: "hallway" },
    { ...line("extensionName", "Coming soon card: name", "The card for tools still to come, for example: The Extension.", 30), group: "hallway" },
    { ...line("extensionText", "Coming soon card: text", "For example: New tools move in here as soon as they're built.", 120), group: "hallway" },

    // The hallway is grouped into the main house and two wings. Each room's wing is chosen on the room.
    { ...optional("mainEyebrow", "Main house: small label", "For example: The main house.", 30), group: "wings" },
    { ...optional("mainHeading", "Main house: heading", "For example: For everyone.", 40), group: "wings" },
    { ...optional("mainText", "Main house: line", "Optional, a short line under the heading.", 100), group: "wings" },
    { ...optional("westEyebrow", "West Wing: small label", "For example: West Wing.", 30), group: "wings" },
    { ...optional("westHeading", "West Wing: heading", "For example: Client wing.", 40), group: "wings" },
    { ...optional("westText", "West Wing: line", "For example: Research, win and look after clients.", 100), group: "wings" },
    { ...optional("eastEyebrow", "East Wing: small label", "For example: East Wing.", 30), group: "wings" },
    { ...optional("eastHeading", "East Wing: heading", "For example: Candidate wing.", 40), group: "wings" },
    { ...optional("eastText", "East Wing: line", "For example: Market, compare and prepare candidates.", 100), group: "wings" },

    // May's card in the hallway. It only shows when May is switched on (an Anthropic key on the House's server).
    { ...line("mayRole", "May: subtitle", "Under her name, for example: Lives here. Knows every room.", 50), group: "may" },
    { ...line("mayGreeting", "May: greeting", "What she says first.", 240), group: "may" },
  ],
  preview: { prepare: () => ({ title: "House settings" }) },
});
