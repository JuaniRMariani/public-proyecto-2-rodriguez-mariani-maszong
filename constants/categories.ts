import { PuzzlePieceIcon, CogIcon, LockClosedIcon } from "@heroicons/react/24/outline"
import { Shirt, LinkIcon } from "lucide-react"


export const categories = [
  {
    title: "Gear",
    icon: CogIcon,
    items: [
      { name: "Harnesses", slug: "harnesses" },
      { name: "Helmets", slug: "helmets" },
      { name: "Climbing Shoes", slug: "climbing-shoes" },
    ],
  },
  {
    title: "Ropes, Slings & Cords",
    icon: LinkIcon,
    items: [
      { name: "Ropes", slug: "ropes" },
      { name: "Slings", slug: "slings" },
      { name: "Cords", slug: "cords" },
      { name: "Anchor Systems", slug: "anchor-systems" },
    ],
  },
  {
    title: "Hardware",
    icon: LockClosedIcon,
    items: [
      { name: "Carabiners & Quickdraws", slug: "carabiners-quickdraws" },
      { name: "Belay & Rapel Devices", slug: "safety-devices" },
      { name: "Ascenders & Poleys", slug: "ascenders-poleys" },
      { name: "Cams & Nuts", slug: "cams-nuts" },
    ],
  },
  {
    title: "Clothing",
    icon: Shirt,
    items: [
      { name: "Jackets", slug: "jackets" },
      { name: "Pants", slug: "pants" },
      { name: "Footwear", slug: "footwear" },
      { name: "Accesories", slug: "accesories" },
    ],
  },
    {
    title: "Accesories",
    icon: PuzzlePieceIcon,
    items: [
      { name: "Climbing Holds", slug: "climbing-holds" },
      { name: "Chalk", slug: "chalk" },
      { name: "Chalk Bags", slug: "chalk-bags" },
      { name: "Route Equipment", slug: "route-equipment" },
      { name: "Bouldering Pads", slug: "bouldering-pads" },
      { name: "Personal Care", slug: "personal-care" },
      { name: "Others", slug: "others" },
    ],
  },
]

export const categoryMapBySlug = categories
  .flatMap(cat =>
    cat.items.map(item => ({
      slug: item.slug,
      name: item.name,
      parentTitle: cat.title,
      icon: cat.icon,
    }))
  )
  .reduce((acc, item) => {
    acc[item.slug] = item
    return acc
  }, {} as Record<string, { name: string; parentTitle: string; icon: any }>)