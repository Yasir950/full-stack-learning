const Vehicle = require("../models/vehicleModal");
const { statuses } = require("../data/data");
const getStatusCounts = async () => {
  try {
    // Run all countDocuments queries in parallel
    const counts = await Promise.all(
      statuses.map(async (status) => {
        const count = await Vehicle.countDocuments({ "current_status.id": status.id });
        return { ...status, count };
      })
    );
 const totalVehicles = counts.reduce((sum, s) => sum + s.count, 0);
const totalAuction = await Vehicle.aggregate([
  { $group: { _id: null, total: { $sum: "$auction_price" } } }
]);
// add total as first object in counts
counts.unshift({
  id: 0,
  name: "Total Vehicles",
  count: totalVehicles,
  total:totalAuction[0].total
});
   return counts
  }catch (error) {
    console.error("Error getting status counts:", error);
    throw error;
  }
}

module.exports = getStatusCounts;