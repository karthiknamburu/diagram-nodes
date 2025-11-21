export interface ItemType { id: string; name: string; value: number | string; }
export interface ExperienceType { id: string; name: string; items: ItemType[]; }
export interface CategoryType { id: string; name: string; experiences: ExperienceType[]; }
export interface DiagramData { categories: CategoryType[]; }
