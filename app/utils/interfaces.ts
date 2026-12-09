export interface ImageCredit {
  author: string;
  license: string;
  source: string;
}

export interface Car {
  nid: number;
  title: string;
  field_description: string;
  field_car_type: string;
  field_capacity: number;
  field_steering: string;
  field_gasoline: string;
  field_image: string;
  field_image_credit?: ImageCredit;
  field_price: number;
  field_brand: string;
  field_favorite: boolean;
  field_popular: string;
}
