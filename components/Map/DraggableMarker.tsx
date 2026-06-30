'use client'

import * as React from 'react';


const DraggableMarker = ({ defaultCenter, Marker, Popup, position, setPosition }:
    { defaultCenter: number[]; Marker: React.ComponentType<any>; Popup: React.ComponentType<any>; position: number[]; setPosition: React.Dispatch<React.SetStateAction<number[]>> }) => {
    const [draggable, setDraggable] = React.useState(false);
    // const [position, setPosition] = React.useState(defaultCenter);
    const markerRef = React.useRef<any>(null);
    const eventHandlers = React.useMemo(
        () => ({
            dragend() {
                const marker = markerRef.current
                if (marker != null) {
                    // setPosition(marker.getLatLng())
                    setPosition([marker.getLatLng().lat, marker.getLatLng().lng])
                }
            },
        }),
        [],
    )
    const toggleDraggable = React.useCallback(() => {
        setDraggable((d) => !d)
    }, [])

    return (
        <Marker
            draggable={draggable}
            eventHandlers={eventHandlers}
            position={position}
            ref={markerRef}>
            <Popup minWidth={90}>
                <span onClick={toggleDraggable}>
                    {draggable ? 'Marker is draggable' : 'Click here to make marker draggable'}
                </span>
            </Popup>
        </Marker>
    )
}


export default DraggableMarker;
