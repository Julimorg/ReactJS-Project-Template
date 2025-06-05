export type ReqSearchTicket = {
    customer_email?: string,
    customer_phone_number?: string,
}

export type ResSearchTicker = {
    method?: string,
    cart_id?: string,
    total_price?: number,
    customer_phone_number?: string,
    customer_email?: string,
    org_name?: string,
    receipter_id?: string,
    create_ad?: string,
}