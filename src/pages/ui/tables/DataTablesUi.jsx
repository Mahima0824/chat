import React, { useState, useMemo } from 'react';
import { FiTrendingUp, FiTrendingDown, FiEye, FiEdit, FiTrash2, FiPlus, FiDownload, FiFilter, FiClock, FiCheckCircle, FiXCircle, FiShoppingCart, FiPackage, FiTruck } from 'react-icons/fi'
import Card from '../../../components/ui/Card';
import DataTable from '../../../components/tables/DataTable';
import Button from '../../../components/ui/Button';
import Badges from '../../../components/ui/Badges';
import user1 from '../../../assets/user/avatar-1.jpg';
import user2 from '../../../assets/user/avatar-2.jpg';
import user3 from '../../../assets/user/avatar-3.jpg';
import user4 from '../../../assets/user/avatar-4.jpg';
import user5 from '../../../assets/user/avatar-5.jpg';
import user6 from '../../../assets/user/avatar-6.jpg';

const DataTablesUi = () => {
  const [selectedVariant, setSelectedVariant] = useState('default')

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
      role: 'Admin',
      avatar: user1,
      lastLogin: '2024-01-20',
      projects: 12
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 234 567 8901',
      location: 'Los Angeles, USA',
      status: 'Active',
      joinDate: '2023-02-20',
      role: 'User',
      avatar: user2,
      lastLogin: '2024-01-19',
      projects: 8
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 234 567 8902',
      location: 'Chicago, USA',
      status: 'Inactive',
      joinDate: '2023-03-10',
      role: 'Moderator',
      avatar: user3,
      lastLogin: '2024-01-10',
      projects: 15
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      phone: '+1 234 567 8903',
      location: 'Miami, USA',
      status: 'Active',
      joinDate: '2023-04-05',
      role: 'User',
      avatar: user4,
      lastLogin: '2024-01-21',
      projects: 6
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david@example.com',
      phone: '+1 234 567 8904',
      location: 'Seattle, USA',
      status: 'Pending',
      joinDate: '2023-05-12',
      role: 'User',
      avatar: user5,
      lastLogin: '2024-01-18',
      projects: 3
    },
    {
      id: 6,
      name: 'Emily Davis',
      email: 'emily@example.com',
      phone: '+1 234 567 8905',
      location: 'Boston, USA',
      status: 'Active',
      joinDate: '2023-06-18',
      role: 'Admin',
      avatar: user6,
      lastLogin: '2024-01-22',
      projects: 20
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
      change: '+12.5%',
      stock: 45,
      rating: 4.8
    },
    {
      id: 2,
      product: 'MacBook Air M2',
      category: 'Computers',
      price: 1199,
      sales: 890,
      revenue: 1067110,
      trend: 'up',
      change: '+8.3%',
      stock: 23,
      rating: 4.9
    },
    {
      id: 3,
      product: 'AirPods Pro',
      category: 'Audio',
      price: 249,
      sales: 2100,
      revenue: 522900,
      trend: 'down',
      change: '-3.2%',
      stock: 156,
      rating: 4.7
    },
    {
      id: 4,
      product: 'iPad Pro',
      category: 'Tablets',
      price: 799,
      sales: 650,
      revenue: 519350,
      trend: 'up',
      change: '+15.7%',
      stock: 78,
      rating: 4.6
    },
    {
      id: 5,
      product: 'Apple Watch Series 9',
      category: 'Wearables',
      price: 399,
      sales: 1800,
      revenue: 718200,
      trend: 'up',
      change: '+22.1%',
      stock: 92,
      rating: 4.5
    }
  ]

  const ordersData = [
    {
      id: 'ORD-001',
      customer: 'John Doe',
      email: 'john@example.com',
      total: 1299.99,
      status: 'Delivered',
      date: '2024-01-20',
      items: 3,
      payment: 'Credit Card',
      shipping: 'Express'
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      email: 'jane@example.com',
      total: 899.50,
      status: 'Processing',
      date: '2024-01-19',
      items: 2,
      payment: 'PayPal',
      shipping: 'Standard'
    },
    {
      id: 'ORD-003',
      customer: 'Mike Johnson',
      email: 'mike@example.com',
      total: 2199.99,
      status: 'Shipped',
      date: '2024-01-18',
      items: 5,
      payment: 'Credit Card',
      shipping: 'Express'
    },
    {
      id: 'ORD-004',
      customer: 'Sarah Wilson',
      email: 'sarah@example.com',
      total: 599.99,
      status: 'Cancelled',
      date: '2024-01-17',
      items: 1,
      payment: 'Debit Card',
      shipping: 'Standard'
    }
  ]

  // Column definitions for different table types
  const userColumns = useMemo(() => [
    {
      accessorKey: 'avatar',
      header: '',
      cell: ({ row }) => (
        <img
          src={row.original.avatar}
          alt={row.original.name}
          className="w-8 h-8 rounded-full object-cover"
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{row.original.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{row.original.email}</div>
        </div>
      ),
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
    },
    {
      accessorKey: 'location',
      header: 'Location',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badges variant="soft" color={row.original.status === 'Active' ? 'success' : row.original.status === 'Inactive' ? 'danger' : 'warning'} >{row.original.status}</Badges>
      ),
    },
    {
      accessorKey: 'role',
      header: 'Role',
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button variant="soft" size="sm" color="primary" onlyIcon leftIcon={<FiEye className="w-4 h-4" />}></Button>
          <Button variant="soft" size="sm" color="secondary" onlyIcon leftIcon={<FiEdit className="w-4 h-4" />}></Button>
          <Button variant="soft" size="sm" color="danger" onlyIcon leftIcon={<FiTrash2 className="w-4 h-4 text-red-500" />}></Button>
        </div>
      ),
      enableSorting: false,
    },
  ], [])

  const salesColumns = useMemo(() => [
    {
      accessorKey: 'product',
      header: 'Product',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <FiPackage className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <div className="font-medium text-gray-900 dark:text-gray-100">{row.original.product}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{row.original.category}</div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'price',
      header: 'Price',
      cell: ({ row }) => `$${row.original.price.toLocaleString()}`,
    },
    {
      accessorKey: 'sales',
      header: 'Sales',
      cell: ({ row }) => row.original.sales.toLocaleString(),
    },
    {
      accessorKey: 'revenue',
      header: 'Revenue',
      cell: ({ row }) => `$${row.original.revenue.toLocaleString()}`,
    },
    {
      accessorKey: 'stock',
      header: 'Stock',
      cell: ({ row }) => (
        <Badges variant="soft" color={row.original.stock > 100 ? 'success' : row.original.stock > 50 ? 'warning' : 'danger'} >{row.original.stock}</Badges>
      ),
    },
    {
      accessorKey: 'trend',
      header: 'Trend',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          {row.original.trend === 'up' ?
            <FiTrendingUp className="w-4 h-4 text-emerald-500" /> :
            <FiTrendingDown className="w-4 h-4 text-red-500" />
          }
          <span className={row.original.trend === 'up' ? 'text-emerald-600' : 'text-red-600'}>
            {row.original.change}
          </span>
        </div>
      ),
    },
  ], [])

  const orderColumns = useMemo(() => [
    {
      accessorKey: 'id',
      header: 'Order ID',
      cell: ({ row }) => (
        <span className="font-mono text-sm font-medium">{row.original.id}</span>
      ),
    },
    {
      accessorKey: 'customer',
      header: 'Customer',
      cell: ({ row }) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{row.original.customer}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{row.original.email}</div>
        </div>
      ),
    },
    {
      accessorKey: 'total',
      header: 'Total',
      cell: ({ row }) => `$${row.original.total.toLocaleString()}`,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const statusConfig = {
          'Delivered': { bg: 'bg-emerald-100 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-300', icon: FiCheckCircle },
          'Processing': { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-300', icon: FiClock },
          'Shipped': { bg: 'bg-amber-100 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-300', icon: FiTruck },
          'Cancelled': { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-300', icon: FiXCircle }
        }
        const config = statusConfig[row.original.status]
        const Icon = config.icon

        return (
          <Badges variant="soft" leftIcon={<Icon />} color={row.original.status === 'Delivered' ? 'success' : row.original.status === 'Processing' ? 'warning' : 'danger'} >{row.original.status}</Badges>
        )
      },
    },
    {
      accessorKey: 'date',
      header: 'Date',
    },
    {
      accessorKey: 'items',
      header: 'Items',
      cell: ({ row }) => `${row.original.items} items`,
    },
  ], [])

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Tables</h1>
          <p className="text-gray-600 dark:text-gray-400">Advanced tables with pagination, sorting, filtering, and more</p>
        </div>
      </div>

      {/* 1. User Management Table */}
      <Card>
        <DataTable
          variant="default"
          data={userData}
          columns={userColumns}
          title="User Management"
          description="Manage users with advanced filtering and actions"
          enablePagination={true}
          enableSorting={true}
          enableGlobalFilter={true}
          enableRowSelection={true}
          pageSize={5}
          color="primary"
          size="md"
          actions={
            <div className="flex items-center gap-2">
              <Button variant="solid" color="primary" size="sm" leftIcon={<FiPlus />}>Add User</Button>
              <Button variant="soft" color="secondary" size="sm" leftIcon={<FiDownload />}>Export</Button>
            </div>
          }
        />
      </Card>

      {/* 2. Sales Analytics Table */}
      <Card>
        <DataTable
          variant="striped"
          data={salesData}
          columns={salesColumns}
          title="Sales Analytics"
          description="Track product performance and sales metrics"
          enablePagination={true}
          enableSorting={true}
          enableGlobalFilter={true}
          pageSize={5}
          color="success"
          size="md"
          actions={
            <div className="flex items-center gap-2">
              <Button variant="soft" color="success" size="sm" leftIcon={<FiTrendingUp />}>Analytics</Button>
              <Button variant="soft" color="secondary" size="sm" leftIcon={<FiDownload />}>Export</Button>
            </div>
          }
        />
      </Card>

      {/* 3. Order Management Table */}
      <Card>
        <DataTable
          variant="modern"
          data={ordersData}
          columns={orderColumns}
          title="Order Management"
          description="Track and manage customer orders"
          enablePagination={true}
          enableSorting={true}
          enableGlobalFilter={true}
          enableRowSelection={true}
          pageSize={4}
          color="primary"
          size="md"
          actions={
            <div className="flex items-center gap-2">
              <Button variant="solid" color="primary" size="sm" leftIcon={<FiShoppingCart />}>New Order</Button>
              <Button variant="soft" color="secondary" size="sm" leftIcon={<FiFilter />}>Filter</Button>
            </div>
          }
        />
      </Card>

      {/* 4. Compact Table */}
      <Card>
        <DataTable
          variant="compact"
          data={userData.slice(0, 4)}
          columns={userColumns.slice(0, 5)}
          title="Compact Table"
          description="Space-efficient table for dense data display"
          enablePagination={false}
          enableSorting={true}
          enableGlobalFilter={true}
          color="secondary"
          size="sm"
        />
      </Card>

      {/* 5. Comfortable Table */}
      <Card>
        <DataTable
          variant="comfortable"
          data={salesData.slice(0, 3)}
          columns={salesColumns.slice(0, 4)}
          title="Comfortable Table"
          description="Spacious table layout for better readability"
          enablePagination={false}
          enableSorting={true}
          enableGlobalFilter={true}
          color="primary"
          size="lg"
        />
      </Card>

      {/* 6. Bordered Table */}
      <Card>
        <DataTable
          variant="bordered"
          data={ordersData}
          columns={orderColumns.slice(0, 5)}
          title="Bordered Table"
          description="Table with clear cell boundaries"
          enablePagination={true}
          enableSorting={true}
          enableGlobalFilter={true}
          pageSize={3}
          color="primary"
          size="md"
        />
      </Card>

      {/* 7. Minimal Table */}
      <Card>
        <DataTable
          variant="minimal"
          data={userData.slice(0, 4)}
          columns={userColumns.slice(0, 4)}
          title="Minimal Table"
          description="Clean, distraction-free table design"
          enablePagination={false}
          enableSorting={true}
          enableGlobalFilter={true}
          color="primary"
          size="md"
        />
      </Card>

      {/* Feature Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Selection Table */}
        <Card>
          <DataTable
            variant="default"
            data={userData.slice(0, 4)}
            columns={userColumns.slice(0, 4)}
            title="Row Selection"
            description="Table with multi-row selection"
            enablePagination={false}
            enableSorting={true}
            enableGlobalFilter={false}
            enableRowSelection={true}
            color="primary"
            size="sm"
          />
        </Card>

        {/* Sorting & Filtering */}
        <Card>
          <DataTable
            variant="striped"
            data={salesData.slice(0, 4)}
            columns={salesColumns.slice(0, 4)}
            title="Sorting & Search"
            description="Advanced sorting and global search"
            enablePagination={false}
            enableSorting={true}
            enableGlobalFilter={true}
            color="success"
            size="sm"
          />
        </Card>
      </div>
    </div>
  )
}

export default DataTablesUi;
