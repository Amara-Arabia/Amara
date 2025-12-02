import type { SchemaTypeDefinition } from 'sanity'

import { authorType } from './types/author'
import { blockContentType } from './types/block-content'
import { categoryType } from './types/category'
import { postType } from './types/post'
import { proposalType } from './types/proposal'
import { resourceType } from './types/resource'
import { riskItemType } from './types/objects/risk-item'
import { riskRegisterType } from './types/objects/risk-register'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    authorType,
    resourceType,
    riskItemType,
    riskRegisterType,
    proposalType,
  ],
}
