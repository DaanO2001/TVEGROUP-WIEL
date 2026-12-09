import type { SalesBlockData } from '@/components/sales/SalesBlock'

export type CMSMedia = {
  id: string | number
  alt?: string | null
  url?: string | null
  width?: number | null
  height?: number | null
  mimeType?: string | null
  filename?: string | null
  updatedAt?: string | null
}

export type CMSLink = {
  linkLabel?: string | null
  linkURL?: string | null
  openInNewTab?: boolean | null
}

export type PresentationHeaderBlock = {
  id?: string | null
  blockType: 'presentationHeader'
  enabled?: boolean | null
  backLabel?: string | null
  backURL?: string | null
  logo?: CMSMedia | string | number | null
  descriptor?: string | null
}

export type IntroBlock = CMSLink & {
  id?: string | null
  blockType: 'intro'
  enabled?: boolean | null
  eyebrow?: string | null
  heading?: string | null
  body?: string | null
  image?: CMSMedia | string | number | null
}

export type ExpertiseItem = CMSLink & {
  id?: string | null
  title?: string | null
  compactTitle?: string | null
  description?: string | null
  image?: CMSMedia | string | number | null
  accentColor?: string | null
  accentColorPreset?: string | null
  objectPosition?: string | null
}

export type ExpertiseBlock = {
  id?: string | null
  blockType: 'expertise'
  enabled?: boolean | null
  heading?: string | null
  initiallyActive?: number | null
  items?: ExpertiseItem[] | null
}

export type ProjectItem = CMSLink & {
  id?: string | null
  title?: string | null
  image?: CMSMedia | string | number | null
  visualStyle?: 'cover' | 'deviceGreen' | 'deviceGold' | null
  interactionType?: 'modal' | 'link' | null
  modalContentType?: 'image' | 'video' | null
  modalImage?: CMSMedia | string | number | null
  modalVideo?: CMSMedia | string | number | null
}

export type ProjectsBlock = {
  id?: string | null
  blockType: 'projects'
  enabled?: boolean | null
  heading?: string | null
  items?: ProjectItem[] | null
}

export type TextImageBlock = CMSLink & {
  id?: string | null
  blockType: 'textImage'
  enabled?: boolean | null
  eyebrow?: string | null
  heading?: string | null
  body?: string | null
  image?: CMSMedia | string | number | null
  imageSide?: 'left' | 'right' | null
}

export type HomepageBlock =
  | PresentationHeaderBlock
  | IntroBlock
  | ExpertiseBlock
  | ProjectsBlock
  | TextImageBlock
  | SalesBlockData

export type HomepageData = {
  layout?: HomepageBlock[] | null
}
