
export type StatisticResponse = Record<string, {
  quantity: number;
  price: number;
  momo: number;
  cash: number;
}>;



export type StatisticRequestExportExelFile = {
  fromDate: string,
  toDate: string,
  data : StatisticResponse,
}
