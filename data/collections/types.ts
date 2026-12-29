export type BridalModel = {
  id: string;
  name: string;
  images: string[];
};

export type BridalBrand = {
  id: string;
  name: string;
  description: string;
  cover: string;
  models: BridalModel[];
};