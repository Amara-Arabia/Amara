export type CategoryCode = 'LD' | 'SC' | 'PR' | 'CT' | 'KY' | 'ST' | 'KO' | 'EX' | 'RP' | 'CM'

export type Category = {
  code: CategoryCode
  name: string
  description: string
}

export const categories: Category[] = [
  { code: 'LD', name: 'Lead/Discovery', description: 'Lead generation and qualification documents' },
  { code: 'SC', name: 'Scoping', description: 'Scoping and requirements definition documents' },
  { code: 'PR', name: 'Proposal', description: 'Proposal development documents' },
  { code: 'CT', name: 'Contracting', description: 'Contracting and agreement documents' },
  { code: 'KY', name: 'KYC/Compliance', description: 'KYC and compliance documents' },
  { code: 'ST', name: 'Setup/Internal', description: 'Internal setup and configuration documents' },
  { code: 'KO', name: 'Kickoff', description: 'Kickoff and project launch documents' },
  { code: 'EX', name: 'Execution', description: 'Execution and operational documents' },
  { code: 'RP', name: 'Reporting', description: 'Reporting and management documents' },
  { code: 'CM', name: 'Completion/Renewal', description: 'Completion, renewal and scale-up documents' },
]

export function getCategoryByCode(code: string): Category | undefined {
  return categories.find((cat) => cat.code === code)
}

export function getCategoryName(code: string): string {
  return getCategoryByCode(code)?.name || code
}

