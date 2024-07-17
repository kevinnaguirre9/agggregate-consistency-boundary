
export abstract class Stop {
    
    public stopId: number;
    public status: StopStatus;
    public sequence: number;

    constructor(stopId: number, status: StopStatus, sequence: number) {
        this.stopId = stopId;
        this.status = status;
        this.sequence = sequence;
    }

    public arrive(): void {
        if (this.status !== StopStatus.InTransit) {
            throw new Error("Stop has already arrived.");
        }

        this.status = StopStatus.Arrived;
    }

    public depart(): void {
        if (this.status === StopStatus.Departed) {
            throw new Error("Stop has already departed.");
        }

        if (this.status === StopStatus.InTransit) {
            throw new Error("Stop hasn't arrived yet.");
        }

        this.status = StopStatus.Departed;
    }
}

export class PickupStop extends Stop {}

export class DeliveryStop extends Stop {}

export enum StopStatus {
    InTransit,
    Arrived,
    Departed
}