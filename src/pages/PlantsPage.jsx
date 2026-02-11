import { useState } from 'react';
import { Factory, Edit, Trash2, User, Plus, Grid, List } from 'lucide-react';
import { plantsMockData } from '@/mock-data/settings-mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

function PlantsPage() {
  const [plants, setPlants] = useState(plantsMockData);
  const [viewMode, setViewMode] = useState('grid');

  const handleEdit = (plantId) => {
    console.log('Edit plant:', plantId);
  };

  const handleDelete = (plantId) => {
    setPlants(plants.filter(plant => plant.id !== plantId));
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Plants</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor and manage your plant facilities</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100/50 border border-slate-200/50 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-200'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 ${viewMode === 'table' ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-200'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
          <Button size="sm" className="bg-blue-900 hover:bg-blue-800 gap-2 shadow-md">
            <Plus className="h-3.5 w-3.5" />
            Add Plant
          </Button>
        </div>
      </div>

      {/* Plants Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {plants.map((plant) => (
            <Card key={plant.id} className="p-4 hover:shadow-lg transition-all border-slate-200/50 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{plant.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {plant.location}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-blue-200 group-hover:to-blue-300 transition-colors">
                  <Factory className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <User className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-slate-500">Manager:</span>
                    <span className="font-medium text-slate-900 ml-1">{plant.manager}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">Status</span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    plant.status === 'Operational'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {plant.status}
                  </span>
                </div>
              </div>
              {/* Actions */}
              <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-slate-100">
                <Button variant="ghost" size="sm" onClick={() => handleEdit(plant.id)} className="gap-2 text-slate-600 hover:text-indigo-700">
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(plant.id)} className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Plants Table View */}
      {viewMode === 'table' && (
        <div className="bg-white/80 backdrop-blur-lg rounded-xl border border-slate-200/50 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="border-b border-slate-200/50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Plant</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Location</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Manager</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plants.map((plant) => (
                <tr key={plant.id} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Factory className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{plant.name}</p>
                        <p className="text-xs text-slate-500">{plant.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{plant.location}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-slate-900">{plant.manager}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      plant.status === 'Operational' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {plant.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(plant.id)} className="h-8 w-8 p-0 text-slate-600 hover:text-indigo-700">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(plant.id)} className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default PlantsPage;
