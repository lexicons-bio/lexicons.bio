import occurrenceJson from "../../../lexicons/bio/lexicons/temp/v0-2/occurrence.json";
import identificationJson from "../../../lexicons/bio/lexicons/temp/v0-2/identification.json";
import acceptanceJson from "../../../lexicons/bio/lexicons/temp/v0-2/acceptance.json";
import mediaJson from "../../../lexicons/bio/lexicons/temp/v0-2/media.json";
import remarkJson from "../../../lexicons/bio/lexicons/temp/v0-2/remark.json";

export interface LexiconDef {
  type: string;
  description?: string;
  key?: string;
  record?: LexiconObject;
  required?: string[];
  properties?: Record<string, LexiconProperty>;
}

export interface LexiconObject {
  type: string;
  description?: string;
  required?: string[];
  properties?: Record<string, LexiconProperty>;
}

export interface LexiconProperty {
  type: string;
  format?: string;
  description?: string;
  ref?: string;
  maxLength?: number;
  minimum?: number;
  maximum?: number;
  default?: string | number | boolean;
  knownValues?: string[];
  items?: LexiconProperty;
  accept?: string[];
  maxSize?: number;
  required?: boolean;
  def?: string;
}

export interface Lexicon {
  lexicon: number;
  id: string;
  defs: Record<string, LexiconDef>;
}

export interface ModelConfig {
  name: string;
  slug: string;
  lexicon: Lexicon;
  classes: string[];
  description: string;
  shortExample: string;
  fullExample: string;
}

export const MODELS: ModelConfig[] = [
  {
    name: "Occurrence",
    slug: "occurrence",
    lexicon: occurrenceJson as unknown as Lexicon,
    classes: ["Event", "Occurrence"],
    description:
      "A biodiversity observation — an organism at a place and time.",
    shortExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.occurrence",
        eventDate: "2024-06-12T08:45:00Z",
        decimalLatitude: "37.8716",
        decimalLongitude: "-122.2727",
      },
      null,
      2
    ),
    fullExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.occurrence",
        eventDate: "2024-06-12T08:45:00Z",
        decimalLatitude: "37.8716",
        decimalLongitude: "-122.2727",
        coordinateUncertaintyInMeters: 15,
        occurrenceRemarksRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.remark/3k...",
        externalRecords: [
          {
            uri: "https://www.inaturalist.org/observations/123456789",
            service: "inaturalist",
          },
        ],
        mediaRefs: [
          {
            uri: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.media/3k...",
            cid: "bafyrei...",
          },
        ],
      },
      null,
      2
    ),
  },
  {
    name: "Media",
    slug: "media",
    lexicon: mediaJson as unknown as Lexicon,
    classes: ["Media"],
    description:
      "An image associated with an observation, with alt text and license.",
    shortExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.media",
        image: {
          $type: "blob",
          ref: { $link: "bafyrei..." },
          mimeType: "image/jpeg",
          size: 204800,
        },
        alt: "California Scrub-Jay perched on oak branch",
        license: "https://creativecommons.org/licenses/by/4.0/",
      },
      null,
      2
    ),
    fullExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.media",
        image: {
          $type: "blob",
          ref: { $link: "bafyrei..." },
          mimeType: "image/jpeg",
          size: 204800,
        },
        alt: "California Scrub-Jay perched on oak branch",
        aspectRatio: { width: 4032, height: 3024 },
        license: "https://creativecommons.org/licenses/by/4.0/",
      },
      null,
      2
    ),
  },
  {
    name: "Identification",
    slug: "identification",
    lexicon: identificationJson as unknown as Lexicon,
    classes: ["Identification"],
    description: "A taxonomic determination for an observation.",
    shortExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.identification",
        occurrenceRef: {
          uri: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.occurrence/3k...",
          cid: "bafyrei...",
        },
        scientificName: "Aphelocoma californica",
        taxonRank: "species",
      },
      null,
      2
    ),
    fullExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.identification",
        occurrenceRef: {
          uri: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.occurrence/3k...",
          cid: "bafyrei...",
        },
        scientificName: "Aphelocoma californica (Vigors, 1839)",
        taxonRank: "species",
        taxonID: "https://www.gbif.org/species/2880791",
        identificationRemarksRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.remark/3k...",
      },
      null,
      2
    ),
  },
  {
    name: "Acceptance",
    slug: "acceptance",
    lexicon: acceptanceJson as unknown as Lexicon,
    classes: [],
    description:
      "The observation owner's acceptance of an identification, stored under the occurrence's record key.",
    shortExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.acceptance",
        occurrenceRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.occurrence/3k...",
        identificationRef: {
          uri: "at://did:plc:def456.../bio.lexicons.temp.v0-2.identification/3k...",
          cid: "bafyrei...",
        },
        scientificName: "Aphelocoma californica",
        createdAt: "2024-06-13T17:20:00Z",
      },
      null,
      2
    ),
    fullExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.acceptance",
        occurrenceRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.occurrence/3k...",
        identificationRef: {
          uri: "at://did:plc:def456.../bio.lexicons.temp.v0-2.identification/3k...",
          cid: "bafyrei...",
        },
        scientificName: "Aphelocoma californica (Vigors, 1839)",
        taxonRank: "species",
        kingdom: "Animalia",
        taxonID: "https://www.gbif.org/species/2880791",
        createdAt: "2024-06-13T17:20:00Z",
      },
      null,
      2
    ),
  },
  {
    name: "Remark",
    slug: "remark",
    lexicon: remarkJson as unknown as Lexicon,
    classes: [],
    description:
      "Free text filling a Darwin Core remarks term on another record, licensed on its own.",
    shortExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.remark",
        subjectRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.occurrence/3k...",
        dwcTerm: "occurrenceRemarks",
        body: "Heard calling from the same oak at dusk three nights running.",
      },
      null,
      2
    ),
    fullExample: JSON.stringify(
      {
        $type: "bio.lexicons.temp.v0-2.remark",
        subjectRef: "at://did:plc:abc123.../bio.lexicons.temp.v0-2.identification/3k...",
        dwcTerm: "identificationRemarks",
        body: "Blue head and wings, white eyebrow, gray-brown back — classic California Scrub-Jay",
        license: "https://creativecommons.org/licenses/by/4.0/",
      },
      null,
      2
    ),
  },
];

