
export type StatisticResponse = Record<string, {
  quantity: number;
  price: number;
  momo: number;
  cash: number;
  
}>;

export interface ErrorResponse {
  type: string;
  title: string;
  status: number;
  detail: string;
}



export type StatisticRequestExportExelFile = {
  fromDate: string,
  toDate: string,
  data : StatisticResponse,
  
}
