export class Carrier {
    carrierId: number;
    carrierName: string;
    discount_percentage_sixty_days_advance_booking: number;
    discount_percentage_thirty_days_advance_booking: number;
    discount_percentage_nintey_days_advance_booking: number;
    bulk_booking_discount: number;
    refund_percentage_for_cancellation_two_days_before_travel_date: number;
    refund_percentage_for_cancellation_ten_days_before_travel_date: number;
    refund_percentage_for_cancellation_twenty_days_before_travel_date: number;
    silver_user_discount: number;
    gold_user_discount: number;
    platinum_user_discount: number;

    constructor(carrierId: number,
        carrierName: string,
        discount_percentage_thirty_days_advance_booking: number,
        discount_percentage_sixty_days_advance_booking: number,
        discount_percentage_nintey_days_advance_booking: number,
        bulk_booking_discount: number,
        refund_percentage_for_cancellation_two_days_before_travel_date: number,
        refund_percentage_for_cancellation_ten_days_before_travel_date: number,
        refund_percentage_for_cancellation_twenty_days_before_travel_date: number,
        silver_user_discount: number,
        gold_user_discount: number,
        platinum_user_discount: number
    ) {
        this.carrierId = carrierId;
        this.carrierName = carrierName;
        this.discount_percentage_thirty_days_advance_booking = discount_percentage_thirty_days_advance_booking;
        this.discount_percentage_sixty_days_advance_booking = discount_percentage_sixty_days_advance_booking;
        this.discount_percentage_nintey_days_advance_booking = discount_percentage_nintey_days_advance_booking;
        this.bulk_booking_discount = bulk_booking_discount;
        this.refund_percentage_for_cancellation_two_days_before_travel_date = refund_percentage_for_cancellation_two_days_before_travel_date;
        this.refund_percentage_for_cancellation_ten_days_before_travel_date = refund_percentage_for_cancellation_ten_days_before_travel_date;
        this.refund_percentage_for_cancellation_twenty_days_before_travel_date = refund_percentage_for_cancellation_twenty_days_before_travel_date;
        this.silver_user_discount = silver_user_discount;
        this.gold_user_discount = gold_user_discount;
        this.platinum_user_discount = platinum_user_discount;
    }

}