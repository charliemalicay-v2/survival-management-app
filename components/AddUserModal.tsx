'use client'

import * as React from 'react';

import {useDispatch, useSelector} from "react-redux";
import {
    setOpenAddSurvivorModal,
    setSurvivorData,
    survivorListState
} from "../app/survivor-list/survivorListSlice";
import {formAddSurvivorState} from "./FormAddSurvivor/formAddSurvivorSlice";
import FormAddSurvivor from "./FormAddSurvivor";
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";


interface errorFormFieldsTypes {
    name: boolean
    age: boolean
    gender: boolean
}


const AddUserModal = () => {
    const dispatch = useDispatch();

    const formAddSurvivorDataState = useSelector((state: { formAddSurvivorVarData: formAddSurvivorState }) =>
        state.formAddSurvivorVarData);
    const survivorListDataState = useSelector((state: { survivorListVarData: survivorListState }) =>
        state.survivorListVarData);

    const [open, setOpen] = React.useState<boolean>(false);

    const [errorFormFields, setErrorFormFields] = React.useState<errorFormFieldsTypes>(
        {
            name: false,
            age: false,
            gender: false
        });

    const handleOnCloseModal = () => {
        setOpen(false);
        dispatch(setOpenAddSurvivorModal({
            openAddSurvivorModal: false
        }))
    }

    const handleSubmitFormatClick = () => {
        const addingSurvivorData = formAddSurvivorDataState.addSurvivorData;
        const errorNameFile = addingSurvivorData.name === "" || !addingSurvivorData.name;
        const errorAgeFile = !addingSurvivorData.age || addingSurvivorData.age < 0;
        const errorGenderFile = !addingSurvivorData.gender || addingSurvivorData.gender === "";

        setErrorFormFields({
            name: errorNameFile,
            age: errorAgeFile,
            gender: errorGenderFile
        });

        if (!errorNameFile && !errorAgeFile && !errorGenderFile) {
            const addInventory = addingSurvivorData.inventory.filter(data => data.id.length > 0 && data.quantity > 0);

            dispatch(
                setSurvivorData({
                    survivorData: {
                        name: addingSurvivorData.name,
                        age: addingSurvivorData.age,
                        gender: addingSurvivorData.gender.toLowerCase(),
                        lastLocation: {
                            latitude: addingSurvivorData.lastLocation.latitude,
                            longitude: addingSurvivorData.lastLocation.longitude
                        },
                        inventory: addInventory,
                        infected: addingSurvivorData.infected
                    }
                })
            )
        }

        handleOnCloseModal();
    }

    React.useEffect(() => {
        setOpen(survivorListDataState.openAddSurvivorModal);
    }, [survivorListDataState]);

    return (
        <Dialog open={open} onOpenChange={(openState) => { if (!openState) handleOnCloseModal(); }}>
            <DialogContent className="sm:max-w-2xl">
                <DialogTitle className="text-xl font-semibold text-gray-900">
                    Add Survivor Information
                </DialogTitle>
                <div className="rounded-lg border border-gray-200 bg-gray-50/50 px-6 py-4">
                    <FormAddSurvivor errorFormFields={errorFormFields} />
                </div>
                <DialogFooter className="flex items-center justify-end gap-3 sm:justify-end">
                    <button
                        type="button"
                        onClick={() => handleOnCloseModal()}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSubmitFormatClick()}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                        Save
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default AddUserModal;
