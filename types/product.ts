export type ProductType = {
  id: number;
  attributes: {
    serviceName: string;
    slug: string;
    description: string;
    active: boolean;
    isFeatured: boolean;
    municipality: string;
    price: number;
    images: {
      data: {
        id: number;
        attributes: {
          url: string;
        };
      }[];
    };
    category: {
      data: {
        attributes: {
          slug: string;
          categoryName: string;
        };
      };
    };
  };
};