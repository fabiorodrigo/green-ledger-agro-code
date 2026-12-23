/**
 * Public API adapter — pure mapping functions.
 *
 * The site (built in Lovable) was designed against a richer, differently-named
 * contract than the Green Ledger platform actually exposes. This module is the
 * single source of truth that translates the REAL platform responses into the
 * site's types (the field names the pages already read).
 *
 * Design rules:
 * - Pure functions only (no fetch). The hooks in `usePublicAPI.ts` (Task S2)
 *   call these after fetching. This keeps the mappers trivially unit-testable.
 * - Backlog fields (no data on the platform yet — see spec §9) are left
 *   `undefined`/`[]`. We NEVER invent values; the pages degrade gracefully.
 * - Field names returned here are the contract with the pages — do not rename.
 *
 * Spec: docs/specs/2026-06-13-public-api-adapter-design.md (§4 field maps,
 * §5 status map, §6 reshape).
 */

// ---------------------------------------------------------------------------
// Site types (moved verbatim from usePublicAPI.ts).
//
// Backlog fields the platform does not yet provide are relaxed to optional
// (strategy (a) from the plan) — cleaner than casting, and the pages already
// guard these with `?`/`??`. Fields the pages read remain present and named
// exactly as before.
// ---------------------------------------------------------------------------

export interface PublicProject {
  id: string;
  code: string;
  name: string;
  assetType: string;
  /** backlog — NBS/TBS classification not modelled on the platform yet */
  solutionType?: "NBS" | "TBS";
  scale?: string;
  /** backlog — rich sector taxonomy not modelled on the platform yet */
  sector?: string;
  afolouCategory?: string;
  status: string;
  country: string;
  locationDescription: string;
  /** backlog — total area not exposed by the platform yet */
  totalAreaHa?: number;
  estimatedReductions?: number;
  /** Credits actually issued for this project (numeric, from the platform). */
  creditsIssued?: number;
  creditingPeriodStart: string;
  creditingPeriodEnd: string;
  createdAt: string;
  organization: { id: string; name: string };
  methodology: { id: string; code: string; name: string; nameEn?: string };
}

export interface PublicProjectDocument {
  id: string;
  type: string;
  title: string;
  version: number;
  fileUrl?: string;
  signedFileUrl?: string;
  txHash?: string;
  createdAt: string;
}

export interface PublicProjectDetail extends PublicProject {
  methodologyVersion: string;
  coordinates?: { type: string; coordinates: [number, number] };
  startDate?: string;
  commitmentPeriodEnd?: string;
  landComplianceSeal?: string;
  sbceIntention?: boolean;
  biome?: string;
  crop?: string;
  geeType?: string;
  overviewPt?: string;
  overviewEn?: string;
  /** Project description (PT) — Overview fallback when overview is empty. */
  descriptionPt?: string;
  impact?: Array<{
    sdg: number;
    value?: string;
    unit?: string;
    indicator: string;
    baseline: string;
    frequency: string;
    methodology: string;
  }>;
  properties?: Array<{
    municipality: string;
    state: string;
    latitude?: number;
    longitude?: number;
  }>;
  /** backlog — platform detail does not include updatedAt today */
  updatedAt?: string;
  organization: {
    id: string;
    name: string;
    /** backlog — organization type not exposed publicly yet */
    type?: string;
    publicWebsite?: string;
    email?: string;
  };
  methodology: {
    id: string;
    code: string;
    name: string;
    nameEn?: string;
    /** backlog — methodology solutionType not exposed publicly yet */
    solutionType?: string;
    /** backlog — methodology sector not exposed publicly yet */
    sector?: string;
    activityType?: string;
  };
  members: Array<{
    id?: string;
    role: string;
    organization: { id: string; name: string };
  }>;
  validationEvent?: {
    completedAt?: string;
    glOpinion?: string;
    glReportUrl?: string;
  };
  verificationEvents: Array<{
    verificationNumber: number;
    monitoringPeriodStart: string;
    monitoringPeriodEnd: string;
    netIssuable?: number;
    vvbOpinion?: string;
    vvbReportUrl?: string;
    glDeclarationUrl?: string;
    completedAt?: string;
    verificationAssignment?: {
      vvbOrganization: { id: string; name: string };
    };
    issuances: Array<{
      vintageYear: number;
      issuedQuantity: number;
      txHash?: string;
    }>;
  }>;
  issuances: Array<{
    vintageYear: number;
    issuedQuantity: number;
    txHash?: string;
  }>;
  documents: PublicProjectDocument[];
  /**
   * Open/closed public consultation attached to this project, when one exists.
   * Metadata only — comment *content* is never returned (write-only endpoint);
   * `commentCount` is the sole activity signal. `null` when no consultation.
   */
  consultation?: {
    id: string;
    status: string;
    openDate?: string;
    closeDate?: string;
    title?: string;
    commentCount: number;
  } | null;
  /**
   * Certificates issued by the platform (validation/verification opinions and
   * blockchain-anchored certificates). Each is anchored in IPFS (`ipfsHash`)
   * and on-chain (`blockchainTxHash`) with a `sha256` content hash.
   */
  certificates: Array<{
    id: string;
    type: string;
    certificateNumber: string;
    issuedAt: string;
    ipfsHash?: string;
    blockchainTxHash?: string;
    sha256?: string;
  }>;
  /** DCP and other developer-submitted evidence visible per GL-DC.CER.001 — backlog */
  evidence: Array<{
    id: string;
    category: string;
    name: string;
    fileUrl: string;
    createdAt: string;
  }>;
  _count: { properties: number; issuances: number; assets: number };
}

