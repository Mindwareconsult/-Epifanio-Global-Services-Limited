export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category:
    | 'Membrane Systems'
    | 'Roofing & Decks'
    | 'Diagnostics & Repairs'
    | 'Preparation & Detailing';
  iconName: string;
  heroImage: string;
  heroImageAlt: string;
  isFeaturedCore?: boolean;
  benefits: string[];
  typicalApplications: string[];
  considerations: string[];
  relatedServiceIds: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export type ProjectStageLabel =
  | 'Site preparation'
  | 'Surface preparation'
  | 'Membrane application'
  | 'Roof-edge and parapet detailing'
  | 'Installation progress'
  | 'Completed work';

export interface ProjectStagePhoto {
  stage: ProjectStageLabel;
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Roofing & Waterproofing'
    | 'Flat & Concrete Roof Waterproofing'
    | 'Bituminous Membrane Installation'
    | 'Metal Roof Seam Waterproofing'
    | 'Industrial & Structural Curb Waterproofing'
    | 'Parapet & Terrace Waterproofing';
  propertyType: string;
  location?: string;
  locations?: string[];
  serviceSlug?: string;
  serviceName?: string;
  workStatus: 'Completed Work' | 'Installation Documented' | 'Installation & Completed Work';
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  galleryImages: string[];
  stages: ProjectStagePhoto[];
  summary: string;
  scope: string[];
  specifications: { [key: string]: string };
  groupingNote?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Flat & Concrete Roofs'
    | 'Metal Roof Waterproofing'
    | 'Industrial & Curb Waterproofing'
    | 'Parapet & Edge Detailing'
    | 'Materials & Preparation';
  stage: ProjectStageLabel;
  workStatus: 'Completed Work' | 'Installation Photograph' | 'Materials on Site';
  projectSlug?: string;
  projectTitle?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  coverImage: string;
  coverImageAlt: string;
  tags: string[];
  category: string;
  seoTitle: string;
  seoDescription: string;
  relatedServiceSlugs: string[];
}
