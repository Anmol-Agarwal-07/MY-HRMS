export interface DocumentConfig {
  editableDocumentName: boolean;
  showNumber: boolean;
  numberLabel: string;
  showIssuedCountry: boolean;
  showIssuedDate: boolean;
  showExpiryDate: boolean;
}

export const DEFAULT_DOCUMENT_CONFIG: DocumentConfig = {
  editableDocumentName: false,
  showNumber: false,
  numberLabel: "Document Number",
  showIssuedCountry: false,
  showIssuedDate: false,
  showExpiryDate: false,
};

export const DOCUMENT_CONFIG: Record<string, Partial<DocumentConfig>> = {
  PAN_CARD: {
    showNumber: true,
    numberLabel: "PAN Number",
    showIssuedCountry: true,
    showIssuedDate: true,
    showExpiryDate: true,
  },

  AADHAAR_CARD: {
    showNumber: true,
    numberLabel: "Aadhaar Number",
    showIssuedCountry: true,
    showIssuedDate: true,
    showExpiryDate: true,
  },

  PASSPORT: {
    showNumber: true,
    numberLabel: "Passport Number",
    showIssuedCountry: true,
    showIssuedDate: true,
    showExpiryDate: true,
  },

  WORK_AUTHORIZATION: {
    showNumber: true,
    numberLabel: "Authorization Number",
    showIssuedCountry: true,
    showIssuedDate: true,
    showExpiryDate: true,
  },

  TAX_DOCUMENT: {
    showNumber: true,
    numberLabel: "Tax Identification Number",
    showIssuedCountry: true,
    showIssuedDate: true,
  },

  IDENTITY_PROOF: {
    showNumber: true,
    numberLabel: "Identity Number",
  },

  OTHER: {
    editableDocumentName: true,
    showNumber: true,
    numberLabel: "Document Number",
    showIssuedCountry: true,
    showIssuedDate: true,
    showExpiryDate: true,
  },
};

export const getDocumentConfig = (documentType: string): DocumentConfig => ({
  ...DEFAULT_DOCUMENT_CONFIG,
  ...(DOCUMENT_CONFIG[documentType] ?? {}),
});
