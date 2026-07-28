const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get Admin Dashboard Analytics & Overview Statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getAdminDashboardStats = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments({});
  const totalProducts = await Product.countDocuments({});
  const totalCustomers = await User.countDocuments({ role: 'customer' });

  // Total Revenue calculation
  const revenueAggregation = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } }
  ]);

  const totalRevenue = revenueAggregation[0] ? revenueAggregation[0].totalRevenue : 0;

  // Low stock products alert (stock < 5)
  const lowStockProducts = await Product.find({ stock: { $lte: 5 } }).select('name stock category brand images price');

  // Revenue by Month for Charts (Last 6 Months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);

  const monthlySales = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: sixMonthsAgo },
        isPaid: true
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        revenue: { $sum: '$totalPrice' },
        ordersCount: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  // Format monthly analytics for Recharts frontend consumption
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedSales = monthlySales.map((item) => ({
    month: `${monthNames[item._id.month - 1]} ${item._id.year}`,
    revenue: item.revenue,
    orders: item.ordersCount
  }));

  // Recent Orders
  const recentOrders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      totalRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      lowStockCount: lowStockProducts.length,
      lowStockProducts,
      salesChart: formattedSales,
      recentOrders
    }
  });
});

// @desc    Get all users list (Admin)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json({ success: true, data: users });
});

// @desc    Update user role (Admin)
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.role = role || user.role;
  await user.save();

  res.json({ success: true, message: `User role updated to ${user.role}`, data: user });
});

module.exports = {
  getAdminDashboardStats,
  getAllUsers,
  updateUserRole
};
