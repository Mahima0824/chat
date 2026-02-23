import React, { useState } from 'react';
import { FiTrendingUp, FiTrendingDown, FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';
import Card from '../../../components/ui/Card';
import BasicTables from '../../../components/tables/BasicTables';
import Button from '../../../components/ui/Button';
import Badges from '../../../components/ui/Badges';

const BasicTablesUi = () => {
  const [selectedVariant, setSelectedVariant] = useState('simple')

  // Sample data for different table types
  const userData = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 8900',
      location: 'New York, USA',
      status: 'Active',
      joinDate: '2023-01-15',
      role: 'Admin'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 234 567 8901',
      location: 'Los Angeles, USA',
      status: 'Active',
      joinDate: '2023-02-20',
      role: 'User'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 234 567 8902',
      location: 'Chicago, USA',
      status: 'Inactive',
      joinDate: '2023-03-10',
      role: 'Moderator'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      phone: '+1 234 567 8903',
      location: 'Miami, USA',
      status: 'Active',
      joinDate: '2023-04-05',
      role: 'User'
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david@example.com',
      phone: '+1 234 567 8904',
      location: 'Seattle, USA',
      status: 'Pending',
      joinDate: '2023-05-12',
      role: 'User'
    }
  ]

  const salesData = [
    {
      id: 1,
      product: 'iPhone 15 Pro',
      category: 'Electronics',
      price: 999,
      sales: 1250,
      revenue: 1248750,
      trend: 'up',
      change: '+12.5%'
    },
    {
      id: 2,
      product: 'MacBook Air M2',
      category: 'Computers',
      price: 1199,
      sales: 890,
      revenue: 1067110,
      trend: 'up',
      change: '+8.3%'
    },
    {
      id: 3,
      product: 'AirPods Pro',
      category: 'Audio',
      price: 249,
      sales: 2100,
      revenue: 522900,
      trend: 'down',
      change: '-3.2%'
    },
    {
      id: 4,
      product: 'iPad Pro',
      category: 'Tablets',
      price: 799,
      sales: 650,
      revenue: 519350,
      trend: 'up',
      change: '+15.7%'
    }
  ]

  const projectData = [
    {
      id: 1,
      project: 'E-commerce Platform',
      client: 'TechCorp Inc.',
      status: 'In Progress',
      progress: 75,
      deadline: '2024-02-15',
      budget: 50000,
      team: 5
    },
    {
      id: 2,
      project: 'Mobile Banking App',
      client: 'FinanceBank',
      status: 'Completed',
      progress: 100,
      deadline: '2024-01-30',
      budget: 80000,
      team: 8
    },
    {
      id: 3,
      project: 'CRM Dashboard',
      client: 'SalesPro Ltd.',
      status: 'Planning',
      progress: 25,
      deadline: '2024-03-20',
      budget: 35000,
      team: 4
    }
  ]

  // Column definitions
  const userColumns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'location', label: 'Location' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <>

          <Badges variant="soft" color={value === 'Active' ? 'success' : value === 'Inactive' ? 'danger' : 'warning'} >{value}</Badges>
        </>
      )
    },
    { key: 'role', label: 'Role' }
  ]

  const salesColumns = [
    { key: 'product', label: 'Product' },
    { key: 'category', label: 'Category' },
    {
      key: 'price',
      label: 'Price',
      render: (value) => `$${value.toLocaleString()}`
    },
    { key: 'sales', label: 'Sales' },
    {
      key: 'revenue',
      label: 'Revenue',
      render: (value) => `$${value.toLocaleString()}`
    },
    {
      key: 'trend',
      label: 'Trend',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          {value === 'up' ?
            <FiTrendingUp className="w-4 h-4 text-emerald-500" /> :
            <FiTrendingDown className="w-4 h-4 text-red-500" />
          }
          <span className={value === 'up' ? 'text-emerald-600' : 'text-red-600'}>
            {row.change}
          </span>
        </div>
      )
    }
  ]

  const projectColumns = [
    { key: 'project', label: 'Project' },
    { key: 'client', label: 'Client' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (

        <Badges variant="soft" color={value === 'Completed' ? 'success' : value === 'In Progress' ? 'warning' : 'danger'} >{value}</Badges>
      )
    },
    {
      key: 'progress',
      label: 'Progress',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div className="bg-primary-500 h-2 rounded-full transition-all duration-300" style={{ width: `${value}%` }}/>
          </div>
          <span className="text-sm font-medium">{value}%</span>
        </div>
      )
    },
    {
      key: 'budget',
      label: 'Budget',
      render: (value) => `$${value.toLocaleString()}`
    }
  ]

  const actionColumns = [
    ...userColumns.slice(0, 4),
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badges variant="solid" color={value === 'Active' ? 'success' : value === 'Inactive' ? 'danger' : 'warning'} >{value}</Badges>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex items-center gap-2">
          <Button variant="soft" color="primary" size="sm" onlyIcon leftIcon={<FiEye className="w-4 h-4" />}></Button>
          <Button variant="soft" color="secondary" size="sm" onlyIcon leftIcon={<FiEdit className="w-4 h-4" />}></Button>
          <Button variant="soft" color="danger" size="sm" onlyIcon leftIcon={<FiTrash2 className="w-4 h-4" />}></Button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Basic Tables</h1>
          <p className="text-gray-600 dark:text-gray-400">Various table styles and variants</p>
        </div>
      </div>
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6'>

        {/* Simple Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Simple Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Clean and minimal table design</p>
          </div>
          <BasicTables variant="simple" data={userData} columns={userColumns} color="primary" size="md"/>
        </Card>

        {/* Striped Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Striped Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Alternating row colors for better readability</p>
          </div>
          <BasicTables variant="striped" data={salesData} columns={salesColumns} color="success" size="md"/>
        </Card>

        {/* Bordered Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Bordered Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Table with borders around cells</p>
          </div>
          <BasicTables variant="bordered" data={projectData} columns={projectColumns} color="info" size="md" rounded={true}/>
        </Card>

        {/* Hover Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Hover Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Interactive table with hover effects</p>
          </div>
          <BasicTables variant="hover" data={userData} columns={actionColumns} color="purple" size="md"/>
        </Card>

        {/* Minimal Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Minimal Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Ultra-clean design with minimal styling</p>
          </div>
          <BasicTables variant="minimal" data={salesData} columns={salesColumns} size="md"/>
        </Card>

        {/* Modern Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Modern Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Contemporary design with shadows and rounded corners</p>
          </div>
          <BasicTables variant="modern" data={projectData} columns={projectColumns} color="primary" size="md" shadow={true}/>
        </Card>

        {/* Classic Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Classic Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Traditional table styling</p>
          </div>
          <BasicTables variant="classic" data={userData} columns={userColumns} color="secondary" size="md"/>
        </Card>

        {/* Gradient Table */}
        <Card>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Gradient Table</h3>
            <p className="text-gray-600 dark:text-gray-400">Eye-catching gradient design</p>
          </div>
          <BasicTables variant="gradient" data={salesData} columns={salesColumns} color="primary" size="md" shadow={true}/>
        </Card>
      </div>

      {/* Size Variations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Small Table */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Small Size</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Compact table for dense data</p>
          </div>
          <BasicTables variant="striped" data={userData.slice(0, 3)} columns={userColumns.slice(0, 3)} color="primary" size="sm"/>
        </Card>

        {/* Medium Table */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Medium Size</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Standard table size</p>
          </div>
          <BasicTables variant="hover" data={userData.slice(0, 3)} columns={userColumns.slice(0, 3)} color="success" size="md"/>
        </Card>

        {/* Large Table */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Large Size</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Spacious table layout</p>
          </div>
          <BasicTables variant="modern" data={userData.slice(0, 3)} columns={userColumns.slice(0, 3)} color="info" size="lg"/>
        </Card>
      </div>

      {/* Color Variations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {['primary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal'].map((color) => (
          <Card key={color}>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 capitalize">{color} Color</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Table with {color} color scheme</p>
            </div>
            <BasicTables variant="striped" data={userData.slice(0, 3)} columns={userColumns.slice(0, 4)} color={color} size="sm"/>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default BasicTablesUi;
