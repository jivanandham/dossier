import "server-only";

import { francetravail } from "@/lib/job-search/francetravail";
import { startups } from "@/lib/job-search/startups";
import { wttj } from "@/lib/job-search/wttj";

import type { PortalAdapter } from "./engine";

// Built-in portals whose searches run in code rather than on the engine
// (this fork): France Travail signs in with OAuth client credentials first,
// Welcome to the Jungle searches with a POST to Algolia, and the Startups
// screen's job boards are read from the database. Each still has a config in
// ./built-in, for Settings → Job search, its fields, countries and hosts.

export const CODE_ADAPTERS: ReadonlyMap<string, PortalAdapter> = new Map([francetravail, wttj, startups].map((adapter) => [adapter.id, adapter]));
