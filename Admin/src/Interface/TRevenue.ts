export type StatisticResponse = Record<
  string,
  {
    quantity: number;
    price: number;
    momo: number;
    cash: number;
  }
>;

export type StatisticRequestExportExelFile = {
  fromDate: string;
  toDate: string;
  data: StatisticResponse;
};
export type ReceipterStatisticResponse = Record<
  string,
  {
    total_order: string;
    total_revenue: number;
    momo: number;
    cash: number;
  }
>;

export type ReceipterStatisticResponseData = {
  data: ReceipterStatisticResponse;
  totalRecords: number;
  totalPage: number;
  page: number;
  offSet: number;
  msg: string;
  stCode: number;
  nextPage: number | null;
  previousPage: number | null;
};
