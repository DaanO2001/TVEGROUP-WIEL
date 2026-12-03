export type CMSMedia = {
  id: string | number
  alt?: string | null
  url?: string | null
  width?: number | null
  height?: number | null
  mimeType?: string | null
  filename?: string | null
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
  backLabel: string
  backURL: string
  logo: CMSMedia | string | number
  descriptor: string
}

export type IntroBlock = CMSLink & {
  id?: string | null
  blockType: 'intro'
  enabled?: boolean | null
  eyebrow: string
  heading: string
  body: string
  image: CMSMedia | string | number
}

export type ExpertiseItem = CMSLink & {
  id?: string | null
  title: string
  compactTitle: string
  description: string
  image: CMSMedia | string | number
  accentColor: string
  accentColorPreset?: string | null
  objectPosition: string
}

export type ExpertiseBlock = {
  id?: string | null
  blockType: 'expertise'
  enabled?: boolean | null
  heading: string
  hint?: string | null
  initiallyActive?: number | null
  items?: ExpertiseItem[] | null
}

export type ProjectItem = CMSLink & {
  id?: string | null
  title: string
  image: CMSMedia | string | number
  visualStyle: 'cover' | 'deviceGreen' | 'deviceGold'
  interactionType?: 'modal' | 'link' | null
  modalContentType?: 'image' | 'video' | null
  modalImage?: CMSMedia | string | number | null
  modalVideo?: CMSMedia | string | number | null
}

export type ProjectsBlock = {
  id?: string | null
  blockType: 'projects'
  enabled?: boolean | null
  heading: string
  items?: ProjectItem[] | null
}

export type TextImageBlock = CMSLink & {
  id?: string | null
  blockType: 'textImage'
  enabled?: boolean | null
  eyebrow?: string | null
  heading: string
  body: string
  image: CMSMedia | string | number
  imageSide: 'left' | 'right'
}

export type HomepageBlock =
  | PresentationHeaderBlock
  | IntroBlock
  | ExpertiseBlock
  | ProjectsBlock
  | TextImageBlock

export type HomepageData = {
  layout?: HomepageBlock[] | null
}
