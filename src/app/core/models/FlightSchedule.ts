export class FlightSchedule {
    flightScheduleId: number;
    flightId: number;
    carrierName: string;
    dateOfTravel: string;
    businessClassBookedCount: number;
    economyClassBookedCount: number;
    executiveClassBookedCount: number;
    constructor(
        flightScheduleId: number,
        flightId: number,
        carrierName:string,
        dateOfTravel: string,
        businessClassBookedCount: number,
        economyClassBookedCount: number,
        executiveClassBookedCount: number
    ) {
        this.flightScheduleId = flightScheduleId;
        this.flightId = flightId;
        this.carrierName = carrierName;
        this.dateOfTravel = dateOfTravel;
        this.businessClassBookedCount = businessClassBookedCount;
        this.economyClassBookedCount =economyClassBookedCount;
        this.executiveClassBookedCount = executiveClassBookedCount;
    }
}