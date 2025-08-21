export class WebResponse<T> {
  data: T;
  error?: string | null;
  paging?: Paging | null;
}

export class Paging {
  size: number;
  total_page: number;
  current_page: number;
}
