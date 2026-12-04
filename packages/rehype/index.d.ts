/// <reference types="rehype-parse" />
/// <reference types="rehype-stringify" />

import type {Root} from 'hast'
import type {Processor} from 'unified'

/**
 * Create a new unified processor that already uses `rehype-parse` and
 * `rehype-stringify`.
 *
 * You can add more plugins with `use`.
 * See `unified` for more information.
 */
export const rehype: Processor<Root, undefined, undefined, Root, string>
