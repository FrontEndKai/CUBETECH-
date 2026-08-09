import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Clock, CheckCircle2, Users, DollarSign, Eye, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import StatCard from '../../components/StatCard';
import SalesChart from '../../components/SalesChart';
import { formatCurrency, formatDate } from '../../utils/formatters';

const AdminDashboardPage = () => {
  const { products, orders, customers } = useStore();

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'Pending' || o.status === 'Preparing').length;
  const completedOrders = orders.filter((o) => o.status === 'Completed').length;
  const totalCustomers = customers.length;
  const totalSales = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const recentOrders = orders.slice(0, 5);

  return (
    <div>
      {/* Stat Cards Grid */}
      <div className="stats-grid">
        <StatCard
          icon={Package}
          title="Total Products"
          value={totalProducts}
          color="#2563eb"
          bg="#eff6ff"
        />
        <StatCard
          icon={ShoppingBag}
          title="Total Orders"
          value={totalOrders}
          color="#8b5cf6"
          bg="#f3e8ff"
        />
        <StatCard
          icon={Clock}
          title="Pending Orders"
          value={pendingOrders}
          color="#f59e0b"
          bg="#fffbeb"
        />
        <StatCard
          icon={CheckCircle2}
          title="Completed Orders"
          value={completedOrders}
          color="#10b981"
          bg="#ecfdf5"
        />
        <StatCard
          icon={Users}
          title="Total Customers"
          value={totalCustomers}
          color="#06b6d4"
          bg="#ecfeff"
        />
        <StatCard
          icon={DollarSign}
          title="Total Revenue"
          value={formatCurrency(totalSales)}
          color="#059669"
          bg="#ecfdf5"
        />
      </div>

      {/* Analytics Chart */}
      <SalesChart orders={orders} />

      {/* Recent Orders Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Recent Orders</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Latest customer purchases placed on Honokai</p>
          </div>
          <Link to="/admin/orders" className="btn btn-secondary btn-sm">
            View All Orders ({totalOrders}) <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem' }}>
                    No orders recorded yet.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong style={{ color: 'var(--color-primary)' }}>{order.id}</strong>
                    </td>
                    <td>
                      <div>{order.customerName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{order.customerEmail}</div>
                    </td>
                    <td>{formatDate(order.orderDate)}</td>
                    <td>
                      <strong>{formatCurrency(order.totalAmount)}</strong>
                    </td>
                    <td>{order.paymentMethod}</td>
                    <td>
                      <span className={`badge badge-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Link to={`/admin/orders/${order.id}`} className="btn btn-secondary btn-sm">
                        <Eye size={14} /> Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
