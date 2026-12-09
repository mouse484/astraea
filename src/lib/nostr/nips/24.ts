import * as z from 'zod'
import { ImageURISchema, URLSchema } from '../schemas/common'

const StringBooleanCodec = z.codec(
  z.enum(['true', 'false']),
  z.boolean(),
  {
    decode: s => s === 'true',
    encode: b => b ? 'true' : 'false',
  },
)

export const MetadataExtraFieldsSchema = z.object({
  display_name: z.string().trim(),
  website: URLSchema,
  banner: ImageURISchema,
  bot: z.union([
    z.boolean(),
    StringBooleanCodec,
  ]),
  birthday: z.object({
    year: z.number(),
    month: z.number(),
    day: z.number(),
  }).partial().optional(),
  /**
   * @deprecated use `display_name` instead
   */
  // eslint-disable-next-line ts/no-deprecated -- Parse legacy NIP-24 metadata.
  displayName: z.string().trim().optional(),
  /**
   * @deprecated use `name` instead
   */
  // eslint-disable-next-line ts/no-deprecated -- Parse legacy NIP-24 metadata.
  username: z.string().trim().optional(),
})
