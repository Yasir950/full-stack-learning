const vehicleModal = require("../models/vehicleModal");

const permissions = [
{
    "id": 1, 
    "name": "Create",
},
{
    "id": 2, 
    "name": "Modify",
},
{
    "id": 3, 
    "name": "Delete",
},
{
    "id": 4, 
    "name": "View",
}
];

const statuses = [{
    id: 1,
    name: 'New',
},
{
    id: 2,
    name: 'Picked',
},
{
    id: 3,
    name: 'At Warehouse',
},
{
    id: 4,
    name: 'Loaded',
},
{
    id: 5,
    name: 'Shipped',
},
{
    id: 6,
    name: 'Handed Over',
},
{
    id: 7,
    name: 'At Port',
},
{
    id: 8,
    name: 'Delivered',
}
]
module.exports = {permissions, statuses};