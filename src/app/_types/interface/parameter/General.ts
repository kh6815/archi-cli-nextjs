'use client';
export interface IBanner {
  banner_id: number;
  title: string;
  file_name: string;
  link: string;
  create_at: string;
  index: number;
}

export interface IPopUp {
  popup_id: number;
  title: string;
  file_name: string;
  link: string;
  href: string;
  start_at: string;
  end_at: string;
  index: number;
}
