'use client'

import * as React from 'react';

import { Icon } from '@iconify/react';
import {dummySurvivorsData} from "../app/constants";
import {useDispatch, useSelector} from "react-redux";
import {setOpenAddSurvivorModal, survivorListState} from "../app/survivor-list/survivorListSlice";
import type {inventoryTypes, lastLocationTypes} from "./FormAddSurvivor/data";
import {setSurvivorDashboardData} from "../app/dashboardSlice";


export interface survivorDataItemTypes {
  id: number,
  name: string,
  age: number,
  gender: string,
  lastLocation: lastLocationTypes,
  inventory: inventoryTypes[],
  infected: boolean
}

const PAGE_SIZE = 10;

const ListPanel = () => {
  const dispatch = useDispatch();

  const survivorListDataState = useSelector((state: { survivorListVarData: survivorListState }) =>
      state.survivorListVarData);

  const [survivorDataList, setSurvivorDataList] = React.useState<survivorDataItemTypes[]>([]);
  const [statusFilter, setStatusFilter] = React.useState<'all' | 'healthy' | 'infected'>('all');
  const [currentPage, setCurrentPage] = React.useState(1);

  const handleAddSurvivorClick = () => {
    dispatch(setOpenAddSurvivorModal({
      openAddSurvivorModal: true
    }))
  }

  React.useEffect(() => {
    setSurvivorDataList(dummySurvivorsData);
  }, []);

  React.useEffect(() => {
    if (survivorDataList.length > 0) {
      dispatch(setSurvivorDashboardData({
        survivorDashboardData: survivorDataList
      }))
    }
  }, [survivorDataList])

  React.useEffect(() => {
    if (survivorListDataState.survivorData.name !== '' && survivorListDataState.survivorData.age !== 0 &&
        survivorListDataState.survivorData.gender !== '') {
      const newData = {
        id: survivorDataList.length,
        ...survivorListDataState.survivorData
      }
      setSurvivorDataList(prevState => [...prevState, newData]);
    }
  }, [survivorListDataState]);

  const filteredData = statusFilter === 'all'
    ? survivorDataList
    : survivorDataList.filter(s => statusFilter === 'infected' ? s.infected : !s.infected);

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const paginatedData = filteredData.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Survivors Record</h3>
          <p className="text-sm text-gray-500">Manage and track all registered survivors</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          onClick={() => handleAddSurvivorClick()}
        >
          <Icon icon="heroicons-solid:user-add" width="18" height="18" />
          Add Survivor
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <button
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            statusFilter === 'all' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100'
          }`}
          onClick={() => setStatusFilter('all')}
        >
          All
        </button>
        <button
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            statusFilter === 'healthy' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100'
          }`}
          onClick={() => setStatusFilter('healthy')}
        >
          Healthy
        </button>
        <button
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            statusFilter === 'infected' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100'
          }`}
          onClick={() => setStatusFilter('infected')}
        >
          Infected
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="pb-3 pr-4 font-medium text-gray-500">ID</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Name</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Age</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Gender</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Last Location</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Inventory</th>
              <th className="pb-3 pr-4 font-medium text-gray-500">Status</th>
              <th className="pb-3 font-medium text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((survivor) => (
              <tr key={survivor.id} className="border-b border-gray-50 last:border-0">
                <td className="py-3 pr-4 text-gray-600">#{survivor.id}</td>
                <td className="py-3 pr-4 font-medium text-gray-900">{survivor.name}</td>
                <td className="py-3 pr-4 text-gray-600">{survivor.age}</td>
                <td className="py-3 pr-4 text-gray-600 capitalize">{survivor.gender}</td>
                <td className="py-3 pr-4 text-gray-600">
                  {survivor.lastLocation.latitude.toFixed(2)}, {survivor.lastLocation.longitude.toFixed(2)}
                </td>
                <td className="py-3 pr-4">
                  <span className="text-gray-600">
                    {survivor.inventory.map(i => i.label).join(', ')}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    survivor.infected
                      ? 'bg-red-50 text-red-700'
                      : 'bg-green-50 text-green-700'
                  }`}>
                    {survivor.infected ? 'Infected' : 'Healthy'}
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
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-sm text-gray-400">
                  No survivors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <p className="text-sm text-gray-500">
          Showing {((currentPage - 1) * PAGE_SIZE) + 1} to {Math.min(currentPage * PAGE_SIZE, filteredData.length)} of {filteredData.length}
        </p>
        <div className="flex items-center gap-1">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          >
            ‹
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                page === currentPage
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListPanel;