export interface PublicMethodology {
  id: string;
  code: string;
  name: string;
  nameEn?: string;
  /** backlog — NBS/TBS classification not modelled on the platform yet */
  solutionType?: "NBS" | "TBS";
  /** backlog — single sector derived from sectors[] when the page needs it */
  sector?: string;
  /** sectors[] from the platform */
  sectors?: string[];
  activityType?: string;
  geeType?: string;
  assetType?: string;
  status: string;
  descriptionPt?: string;
  descriptionEn?: string;
  eligibilityPt?: string;
  eligibilityEn?: string;
  mrvPt?: string;
  mrvEn?: string;
  additionalityPt?: string;
  additionalityEn?: string;
  sdgGoals?: number[];
  createdAt: string;
  developerOrganization: { id: string; name: string };
  currentVersion?: {
    id?: string;
    versionNumber: string;
    revisionType?: string;
    publishedAt?: string;
  };
}

export interface PublicMethodologyDetail extends PublicMethodology {
  /** How to apply the methodology, as written on the platform. */
  applicationProcessPt?: string;
  /** The methodology's main document, served by the platform. */
  document?: { title: string; viewUrl: string; downloadUrl: string };
  boundaryPt?: string;
  boundaryEn?: string;
  qaqcPt?: string;
  qaqcEn?: string;
  safeguardsPt?: string;
  safeguardsEn?: string;
  licenseExpiresAt?: string;
  updatedAt?: string;
  developerOrganization: { id: string; name: string; type?: string };
  versions: Array<{
    id: string;
    versionNumber: string;
    revisionType: string;
    /** PUBLISHED, DEPRECATED or WITHDRAWN; absent from older platform builds. */
    status?: string;
    documentUrl?: string;
    documentUrlEn?: string;
    changeLog?: string;
    publishedAt?: string;
    createdAt: string;
  }>;
  consultations: Array<{
    id: string;
    startDate: string;
    endDate: string;
    status: string;
    glOpinion?: string;
    _count: { comments: number };
  }>;
  /**
   * Open/closed public consultation attached to this methodology, when one
   * exists. Metadata only — see `PublicProjectDetail.consultation`.
   */
  consultation?: {
    id: string;
    status: string;
    openDate?: string;
    closeDate?: string;
    title?: string;
    commentCount: number;
  } | null;
}

export interface PublicVvb {
  id: string;
  name: string;
  publicWebsite?: string;
  accreditationDate?: string;
  accreditedScales: string[];
  accreditedSectors: string[];
  accreditedActivityTypes: string[];
  accreditationStatus: string;
  /** backlog — assignment counts not exposed by the platform yet */
  _count?: { verificationAssignments: number };
}

