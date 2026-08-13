export const QUERY_CATEGORIES = [
  'Allergen Information',
  'Certificate / Compliance',
  'Ingredient Safety',
  'Product Specification',
  'Other',
]

export const PRIORITIES = ['Low', 'Medium', 'High']

export const STATUS_OPTIONS = ['All', 'Pending', 'In Progress', 'Resolved', 'Urgent']

export const initialSuppliers = [
  {
    id: 'sup-001',
    name: 'GreenHarvest Organics',
    category: 'Organic Produce',
    lastQuery: 'Peanut cross-contamination policy',
    status: 'In Progress',
    lastUpdated: '2026-08-11T14:30:00',
    queryId: 'QRY-1042',
  },
  {
    id: 'sup-002',
    name: 'Pacific Spice Co.',
    category: 'Spices & Seasonings',
    lastQuery: 'Halal certification renewal',
    status: 'Urgent',
    lastUpdated: '2026-08-12T09:15:00',
    queryId: 'QRY-1045',
  },
  {
    id: 'sup-003',
    name: 'DairyPure Ingredients',
    category: 'Dairy & Emulsifiers',
    lastQuery: 'Lactose-free claim verification',
    status: 'Resolved',
    lastUpdated: '2026-08-08T16:45:00',
    queryId: 'QRY-1031',
  },
  {
    id: 'sup-004',
    name: 'NutriBlend Flours',
    category: 'Flour & Grains',
    lastQuery: 'Gluten-free audit report',
    status: 'Pending',
    lastUpdated: '2026-08-13T08:00:00',
    queryId: 'QRY-1048',
  },
  {
    id: 'sup-005',
    name: 'Coastal Seafood Ltd.',
    category: 'Seafood',
    lastQuery: 'Mercury testing documentation',
    status: 'In Progress',
    lastUpdated: '2026-08-10T11:20:00',
    queryId: 'QRY-1039',
  },
  {
    id: 'sup-006',
    name: 'SweetPure Sugars',
    category: 'Sweeteners',
    lastQuery: 'Non-GMO declaration',
    status: 'Resolved',
    lastUpdated: '2026-08-05T10:00:00',
    queryId: 'QRY-1022',
  },
  {
    id: 'sup-007',
    name: 'VitalProteins Inc.',
    category: 'Protein Powders',
    lastQuery: 'Heavy metal test results',
    status: 'Urgent',
    lastUpdated: '2026-08-12T17:30:00',
    queryId: 'QRY-1046',
  },
  {
    id: 'sup-008',
    name: 'FreshPack Produce',
    category: 'Fresh Vegetables',
    lastQuery: 'Pesticide residue limits',
    status: 'Pending',
    lastUpdated: '2026-08-13T07:45:00',
    queryId: 'QRY-1049',
  },
]

