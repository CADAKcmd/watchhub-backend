const Order = require("../models/order");

// ✅ Create Order
exports.createOrder = async (req, res) => {
  try {
    const { items, totalPrice, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    if (!totalPrice || totalPrice <= 0) {
      return res.status(400).json({ message: "Invalid total price" });
    }
    if (!shippingAddress) {
      return res.status(400).json({ message: "Shipping address is required" });
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      totalPrice,
      // Accept both object and string format from Flutter
      shippingAddress: typeof shippingAddress === "string"
        ? { addressLine: shippingAddress }
        : shippingAddress,
    });

    res.status(201).json({ order });  // ✅ wrap in { order } so Flutter can find it
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get My Orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });  // newest first
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};