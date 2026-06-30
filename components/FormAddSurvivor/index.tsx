'use client'

import * as React from 'react';

import {
    initialSurvivorDataState,
    survivorDataTypes
} from "./data";

import Map from '../Map';
import styles from '../../styles/Home.module.scss';
import DraggableMarker from "../Map/DraggableMarker";
import SetMapAutoView from '../Map/SetMapAutoView';
import { inventoryDataConstants } from '../../components/FormAddSurvivor/constants';
import {useDispatch} from "react-redux";
import {setAddSurvivorData} from "./formAddSurvivorSlice";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const DEFAULT_CENTER = [14.577344676773237, 120.97768758650656]


const FormAddSurvivor = ({ errorFormFields }: { errorFormFields: { name: boolean; age: boolean; gender: boolean } }) => {
    const dispatch = useDispatch();

    const [lastLocation, setLastLocation] = React.useState(DEFAULT_CENTER);

    const [survivorData, setSurvivorData] = React.useState<survivorDataTypes>(
        {
            ...initialSurvivorDataState,
            lastLocation: { latitude: lastLocation[0], longitude: lastLocation[1] }
        }
    );

    const handleQuantityOnChange = (event: React.ChangeEvent<HTMLInputElement>, key: string) => {
        const value = event.target.value;

        const modifiedInventory = survivorData.inventory.map(obj => {
            if (obj.id === key) {
                return { ...obj, quantity: parseInt(value) };
            }
            return obj;
        });

        setSurvivorData(prevState => ({
            ...prevState,
            inventory: modifiedInventory
        }));
    }

    React.useEffect(() => {
        setSurvivorData(prevState => ({
            ...prevState, lastLocation: { latitude: lastLocation[0], longitude: lastLocation[1]}
        }));
    }, [lastLocation]);

    React.useEffect(() => {
        dispatch(setAddSurvivorData({
            addSurvivorData: survivorData
        }))
    }, [survivorData]);

    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-2">
                    <Label htmlFor="name">Name</Label>
                </div>
                <div className="col-span-8">
                    <Input
                        id="name"
                        defaultValue={survivorData.name}
                        onChange={(event) =>
                            setSurvivorData(prevState => ({...prevState, name: event.target.value})) }
                    />
                </div>
                <div className={`col-span-2 text-xs text-red-500 ${errorFormFields.name ? '' : 'invisible'}`}>
                    * required name
                </div>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-2">
                    <Label htmlFor="age">Age</Label>
                </div>
                <div className="col-span-2">
                    <Input
                        id="age"
                        type="number"
                        defaultValue={survivorData.age.toString()}
                        onChange={(event) =>
                            setSurvivorData(prevState => ({...prevState, age: parseInt(event.target.value)})) }
                    />
                </div>
                <div className={`col-span-2 text-xs text-red-500 ${errorFormFields.age ? '' : 'invisible'}`}>
                    * required age
                </div>

                <div className="col-span-1">
                    <Label htmlFor="gender">Gender</Label>
                </div>
                <div className="col-span-2">
                    <Select value={survivorData.gender}
                            onValueChange={(value) =>
                                setSurvivorData(prevState => ({...prevState, gender: value}))}>
                        <SelectTrigger id="gender">
                            <SelectValue placeholder="Please Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className={`col-span-2 text-xs text-red-500 ${errorFormFields.gender ? '' : 'invisible'}`}>
                    * required gender
                </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-6">
                    <div className="flex flex-col gap-3">
                        <Label>Last Location</Label>
                        <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3" />
                            <div className="col-span-2">
                                <Label className="text-xs font-normal text-gray-500">Latitude</Label>
                            </div>
                            <div className="col-span-5">
                                <Input
                                    type="number"
                                    value={survivorData.lastLocation.latitude}
                                    onChange={(event) => {
                                        setLastLocation(prevState => ([
                                            parseFloat(event.target.value),
                                            prevState[1]
                                        ]))
                                    }}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3" />
                            <div className="col-span-2">
                                <Label className="text-xs font-normal text-gray-500">Longitude</Label>
                            </div>
                            <div className="col-span-5">
                                <Input
                                    type="number"
                                    value={survivorData.lastLocation.longitude}
                                    onChange={(event) =>
                                        setLastLocation(prevState => ([
                                            prevState[0],
                                            parseFloat(event.target.value)
                                        ]))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-6">
                    <Map className={styles} width="100%" height={200}
                         center={lastLocation} zoom={12}>
                        {({ TileLayer, Marker, Popup }: { TileLayer: React.ComponentType<any>; Marker: React.ComponentType<any>; Popup: React.ComponentType<any> }) => {
                            return(<>
                                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; <a href=&quot;http://osm.org/copyright&quot;>OpenStreetMap</a> contributors"/>
                                <DraggableMarker defaultCenter={lastLocation} Marker={Marker} Popup={Popup}
                                                 position={lastLocation} setPosition={setLastLocation} />
                                <SetMapAutoView lat={lastLocation[0]} lng={lastLocation[1]} />
                            </>)
                        }}
                    </Map>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-2">
                    <Label>Inventory</Label>
                </div>
                <div className="col-span-10">
                    <div className="flex flex-col gap-3">
                        { survivorData && survivorData.inventory && survivorData.inventory.length > 0 &&
                            survivorData.inventory.map((data) => {
                                if (data.id != "") {
                                    return (
                                        <div key={data.id} className="grid grid-cols-12 gap-3 items-center">
                                            <div className="col-span-3">
                                                <Label className="text-sm font-normal text-gray-600">{data.label}</Label>
                                            </div>
                                            <div className="col-span-2">
                                                <Input
                                                    type="number"
                                                    value={data.quantity}
                                                    onChange={(e) =>
                                                        handleQuantityOnChange(e, data.id)}
                                                />
                                            </div>
                                        </div>
                                    )
                                }
                            })
                        }
                        <div className="col-span-12">
                            <Select onValueChange={(value) => {
                                const selected = Object.entries(inventoryDataConstants).find(([_, v]) => v.label === value);
                                if (selected) {
                                    setSurvivorData(prevState => ({
                                        ...prevState,
                                        inventory: [
                                            ...prevState.inventory,
                                            { id: selected[0], label: selected[1].label, quantity: 0 }
                                        ]
                                    }));
                                }
                            }}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Add an Inventory" />
                                </SelectTrigger>
                                <SelectContent>
                                    { Object.entries(inventoryDataConstants).map(([key, data]) => {
                                        const selectedInventoryList = survivorData.inventory.map(inData => inData.label);
                                        if (!selectedInventoryList.includes(data.label)) {
                                            return (
                                                <SelectItem key={key} value={data.label}>
                                                    {data.label}
                                                </SelectItem>
                                            )
                                        }
                                        return null;
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-2">
                    <Label htmlFor="infected">Infected</Label>
                </div>
                <div className="col-span-8">
                    <Switch id="infected" checked={survivorData.infected}
                            onCheckedChange={(checked) =>
                                setSurvivorData(prevState => ({...prevState, infected: checked}))} />
                </div>
            </div>
        </div>
    );
}

export default FormAddSurvivor;