export const initialQueries = {
  'QRY-1042': {
    id: 'QRY-1042',
    supplierId: 'sup-001',
    supplierName: 'GreenHarvest Organics',
    subject: 'Peanut cross-contamination policy',
    category: 'Allergen Information',
    priority: 'High',
    status: 'In Progress',
    description:
      'Please provide your current allergen control plan, specifically detailing peanut cross-contamination prevention measures at your processing facility.',
    createdAt: '2026-08-09T10:00:00',
    lastUpdated: '2026-08-11T14:30:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-09T10:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-08-10T09:30:00', completed: true },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
  'QRY-1045': {
    id: 'QRY-1045',
    supplierId: 'sup-002',
    supplierName: 'Pacific Spice Co.',
    subject: 'Halal certification renewal',
    category: 'Certificate / Compliance',
    priority: 'High',
    status: 'Urgent',
    description:
      'Your Halal certificate on file expires on August 20, 2026. Please submit the renewed certificate or confirm renewal timeline.',
    createdAt: '2026-08-11T08:00:00',
    lastUpdated: '2026-08-12T09:15:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-11T08:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-08-11T14:00:00', completed: true },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
  'QRY-1031': {
    id: 'QRY-1031',
    supplierId: 'sup-003',
    supplierName: 'DairyPure Ingredients',
    subject: 'Lactose-free claim verification',
    category: 'Ingredient Safety',
    priority: 'Medium',
    status: 'Resolved',
    description:
      'We need lab test results supporting the lactose-free claim for SKU DP-4421 used in our yogurt line.',
    createdAt: '2026-08-01T11:00:00',
    lastUpdated: '2026-08-08T16:45:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-01T11:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-08-03T10:00:00', completed: true },
      { step: 'Response Received', date: '2026-08-07T15:30:00', completed: true },
      { step: 'Resolved', date: '2026-08-08T16:45:00', completed: true },
    ],
    supplierResponse:
      'Attached lab report LR-2026-0789 confirms lactose content below 0.01g/100g, meeting lactose-free threshold. Certificate of analysis included.',
  },
  'QRY-1048': {
    id: 'QRY-1048',
    supplierId: 'sup-004',
    supplierName: 'NutriBlend Flours',
    subject: 'Gluten-free audit report',
    category: 'Certificate / Compliance',
    priority: 'Medium',
    status: 'Pending',
    description:
      'Please share your most recent third-party gluten-free audit report for facility NB-03.',
    createdAt: '2026-08-13T08:00:00',
    lastUpdated: '2026-08-13T08:00:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-13T08:00:00', completed: true },
      { step: 'Supplier Reviewing', date: null, completed: false },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
  'QRY-1039': {
    id: 'QRY-1039',
    supplierId: 'sup-005',
    supplierName: 'Coastal Seafood Ltd.',
    subject: 'Mercury testing documentation',
    category: 'Ingredient Safety',
    priority: 'High',
    status: 'In Progress',
    description:
      'Provide mercury testing results for tuna batch CS-2026-044 delivered on July 28.',
    createdAt: '2026-08-08T09:00:00',
    lastUpdated: '2026-08-10T11:20:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-08T09:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-08-09T13:00:00', completed: true },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
  'QRY-1022': {
    id: 'QRY-1022',
    supplierId: 'sup-006',
    supplierName: 'SweetPure Sugars',
    subject: 'Non-GMO declaration',
    category: 'Product Specification',
    priority: 'Low',
    status: 'Resolved',
    description: 'Confirm Non-GMO status and provide supporting documentation for cane sugar SP-100.',
    createdAt: '2026-07-28T10:00:00',
    lastUpdated: '2026-08-05T10:00:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-07-28T10:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-07-30T11:00:00', completed: true },
      { step: 'Response Received', date: '2026-08-04T09:00:00', completed: true },
      { step: 'Resolved', date: '2026-08-05T10:00:00', completed: true },
    ],
    supplierResponse:
      'Non-GMO Project Verified certificate attached. All cane sugar from SP-100 line is sourced from verified non-GMO suppliers.',
  },
  'QRY-1046': {
    id: 'QRY-1046',
    supplierId: 'sup-007',
    supplierName: 'VitalProteins Inc.',
    subject: 'Heavy metal test results',
    category: 'Ingredient Safety',
    priority: 'High',
    status: 'Urgent',
    description:
      'Urgent: Provide heavy metal test results (lead, cadmium, arsenic) for whey protein batch VP-8821.',
    createdAt: '2026-08-10T14:00:00',
    lastUpdated: '2026-08-12T17:30:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-10T14:00:00', completed: true },
      { step: 'Supplier Reviewing', date: '2026-08-11T10:00:00', completed: true },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
  'QRY-1049': {
    id: 'QRY-1049',
    supplierId: 'sup-008',
    supplierName: 'FreshPack Produce',
    subject: 'Pesticide residue limits',
    category: 'Ingredient Safety',
    priority: 'Medium',
    status: 'Pending',
    description:
      'Share pesticide residue test reports for spinach lot FP-7726 supplied last week.',
    createdAt: '2026-08-13T07:45:00',
    lastUpdated: '2026-08-13T07:45:00',
    timeline: [
      { step: 'Query Submitted', date: '2026-08-13T07:45:00', completed: true },
      { step: 'Supplier Reviewing', date: null, completed: false },
      { step: 'Response Received', date: null, completed: false },
      { step: 'Resolved', date: null, completed: false },
    ],
    supplierResponse: null,
  },
}

export function generateQueryId(existingQueries) {
  const nums = Object.keys(existingQueries)
    .map((id) => parseInt(id.replace('QRY-', ''), 10))
    .filter(Boolean)
  const next = Math.max(...nums, 1049) + 1
  return `QRY-${next}`
}
