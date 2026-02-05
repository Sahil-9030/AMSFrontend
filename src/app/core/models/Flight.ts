export class Flight {
    flightId: number;
    carrierId: number;
    carrierName: string;
    origin: string;
    destination: string;
    airfare: number;
    seatCapacityEconomy: number;
    seatCapacityBusiness: number;
    seatCapacityExecutive: number;
    constructor(
        flightId: number,
        carrierId: number,
        carrierName:string,
        origin: string,
        destination: string,
        airfare: number,
        seatCapacityEconomy: number,
        seatCapacityBusiness: number,
        seatCapacityExecutive: number
    ) {
        this.flightId = flightId;
        this.carrierId = carrierId;
        this.carrierName = carrierName;
        this.origin = origin;
        this.destination = destination;
        this.airfare = airfare;
        this.seatCapacityEconomy = seatCapacityEconomy;
        this.seatCapacityBusiness = seatCapacityBusiness;
        this.seatCapacityExecutive = seatCapacityExecutive;
    }
}