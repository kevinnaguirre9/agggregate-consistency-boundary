import { DeliveryStop, PickupStop, Stop, StopStatus } from "./stop";

export class Shipment {

    constructor(private readonly stops: Stop[]) {}
  
    public isComplete(): boolean {
      return this.stops.every(x => x.status === StopStatus.Departed);
    }
  
    public arrive(stopId: number): void {
        const currentStop = this.stops.find(x => x.stopId === stopId);
        
        if (!currentStop) {
            throw new Error("Stop does not exist.");
        }
    
        //All previous stops must be departed before arriving at the current stop
        const previousStopsAreNotDeparted = this.stops.some(
            x => x.sequence < currentStop.sequence && x.status !== StopStatus.Departed
        );
        
        if (previousStopsAreNotDeparted) {
            throw new Error("Previous stops have not departed.");
        }
    
        currentStop.arrive();
    }
  
    public pickup(stopId: number): void {
        const currentStop = this.stops.find(x => x.stopId === stopId);
        
        if (!currentStop) {
            throw new Error("Stop does not exist.");
        }
    
        if (!(currentStop instanceof PickupStop)) {
            throw new Error("Stop is not a pickup.");
        }
    
        currentStop.depart();
    }
  
    public deliver(stopId: number): void {
        const currentStop = this.stops.find(x => x.stopId === stopId);
        
        if (!currentStop) {
            throw new Error("Stop does not exist.");
        }
    
        if (!(currentStop instanceof DeliveryStop)) {
            throw new Error("Stop is not a delivery.");
        }
    
        currentStop.depart();
    }
}
  