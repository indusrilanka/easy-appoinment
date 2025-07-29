export const mockServices = [
  {
    id: "SRV001",
    name: "Classic Haircut",
    description: "A timeless classic cut, tailored to your style.",
    duration: 45,
    price: 50.0,
  },
  {
    id: "SRV002",
    name: "Beard Trim",
    description: "Shape and line-up for a sharp-looking beard.",
    duration: 20,
    price: 25.0,
  },
  {
    id: "SRV003",
    name: "Luxury Shave",
    description: "Hot towel shave with premium products.",
    duration: 30,
    price: 40.0,
  },
  {
    id: "SRV004",
    name: "Hair Coloring",
    description: "Professional hair coloring service.",
    duration: 90,
    price: 120.0,
  },
];

export const mockAppointments = [
  {
    id: "APT001",
    customerName: "John Doe",
    service: "Classic Haircut",
    staff: "Alex Johnson",
    dateTime: new Date(new Date().setHours(10, 0, 0, 0)),
    status: "Confirmed",
  },
  {
    id: "APT002",
    customerName: "Jane Smith",
    service: "Hair Coloring",
    staff: "Maria Garcia",
    dateTime: new Date(new Date().setHours(11, 30, 0, 0)),
    status: "Confirmed",
  },
  {
    id: "APT003",
    customerName: "Mike Williams",
    service: "Beard Trim",
    staff: "Alex Johnson",
    dateTime: new Date(new Date().setHours(14, 0, 0, 0)),
    status: "Confirmed",
  },
  {
    id: "APT004",
    customerName: "Sarah Brown",
    service: "Luxury Shave",
    staff: "David Chen",
    dateTime: new Date(new Date().setHours(15, 0, 0, 0)),
    status: "Pending",
  },
];
