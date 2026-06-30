'use client'

import * as React from 'react';

import { Icon } from '@iconify/react';
import {useSelector} from "react-redux";
import {survivorListState} from "../app/survivor-list/survivorListSlice";
import {dashboardState} from "../app/dashboardSlice";
import {dummySurvivorsData} from "../app/constants";
import {survivorDataItemTypes} from "./ListPanel";
import { ComboChart } from "@/components/charts/ComboChart";
import { LineChartCard } from "@/components/charts/LineChartCard";
import { BarChartCard } from "@/components/charts/BarChartCard";
import { PieChartCard } from "@/components/charts/PieChartCard";
import { ArrowUp, ArrowDown, TrendingUp, Users, Droplets, HeartPulse, Syringe } from "lucide-react";


interface totalQuantitiesTypes {
    totalWater: number
    totalFood: number
    totalMedicine: number
    totalVaccine: number
}


const DashboardPanel = () => {
    const [totalSurvivors, setTotalSurvivors] = React.useState<number>(dummySurvivorsData.length);
    const [infectedSurvivors, setInfectedSurvivors] = React.useState<number>(
        dummySurvivorsData.filter(data => data.infected).length);
    const [notInfectedSurvivors, setNotInfectedSurvivors] = React.useState<number>(
        dummySurvivorsData.filter(data => !data.infected).length);

    const [totalMaleSurvivors, setTotalMaleSurvivors] = React.useState<number>(
        dummySurvivorsData.filter(data => data.gender === 'male').length);

    const [totalFemaleSurvivors, setTotalFemaleSurvivors] = React.useState<number>(
        dummySurvivorsData.filter(data => data.gender === 'female').length);

    const [totalQuantity, setTotalQuantity] = React.useState<totalQuantitiesTypes>({
        totalWater: 0, totalFood: 0, totalMedicine: 0, totalVaccine: 0
    })

    const dashboardDataState = useSelector((state: { dashboardVarData: dashboardState }) =>
        state.dashboardVarData);

    const calculateQuantitiesInventory = (dataList: survivorDataItemTypes[]) => {
        let totalWater: number = 0, totalFood: number = 0, totalMedicine: number = 0, totalVaccine: number = 0;

        dataList.map(data => {
            const dataInventory = data.inventory;

            totalWater += dataInventory
                .map(data => {if (data.id === 'water') return data.quantity; else return 0 })
                .reduce((partialSum, a) => partialSum + a, 0);

            totalFood += dataInventory
                .map(data => {if (data.id === 'food') return data.quantity; else return 0 })
                .reduce((partialSum, a) => partialSum + a, 0);

            totalMedicine += dataInventory
                .map(data => {if (data.id === 'medication') return data.quantity; else return 0 })
                .reduce((partialSum, a) => partialSum + a, 0);

            totalVaccine += dataInventory
                .map(data => {if (data.id === 'cVirusVaccine') return data.quantity; else return 0 })
                .reduce((partialSum, a) => partialSum + a, 0);

            return dataInventory;
        });

        setTotalQuantity({
            totalWater: totalWater,
            totalFood: totalFood,
            totalMedicine: totalMedicine,
            totalVaccine: totalVaccine,
        })
    }

    React.useEffect(() => {
        calculateQuantitiesInventory(dummySurvivorsData);
    }, []);

    React.useEffect(() => {
        const survivorData = dashboardDataState.survivorDashboardData;

        if (survivorData.length > 0) {
            setTotalSurvivors(survivorData.length);
            setInfectedSurvivors(survivorData.filter(data => data.infected).length);
            setNotInfectedSurvivors(survivorData.filter(data => !data.infected).length);

            setTotalMaleSurvivors(survivorData.filter(data => data.gender === 'male').length);
            setTotalFemaleSurvivors(survivorData.filter(data => data.gender === 'female').length);

            calculateQuantitiesInventory(survivorData);
        }
    }, [dashboardDataState]);

    const infectedPct = totalSurvivors > 0 ? (infectedSurvivors / totalSurvivors) * 100 : 0;
    const notInfectedPct = totalSurvivors > 0 ? (notInfectedSurvivors / totalSurvivors) * 100 : 0;

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8 pt-28">
            <div className="mx-auto max-w-7xl">

                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Survivor Dashboard</h1>
                    <p className="mt-1 text-sm text-gray-500">Overview of all survivor data and resource statistics</p>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Survivors</p>
                                <p className="mt-2 text-3xl font-bold text-gray-900">{totalSurvivors}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                                <Users className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1 text-sm">
                            <ArrowUp className="h-4 w-4 text-green-500" />
                            <span className="font-medium text-green-500">100%</span>
                            <span className="text-gray-400">of registered</span>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Infected</p>
                                <p className="mt-2 text-3xl font-bold text-gray-900">{infectedSurvivors}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                                <HeartPulse className="h-6 w-6 text-red-500" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1 text-sm">
                            <ArrowDown className="h-4 w-4 text-red-500" />
                            <span className="font-medium text-red-500">{infectedPct.toFixed(1)}%</span>
                            <span className="text-gray-400">of population</span>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Not Infected</p>
                                <p className="mt-2 text-3xl font-bold text-gray-900">{notInfectedSurvivors}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1 text-sm">
                            <ArrowUp className="h-4 w-4 text-green-500" />
                            <span className="font-medium text-green-500">{notInfectedPct.toFixed(1)}%</span>
                            <span className="text-gray-400">of population</span>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Female Ratio</p>
                                <p className="mt-2 text-3xl font-bold text-rose-600">
                                    {totalSurvivors > 0 ? ((totalFemaleSurvivors / totalSurvivors) * 100).toFixed(0) : 0}%
                                </p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
                                <Users className="h-6 w-6 text-rose-500" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1 text-sm">
                            <span className="text-gray-400">
                                {totalFemaleSurvivors}F / {totalMaleSurvivors}M
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-4">
                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                                <Droplets className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Water Supply</p>
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{totalQuantity.totalWater}</p>
                        <p className="mt-1 text-xs text-gray-400">units available</p>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
                                <Icon icon="mdi:food-outline" width="20" height="20" className="text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Food Supply</p>
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{totalQuantity.totalFood}</p>
                        <p className="mt-1 text-xs text-gray-400">units available</p>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-50">
                                <Icon icon="icon-park-outline:medicine-bottle-one" width="20" height="20" className="text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Medicine Supply</p>
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{totalQuantity.totalMedicine}</p>
                        <p className="mt-1 text-xs text-gray-400">units available</p>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
                                <Syringe className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Vaccine Supply</p>
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{totalQuantity.totalVaccine}</p>
                        <p className="mt-1 text-xs text-gray-400">units available</p>
                    </div>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-2 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">Survivor Overview</h3>
                                <p className="text-sm text-gray-500">Infection and resource distribution</p>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span className="flex items-center gap-1">
                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                                    Infected
                                </span>
                                <span className="flex items-center gap-1">
                                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                                    Not Infected
                                </span>
                            </div>
                        </div>
                        <ComboChart />
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="mb-2 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">Trend</h3>
                                <p className="text-sm text-gray-500">Views over time</p>
                            </div>
                        </div>
                        <LineChartCard />
                    </div>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <h3 className="mb-2 text-lg font-semibold text-gray-900">Monthly Likes</h3>
                        <p className="mb-4 text-sm text-gray-500">Engagement metrics</p>
                        <BarChartCard />
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <h3 className="mb-2 text-lg font-semibold text-gray-900">Issues Breakdown</h3>
                        <p className="mb-4 text-sm text-gray-500">Distribution by category</p>
                        <PieChartCard />
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                        <h3 className="mb-2 text-lg font-semibold text-gray-900">Quick Actions</h3>
                        <p className="mb-4 text-sm text-gray-500">Common tasks</p>
                        <div className="space-y-3">
                            <button className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                                Add New Survivor
                            </button>
                            <button className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                                Generate Report
                            </button>
                            <button className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                                View All Survivors
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">Recent Survivors</h3>
                            <p className="text-sm text-gray-500">Latest entries and their status</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50">
                                Export CSV
                            </button>
                            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                                View All
                            </button>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center gap-2">
                        <button className="rounded-md bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600">All</button>
                        <button className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100">Healthy</button>
                        <button className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100">Infected</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="pb-3 pr-4 font-medium text-gray-500">Name</th>
                                    <th className="pb-3 pr-4 font-medium text-gray-500">Gender</th>
                                    <th className="pb-3 pr-4 font-medium text-gray-500">Age</th>
                                    <th className="pb-3 pr-4 font-medium text-gray-500">Status</th>
                                    <th className="pb-3 pr-4 font-medium text-gray-500">Inventory</th>
                                    <th className="pb-3 font-medium text-gray-500">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dummySurvivorsData.slice(0, 5).map((survivor, index) => (
                                    <tr key={index} className="border-b border-gray-50 last:border-0">
                                        <td className="py-3 pr-4 font-medium text-gray-900">
                                            {survivor.name}
                                        </td>
                                        <td className="py-3 pr-4 text-gray-600 capitalize">{survivor.gender}</td>
                                        <td className="py-3 pr-4 text-gray-600">{survivor.age}</td>
                                        <td className="py-3 pr-4">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                survivor.infected
                                                    ? 'bg-red-50 text-red-700'
                                                    : 'bg-green-50 text-green-700'
                                            }`}>
                                                {survivor.infected ? 'Infected' : 'Healthy'}
                                            </span>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <span className="text-gray-600">
                                                {survivor.inventory.length} items
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-3">
                                                <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">View</button>
                                                <button className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                        <p className="text-sm text-gray-500">Showing 1 to 5 of {dummySurvivorsData.length}</p>
                        <div className="flex items-center gap-1">
                            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-50" disabled>1</button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-sm text-gray-500 transition-colors hover:bg-gray-50">2</button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-md text-sm text-gray-500 transition-colors hover:bg-gray-50">3</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default DashboardPanel;
