import { PrismaClient } from '@/lib/generated/prisma'

const prisma = new PrismaClient();

const products= [
  {
    name: "Dynamic Climbing Rope 60m",
    brand: "ClimbTech",
    price: 189.99,
    stock: 50,
    image: "https://images.unsplash.com/photo-1647897249565-bd723baf36cd?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Ropes",
    description: "High-quality dynamic rope for sport and trad climbing",
    details: "This 60m dynamic climbing rope is designed for both sport and trad climbing, offering excellent durability and performance. It features a dry treatment for enhanced water resistance and a low impact force for added safety.",
  },
  {
    name: "Climbing Harness Pro",
    brand: "GearUp",
    price: 79.99,
    stock: 30,
    image: "https://plus.unsplash.com/premium_photo-1683380297269-43aa239caaed?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Harnesses",
    description: "Comfortable and durable climbing harness",
    details: "The Climbing Harness Pro is designed for maximum comfort and safety. It features adjustable leg loops, multiple gear loops, and a padded waist belt for long climbs. Suitable for both beginners and experienced climbers.",
  },
  {
    name: "Quickdraw Set (6 pack)",
    brand: "ClimbSafe",
    price: 119.99,
    stock: 20,
    image: "https://http2.mlstatic.com/D_NQ_NP_826571-MLA84207789715_042025-O.webp",
    category: "Hardware",
    description: "Professional quickdraw set for sport climbing",
    details: "This Quickdraw Set includes 6 high-quality quickdraws with durable carabiners and strong nylon slings. Perfect for sport climbing, these quickdraws provide reliability and ease of use on the rock.",
  },
  {
    name: "Climbing Helmet",
    brand: "PeakSafety",
    price: 89.99,
    stock: 15,
    image: "https://images.unsplash.com/photo-1606231699039-3f4211407475?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Safety",
    description: "Lightweight and ventilated climbing helmet",
    details: "The Climbing Helmet is designed for maximum protection without compromising comfort. It features a lightweight construction, excellent ventilation, and an adjustable fit system. Ideal for both indoor and outdoor climbing.",
  },
  {
    name: "Chalk Bag & Belt",
    brand: "ChalkMaster",
    price: 24.99,
    stock: 100,
    image: "https://www.bfgcdn.com/1500_1500_90/335-0591-1211/ocun-lucky-belt-chalk-bag-bf.jpg",
    category: "Accessories",
    description: "Premium chalk bag with adjustable belt",
    details: "This Chalk Bag & Belt combo is perfect for keeping your hands dry while climbing. The bag features a wide opening for easy access, a secure closure, and an adjustable belt for a comfortable fit. Available in various colors.",
  },
  {
    name: "Climbing Shoes",
    brand: "RockGrip",
    price: 149.99,
    stock: 25,
    image: "https://images.unsplash.com/photo-1691616791156-5f0bf26cd35c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Footwear",
    description: "High-performance climbing shoes for all terrains",
    details: "The RockGrip Climbing Shoes are designed for optimal performance on all types of terrain. They feature a snug fit, sticky rubber soles for excellent grip, and a breathable upper material. Available in various sizes.",
  },
  {
    name: "Belay Device",
    brand: "ClimbSafe",
    price: 34.99,
    stock: 40,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_xexb5DGBFSywO2YvXQZuySTPKmafhpSERw&s",
    category: "Hardware",
    description: "Reliable belay device for safe climbing",
    details: "The ClimbSafe Belay Device is a must-have for any climber. It provides smooth rope handling and is compatible with various rope diameters. Its lightweight design and durable construction make it ideal for both sport and trad climbing.",
  },
  {
    name: "Carabiner Set (12 pack)",
    brand: "ClimbTech",
    price: 89.99,
    stock: 60,
    image: "https://media.takealot.com/covers_images/8d490e48b15e48b0a4e9f9a99c2910a8/s-pdpxl.file",
    category: "Hardware",
    description: "Assorted carabiner set for various climbing needs",
    details: "This Carabiner Set includes 12 assorted carabiners in various colors and sizes. Made from high-strength aluminum, these carabiners are perfect for quickdraws, anchors, and other climbing applications. Lightweight and durable.",
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }
  console.log("Productos creados con éxito.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