/** Lexicon field -> DwC term_localName (when names differ) */
export const FIELD_TO_DWC: Record<string, string> = {
  occurrenceRemarksRef: "occurrenceRemarks",
  eventRemarksRef: "eventRemarks",
  identificationRemarksRef: "identificationRemarks",
};

/** Fields that are AT Protocol infrastructure (no DwC mapping) */
export const ATPROTO_FIELDS = new Set([
  "occurrenceRef",
  "image",
  "alt",
  "aspectRatio",
  "width",
  "height",
  "identificationRef",
  "uri",
  "service",
]);

/** GBIF publishing requirements */
export const GBIF_REQUIRED = new Set([
  "occurrenceID",
  "scientificName",
  "eventDate",
]);

export const GBIF_RECOMMENDED = new Set([
  "taxonRank",
  "kingdom",
  "decimalLatitude",
  "decimalLongitude",
]);

/** Get properties and required set from a def body */
export function getDefProperties(
  def: LexiconDef
): { properties: Record<string, LexiconProperty>; required: Set<string> } {
  let props = def.properties ?? {};
  let required = new Set(def.required ?? []);
  if (Object.keys(props).length === 0 && def.record) {
    props = def.record.properties ?? {};
    required = new Set(def.record.required ?? []);
  }
  return { properties: props, required };
}

/** Get all properties flattened across all defs */
export function getFlatProperties(
  lexicon: Lexicon
): Record<string, LexiconProperty & { required: boolean; def: string }> {
  const result: Record<
    string,
    LexiconProperty & { required: boolean; def: string }
  > = {};
  for (const [defName, defBody] of Object.entries(lexicon.defs)) {
    const { properties, required } = getDefProperties(defBody);
    for (const [fieldName, fieldMeta] of Object.entries(properties)) {
      result[fieldName] = {
        ...fieldMeta,
        required: required.has(fieldName),
        def: defName,
      };
    }
  }
  return result;
}

/** Get a human-readable type label for a property */
export function typeLabel(prop: LexiconProperty): string {
  const t = prop.type ?? "";
  const fmt = prop.format ?? "";
  if (t === "ref") {
    const ref = prop.ref ?? "";
    if (ref.startsWith("#")) return ref;
    return ref.includes(".") ? ref.split(".").pop()! : "ref";
  }
  if (t === "array") {
    const items = prop.items;
    if (items) {
      const inner = items.type ?? "";
      if (inner === "ref") {
        const ref = items.ref ?? "";
        if (ref.startsWith("#")) return `${ref}[]`;
        return ref.includes(".") ? `${ref.split(".").pop()!}[]` : "ref[]";
      }
      return inner ? `${inner}[]` : "array";
    }
    return "array";
  }
  if (fmt) return fmt;
  return t;
}

/** Get a human-readable constraints label */
export function constraintsLabel(prop: LexiconProperty): string {
  const parts: string[] = [];
  if (prop.maxLength !== undefined) parts.push(`max ${prop.maxLength}`);
  if (prop.minimum !== undefined) parts.push(`min ${prop.minimum}`);
  if (prop.maximum !== undefined) parts.push(`max ${prop.maximum}`);
  if (prop.default !== undefined) parts.push(`default: ${prop.default}`);
  if (prop.knownValues) {
    if (prop.knownValues.length <= 4) {
      parts.push(prop.knownValues.join(" | "));
    } else {
      parts.push(`${prop.knownValues.length} values`);
    }
  }
  return parts.join(", ");
}
