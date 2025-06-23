export default interface TServiceTicketResponse {
  data: TServiceTicket[] | null;
}

export interface TServiceTicket {
    origin_price?:number;
    service_id?:string;
    discount_type?:string | null;
    discount_value_another?:number | null;
    discount_value_vnd?: number | null,
    service_name?: string;
    service_description?: string;
    discount_price?: number | null;
    service_type?: string;
    is_Combo?: boolean |null;
    image?: string | null;
}