export interface PublicStatistics {
  totalProjects: number;
  totalMethodologies: number;
  totalCreditsIssued: number;
  totalCreditsRetired: number;
  /** backlog — distinct organization count not exposed by the platform yet */
  totalOrganizations?: number;
}

/**
 * Public consultation (project validation / methodology public consultation).
 *
 * The platform exposes consultation metadata only — comment *content* is never
 * returned by the public API (comments are write-only via the submit endpoint).
 * `commentCount` is the only signal of activity.
 */
export interface PublicConsultation {
  id: string;
  /** PROJECT_VALIDATION | METHODOLOGY_CONSULTATION */
  type: string;
  title: string;
  description?: string;
  /** OPEN | CLOSED | RESPONSE_PUBLISHED */
  status: string;
  openDate?: string;
  closeDate?: string;
  commentCount: number;
  /** The project/methodology the consultation is attached to, when resolvable. */
  entity?: {
    kind: "project" | "methodology";
    id: string;
    code?: string;
    name?: string;
    /** Whether it has a public page to link to. */
    available: boolean;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ---------------------------------------------------------------------------
// Raw platform shapes (minimal — only the fields we read).
// ---------------------------------------------------------------------------

interface RawPaginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface RawOrgRef {
  _id?: string;
  id?: string;
  name?: string;
  organizationName?: string;
}

interface RawMethodologyRef {
  _id: string;
  code: string;
  name: string;
  version?: string;
  /** Sector taxonomy populated on the methodology ref (Task 1). */
  sectors?: string[];
}

// ---------------------------------------------------------------------------
// Status mapping (workflow state -> canonical site status). Spec §5.
// This is the ONLY place the workflow->canonical conversion happens.
// ---------------------------------------------------------------------------

const STATUS_MAP: Record<string, string> = {
  VALIDATION_PROJECT_LISTING: "LISTED",
  VALIDATION_PROJECT_VALIDATION: "IN_VALIDATION",
  VALIDATION_INTERNAL_VALIDATION: "IN_VALIDATION",
  VALIDATION_REGISTRY_UPDATE: "VALIDATED",
  ACTIVE: "IN_EXECUTION",
  KPI_MONITORING: "IN_MONITORING",
  VERIFICATION_REQUEST: "IN_VERIFICATION",
  VERIFICATION_ACCEPTANCE: "IN_VERIFICATION",
  VERIFICATION_VVB_SELECTION: "IN_VERIFICATION",
  VERIFICATION_EXTERNAL_REVIEW: "IN_VERIFICATION",
  VERIFICATION_PROJECT_VERIFICATION: "IN_VERIFICATION",
  VERIFICATION_STOCK_VERIFICATION: "IN_VERIFICATION",
  VERIFICATION_MINTING: "IN_VERIFICATION",
  // Credits have been issued and registered — canonical "active" registry state.
  VERIFICATION_REGISTRY_UPDATE: "ACTIVE",
  CONCLUDED: "FINALIZED",
  SUSPENDED: "SUSPENDED",
};

/** Translate a platform workflow state to the canonical site status. */
export function mapStatus(state: string): string {
  // Unknown states pass through unchanged so getStatusLabel's fallback still works.
  return STATUS_MAP[state] ?? state;
}

// ---------------------------------------------------------------------------
// Pagination reshape. Spec §3.
// ---------------------------------------------------------------------------

/** Wrap a flat platform `{data,total,page,limit,totalPages}` into `{data, meta}`. */
export function toPaginated<TIn, TOut>(
  raw: RawPaginated<TIn> | null | undefined,
  mapItem: (item: TIn) => TOut,
): PaginatedResponse<TOut> {
  return {
    data: (raw?.data ?? []).map(mapItem),
    meta: {
      total: raw?.total ?? 0,
      page: raw?.page ?? 1,
      limit: raw?.limit ?? 0,
      totalPages: raw?.totalPages ?? 0,
    },
  };
}

// ---------------------------------------------------------------------------
// Shared helpers.
// ---------------------------------------------------------------------------

/** Normalize a platform org/developer reference to `{ id, name }`. */
function mapOrg(ref: RawOrgRef | null | undefined): { id: string; name: string } {
  if (!ref) return { id: "", name: "" };
  return {
    id: ref._id ?? ref.id ?? "",
    name: ref.organizationName ?? ref.name ?? "",
  };
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

// ---------------------------------------------------------------------------
// Project (list). Spec §4.1.
// ---------------------------------------------------------------------------

export function mapProject(raw: Record<string, unknown>): PublicProject {
  const r = raw as {
    _id: string;
    code?: string;
    name?: string;
    type?: string;
    status?: string;
    country?: string;
    location?: string;
    creditingPeriodStart?: string;
    creditingPeriodEnd?: string;
    createdAt?: string;
    developer?: RawOrgRef;
    methodology?: RawMethodologyRef | null;
    creditsIssued?: number;
  };
  return {
    id: r._id,
    code: r.code ?? "",
    name: r.name ?? "",
    assetType: r.type ?? "",
    // backlog fields (spec §4.1 / §9) — never invented:
    solutionType: undefined,
    scale: undefined,
    // Sector is derived from the populated methodology's sector taxonomy (Task 1);
    // the first sector is the primary classification shown in the registry table.
    sector: r.methodology?.sectors?.[0],
    afolouCategory: undefined,
    status: r.status ? mapStatus(r.status) : "",
    country: r.country ?? "",
    locationDescription: r.location ?? "",
    totalAreaHa: undefined,
    // estimatedReductions remains a backlog field (a different concept from issued
    // credits) — never invented. creditsIssued carries the real platform value.
    estimatedReductions: undefined,
    creditsIssued: typeof r.creditsIssued === "number" ? r.creditsIssued : undefined,
    creditingPeriodStart: r.creditingPeriodStart ?? "",
    creditingPeriodEnd: r.creditingPeriodEnd ?? "",
    createdAt: r.createdAt ?? "",
    organization: mapOrg(r.developer),
    methodology: r.methodology
      ? { id: r.methodology._id, code: r.methodology.code, name: r.methodology.name }
      : { id: "", code: "", name: "" },
  };
}

// ---------------------------------------------------------------------------
// Project (detail). Spec §4.2 + reshape §6.
// ---------------------------------------------------------------------------

interface RawProperty {
  municipality?: string;
  state?: string;
  latitude?: number;
  longitude?: number;
}

interface RawValidationEvent {
  opinion?: string;
  completedAt?: string;
  reportDocumentId?: string;
}

interface RawVerificationEvent {
  roundNumber?: number;
  monitoringPeriodStart?: string;
  monitoringPeriodEnd?: string;
  netIssuable?: number;
  vvbOpinion?: string;
  vvbReportUrl?: string;
  glDeclarationUrl?: string;
  completedAt?: string;
  verificationAssignment?: { vvb?: RawOrgRef };
}

interface RawIssuance {
  vintageYear?: number;
  issuedQuantity?: number;
  mintTxHash?: string;
}

interface RawDocument {
  _id?: string;
  id?: string;
  type?: string;
  originalName?: string;
  title?: string;
  version?: number;
  fileUrl?: string;
  signedFileUrl?: string;
  txHash?: string;
  ipfsHash?: string;
  createdAt?: string;
}

interface RawMember {
  _id?: string;
  id?: string;
  role?: string;
  organization?: RawOrgRef;
}

interface RawCertificate {
  _id?: string;
  id?: string;
  type?: string;
  certificateNumber?: string;
  issuedAt?: string;
  ipfsHash?: string;
  blockchainTxHash?: string;
  sha256?: string;
}

function mapCertificate(c: RawCertificate): PublicProjectDetail["certificates"][number] {
  return {
    id: c._id ?? c.id ?? "",
    type: c.type ?? "",
    certificateNumber: c.certificateNumber ?? "",
    issuedAt: c.issuedAt ?? "",
    ipfsHash: c.ipfsHash,
    blockchainTxHash: c.blockchainTxHash,
    sha256: c.sha256,
  };
}

/**
 * Embedded consultation summary returned inline on project/methodology detail
 * (C5). Comment content is never present — only `commentCount`.
 */
interface RawEmbeddedConsultation {
  id?: string;
  _id?: string;
  status?: string;
  openDate?: string;
  closeDate?: string;
  title?: string;
  commentCount?: number;
}

/** Map an inline detail consultation, or `null` when the entity has none. */
function mapEmbeddedConsultation(
  raw: RawEmbeddedConsultation | null | undefined,
): PublicProjectDetail["consultation"] {
  if (!raw) return null;
  return {
    id: raw.id ?? raw._id ?? "",
    status: raw.status ?? "",
    openDate: raw.openDate,
    closeDate: raw.closeDate,
    title: raw.title,
    commentCount: raw.commentCount ?? 0,
  };
}

/** Public IPFS gateway used to build download links from a pinned CID. */
const IPFS_GATEWAY = "https://ipfs.io/ipfs/";

function mapDocument(d: RawDocument): PublicProjectDocument {
  return {
    id: d._id ?? d.id ?? "",
    type: d.type ?? "",
    // Platform stores the human-readable file name under `originalName`.
    title: d.title ?? d.originalName ?? "",
    version: d.version ?? 1,
    // The public API exposes pinned documents via `ipfsHash` (never a disk path);
    // build the download link from it. Falls back to an explicit fileUrl if present.
    fileUrl: d.fileUrl ?? (d.ipfsHash ? `${IPFS_GATEWAY}${d.ipfsHash}` : undefined),
    signedFileUrl: d.signedFileUrl,
    txHash: d.txHash,
    createdAt: d.createdAt ?? "",
  };
}

function mapTopIssuance(i: RawIssuance): PublicProjectDetail["issuances"][number] {
  return {
    vintageYear: i.vintageYear ?? 0,
    issuedQuantity: i.issuedQuantity ?? 0,
    // Reshape §4.2: site reads `txHash`; platform exposes `mintTxHash`.
    txHash: i.mintTxHash,
  };
}

function mapVerificationEvent(
  e: RawVerificationEvent,
): PublicProjectDetail["verificationEvents"][number] {
  const vvb = e.verificationAssignment?.vvb;
  return {
    // Reshape §6: site reads `verificationNumber`; platform exposes `roundNumber`.
    verificationNumber: e.roundNumber ?? 0,
    monitoringPeriodStart: e.monitoringPeriodStart ?? "",
    monitoringPeriodEnd: e.monitoringPeriodEnd ?? "",
    netIssuable: e.netIssuable,
    vvbOpinion: e.vvbOpinion,
    vvbReportUrl: e.vvbReportUrl,
    glDeclarationUrl: e.glDeclarationUrl,
    completedAt: e.completedAt,
    verificationAssignment: vvb ? { vvbOrganization: mapOrg(vvb) } : undefined,
    // Reshape §6 decision: avoid fragile per-round correlation. The platform
    // exposes issuances only at the top level, so each event gets `[]` and the
    // detail page uses the top-level `issuances[]` for the emissions block.
    issuances: [],
  };
}

export function mapProjectDetail(raw: Record<string, unknown>): PublicProjectDetail {
  const base = mapProject(raw);
  const r = raw as {
    overview?: string;
    biome?: string;
    cadTrustUrl?: string;
    methodology?: RawMethodologyRef | null;
    description?: string;
    properties?: RawProperty[];
    validationEvent?: RawValidationEvent | null;
    verificationEvents?: RawVerificationEvent[];
    issuances?: RawIssuance[];
    documents?: RawDocument[];
    certificates?: RawCertificate[];
    members?: RawMember[];
    consultation?: RawEmbeddedConsultation | null;
    _count?: { properties?: number; issuances?: number; assets?: number };
  };

  const properties = (r.properties ?? []).map((p) => ({
    municipality: p.municipality ?? "",
    state: p.state ?? "",
    latitude: p.latitude,
    longitude: p.longitude,
  }));

  const firstProp = r.properties?.[0];
  const coordinates =
    firstProp && typeof firstProp.longitude === "number" && typeof firstProp.latitude === "number"
      ? { type: "Point", coordinates: [firstProp.longitude, firstProp.latitude] as [number, number] }
      : undefined;

  const validationEvent = r.validationEvent
    ? {
        completedAt: r.validationEvent.completedAt,
        // Reshape §6: site reads `glOpinion`; platform exposes `opinion`.
        glOpinion: r.validationEvent.opinion,
        // Only `reportDocumentId` exists (no public URL) — backlog.
        glReportUrl: undefined,
      }
    : undefined;

  return {
    ...base,
    methodologyVersion: r.methodology?.version ?? "",
    coordinates,
    landComplianceSeal: asString(r.cadTrustUrl) || undefined,
    biome: r.biome,
    // backlog detail fields (spec §4.2 / §9) — never invented:
    startDate: undefined,
    commitmentPeriodEnd: undefined,
    sbceIntention: undefined,
    crop: undefined,
    geeType: undefined,
    overviewPt: r.overview,
    overviewEn: undefined,
    descriptionPt: r.description,
    impact: undefined,
    properties,
    updatedAt: undefined,
    organization: {
      ...base.organization,
      type: undefined,
      publicWebsite: undefined,
      email: undefined,
    },
    methodology: {
      ...base.methodology,
      nameEn: undefined,
      solutionType: undefined,
      sector: undefined,
      activityType: undefined,
    },
    members: (r.members ?? []).map((m) => ({
      id: m._id ?? m.id,
      role: m.role ?? "",
      organization: mapOrg(m.organization),
    })),
    validationEvent,
    verificationEvents: (r.verificationEvents ?? []).map(mapVerificationEvent),
    issuances: (r.issuances ?? []).map(mapTopIssuance),
    documents: (r.documents ?? []).map(mapDocument),
    certificates: (r.certificates ?? []).map(mapCertificate),
    consultation: mapEmbeddedConsultation(r.consultation),
    evidence: [], // backlog (spec §9)
    _count: {
      properties: r._count?.properties ?? properties.length,
      issuances: r._count?.issuances ?? (r.issuances?.length ?? 0),
      assets: r._count?.assets ?? 0,
    },
  };
}

// ---------------------------------------------------------------------------
// Methodology. Spec §4.3.
// ---------------------------------------------------------------------------

export function mapMethodology(raw: Record<string, unknown>): PublicMethodology {
  const r = raw as {
    _id: string;
    code?: string;
    name?: string;
    status?: string;
    description?: string;
    sectors?: string[];
    version?: string;
    createdAt?: string;
    developer?: RawOrgRef;
  };
  return {
    id: r._id,
    code: r.code ?? "",
    name: r.name ?? "",
    nameEn: undefined,
    // backlog (spec §4.3 / §9):
    solutionType: undefined,
    sector: r.sectors?.[0],
    sectors: r.sectors ?? [],
    activityType: undefined,
    geeType: undefined,
    assetType: undefined,
    status: r.status ?? "",
    descriptionPt: r.description,
    descriptionEn: undefined,
    sdgGoals: undefined,
    createdAt: r.createdAt ?? "",
    developerOrganization: mapOrg(r.developer),
    currentVersion: r.version ? { versionNumber: r.version } : undefined,
  };
}

export function mapMethodologyDetail(
  raw: Record<string, unknown>,
  apiBase: string,
): PublicMethodologyDetail {
  const base = mapMethodology(raw);
  const r = raw as {
    developer?: RawOrgRef;
    consultation?: RawEmbeddedConsultation | null;
    applicability?: string;
    applicationProcess?: string;
    documents?: Array<{ _id: string; originalName?: string }>;
    versions?: Array<{
      _id: string;
      version?: string;
      status?: string;
      publishedAt?: string;
      documentId?: string | null;
    }>;
  };
  const fileUrl = (id: string) => `${apiBase}/public/documents/${id}/file`;
  const main = r.documents?.[0];
  return {
    ...base,
    eligibilityPt: r.applicability,
    applicationProcessPt: r.applicationProcess,
    document: main && {
      title: main.originalName ?? "",
      viewUrl: fileUrl(main._id),
      downloadUrl: `${fileUrl(main._id)}?download=1`,
    },
    updatedAt: undefined,
    developerOrganization: { ...mapOrg(r.developer), type: undefined },
    consultation: mapEmbeddedConsultation(r.consultation),
    // Oldest first, as the platform returns them; the page shows the newest on top.
    versions: (r.versions ?? []).map((v) => ({
      id: v._id,
      versionNumber: v.version ?? "",
      revisionType: "",
      status: v.status,
      documentUrl: v.documentId ? fileUrl(v.documentId) : undefined,
      publishedAt: v.publishedAt,
      createdAt: "",
    })),
    // backlog collections (spec §4.3 / §9):
    consultations: [],
  };
}

/**
 * Badge of a version in the methodology's history. Only a PUBLISHED version is
 * current; without a status (older platform builds) the newest one is.
 */
export function versionBadge(
  status: string | undefined,
  isNewest: boolean,
): "current" | "deprecated" | "withdrawn" | null {
  if (status === "PUBLISHED") return "current";
  if (status === "DEPRECATED") return "deprecated";
  if (status === "WITHDRAWN") return "withdrawn";
  return !status && isNewest ? "current" : null;
}

// ---------------------------------------------------------------------------
// VVB. Spec §4.4.
// ---------------------------------------------------------------------------

export function mapVvb(raw: Record<string, unknown>): PublicVvb {
  const r = raw as {
    _id?: string;
    id?: string;
    organizationName?: string;
    name?: string;
    status?: string;
  };
  return {
    id: r._id ?? r.id ?? "",
    name: r.organizationName ?? r.name ?? "",
    accreditationStatus: r.status ?? "",
    // backlog (spec §4.4 / §9):
    publicWebsite: undefined,
    accreditationDate: undefined,
    accreditedScales: [],
    accreditedSectors: [],
    accreditedActivityTypes: [],
    _count: undefined,
  };
}

// ---------------------------------------------------------------------------
// Statistics. Spec §4.5.
// ---------------------------------------------------------------------------

export function mapStatistics(raw: Record<string, unknown>): PublicStatistics {
  const r = raw as {
    totalProjects?: number;
    methodologyCount?: number;
    totalVcuIssued?: number;
    totalVcsuIssued?: number;
    totalRetired?: number;
    organizationCount?: number;
  };
  return {
    totalProjects: r.totalProjects ?? 0,
    totalMethodologies: r.methodologyCount ?? 0,
    totalCreditsIssued: (r.totalVcuIssued ?? 0) + (r.totalVcsuIssued ?? 0),
    totalCreditsRetired: r.totalRetired ?? 0,
    // Distinct active organization count (Task 1); undefined when the platform omits it.
    totalOrganizations: typeof r.organizationCount === "number" ? r.organizationCount : undefined,
  };
}

// ---------------------------------------------------------------------------
// Consultation. Public consultations contract (C3).
// ---------------------------------------------------------------------------

interface RawConsultationEntity {
  kind?: "project" | "methodology";
  id?: string;
  code?: string;
  name?: string;
  available?: boolean;
}

export function mapConsultation(raw: Record<string, unknown>): PublicConsultation {
  const r = raw as {
    _id?: string;
    id?: string;
    type?: string;
    title?: string;
    description?: string;
    status?: string;
    openDate?: string;
    closeDate?: string;
    commentCount?: number;
    entity?: RawConsultationEntity | null;
  };
  // Entity is passed through only when the platform resolved it (project /
  // methodology may be deleted or hidden) — never fabricated.
  const entity =
    r.entity && r.entity.kind && r.entity.id
      ? {
          kind: r.entity.kind,
          id: r.entity.id,
          code: r.entity.code,
          name: r.entity.name,
          available: r.entity.available !== false,
        }
      : undefined;

  return {
    id: r._id ?? r.id ?? "",
    type: r.type ?? "",
    title: r.title ?? "",
    description: r.description,
    status: r.status ?? "",
    openDate: r.openDate,
    closeDate: r.closeDate,
    commentCount: r.commentCount ?? 0,
    entity,
  };
}
