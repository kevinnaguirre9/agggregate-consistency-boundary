import { Stop, PickupStop, DeliveryStop, StopStatus } from '../src/stop';
import { Shipment } from '../src/shipment';

describe('Shipment Tests', () => {
    
    let shipment: Shipment;

    /**
     * @see {@link https://jestjs.io/docs/setup-teardown}
     */
    beforeEach(() => {
        const stops: Stop[] = [
            new PickupStop(1, StopStatus.InTransit, 1),
            new DeliveryStop(2, StopStatus.InTransit, 2),
        ];
        
        shipment = new Shipment(stops);
    });

    test('CompleteShipment', () => {
        shipment.arrive(1);
        shipment.pickup(1);
        
        shipment.arrive(2);
        shipment.deliver(2);
        
        expect(shipment.isComplete()).toBe(true);
    });

    test('CannotPickupWithoutArriving', () => {
        expect(() => shipment.pickup(1)).toThrow('Stop hasn\'t arrived yet.');
    });

    test('CannotDeliverWithoutArriving', () => {
        expect(() => shipment.deliver(2)).toThrow('Stop hasn\'t arrived yet.');
    });

    test('CannotPickupAtDelivery', () => {
        expect(() => shipment.pickup(2)).toThrow('Stop is not a pickup.');
    });

    test('CannotDeliverAtPickup', () => {
        expect(() => shipment.deliver(1)).toThrow('Stop is not a delivery.');
    });

    test('ArriveStopDoesNotExist', () => {
        expect(() => shipment.arrive(0)).toThrow('Stop does not exist.');
    });

    test('PickupStopDoesNotExist', () => {
        expect(() => shipment.pickup(0)).toThrow('Stop does not exist.');
    });

    test('DeliverStopDoesNotExist', () => {
        expect(() => shipment.deliver(0)).toThrow('Stop does not exist.');
    });

    test('ArriveNonDepartedStops', () => {
        shipment.arrive(1);
        expect(() => shipment.arrive(2)).toThrow('Previous stops have not departed.');
    });

    test('AlreadyArrived', () => {
        shipment.arrive(1);
        expect(() => shipment.arrive(1)).toThrow('Stop has already arrived.');
    });

    test('AlreadyPickedUp', () => {
        shipment.arrive(1);
        shipment.pickup(1);
        expect(() => shipment.pickup(1)).toThrow('Stop has already departed.');
    });

    test('AlreadyDelivered', () => {
        shipment.arrive(1);
        shipment.pickup(1);
        shipment.arrive(2);
        shipment.deliver(2);
        expect(() => shipment.deliver(2)).toThrow('Stop has already departed.');
    });
});
