import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  await prisma.user.createMany({
    data: [
      {
        username: "admin",
        fullname: "Admin User",
        password: "admin",
        provider: "credentials",
        role: "admin",
      },
      {
        username: "juan",
        fullname: "Juan Pérez",
        password: "123456",
        provider: "credentials",
        role: "user",
      },
    ],
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
