import { PrismaClient, RoomType, Weekday } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.stay.deleteMany();
  await prisma.cleaningSchedule.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.guest.deleteMany();
  await prisma.room.deleteMany();

  await prisma.room.createMany({
    data: [
      { number: "101", floor: 1, type: RoomType.SINGLE, capacity: 1, pricePerNight: 3200, phone: "10-01" },
      { number: "102", floor: 1, type: RoomType.DOUBLE, capacity: 2, pricePerNight: 4700, phone: "10-02" },
      { number: "103", floor: 1, type: RoomType.TRIPLE, capacity: 3, pricePerNight: 6200, phone: "10-03" },
      { number: "201", floor: 2, type: RoomType.SINGLE, capacity: 1, pricePerNight: 3500, phone: "20-01" },
      { number: "202", floor: 2, type: RoomType.DOUBLE, capacity: 2, pricePerNight: 5000, phone: "20-02" },
      { number: "203", floor: 2, type: RoomType.TRIPLE, capacity: 3, pricePerNight: 6700, phone: "20-03" },
      { number: "301", floor: 3, type: RoomType.SINGLE, capacity: 1, pricePerNight: 3900, phone: "30-01" },
      { number: "302", floor: 3, type: RoomType.DOUBLE, capacity: 2, pricePerNight: 5400, phone: "30-02" },
      { number: "303", floor: 3, type: RoomType.TRIPLE, capacity: 3, pricePerNight: 7100, phone: "30-03" },
    ],
  });

  await prisma.guest.createMany({
    data: [
      { passportNumber: "4510 123456", lastName: "Иванов", firstName: "Илья", middleName: "Павлович", city: "Екатеринбург" },
      { passportNumber: "4510 234567", lastName: "Смирнова", firstName: "Анна", middleName: "Олеговна", city: "Тюмень" },
      { passportNumber: "4510 345678", lastName: "Морозов", firstName: "Денис", middleName: "Игоревич", city: "Пермь" },
      { passportNumber: "4510 456789", lastName: "Кузнецова", firstName: "Мария", middleName: "Сергеевна", city: "Казань" },
      { passportNumber: "4510 567890", lastName: "Петров", firstName: "Артем", middleName: "Витальевич", city: "Тюмень" },
      { passportNumber: "4510 678901", lastName: "Соколова", firstName: "Елена", middleName: "Андреевна", city: "Москва" },
      { passportNumber: "4510 789012", lastName: "Васильев", firstName: "Никита", middleName: "Дмитриевич", city: "Челябинск" },
      { passportNumber: "4510 890123", lastName: "Орлова", firstName: "Юлия", middleName: "Максимовна", city: "Пермь" },
      { passportNumber: "4510 901234", lastName: "Федоров", firstName: "Павел", middleName: "Ильич", city: "Самара" },
      { passportNumber: "4510 012345", lastName: "Зайцева", firstName: "Ольга", middleName: "Викторовна", city: "Уфа" },
    ],
  });

  await prisma.employee.createMany({
    data: [
      { lastName: "Белова", firstName: "Наталья", middleName: "Ивановна", hiredAt: new Date("2025-09-01") },
      { lastName: "Егоров", firstName: "Степан", middleName: "Алексеевич", hiredAt: new Date("2025-10-15") },
      { lastName: "Гусева", firstName: "Лариса", middleName: "Петровна", hiredAt: new Date("2025-11-12") },
      {
        lastName: "Романов",
        firstName: "Владимир",
        middleName: "Игоревич",
        hiredAt: new Date("2025-06-20"),
        isActive: false,
        firedAt: new Date("2026-02-28"),
      },
    ],
  });

  const rooms = await prisma.room.findMany();
  const guests = await prisma.guest.findMany();
  const employees = await prisma.employee.findMany();

  const roomByNumber = new Map(rooms.map((room) => [room.number, room]));
  const guestByPassport = new Map(guests.map((guest) => [guest.passportNumber, guest]));
  const employeeByLastName = new Map(employees.map((employee) => [employee.lastName, employee]));

  await prisma.cleaningSchedule.createMany({
    data: [
      { employeeId: employeeByLastName.get("Белова")!.id, floor: 1, weekday: Weekday.MONDAY },
      { employeeId: employeeByLastName.get("Егоров")!.id, floor: 2, weekday: Weekday.MONDAY },
      { employeeId: employeeByLastName.get("Гусева")!.id, floor: 3, weekday: Weekday.MONDAY },
      { employeeId: employeeByLastName.get("Егоров")!.id, floor: 1, weekday: Weekday.WEDNESDAY },
      { employeeId: employeeByLastName.get("Гусева")!.id, floor: 2, weekday: Weekday.WEDNESDAY },
      { employeeId: employeeByLastName.get("Белова")!.id, floor: 3, weekday: Weekday.WEDNESDAY },
      { employeeId: employeeByLastName.get("Гусева")!.id, floor: 1, weekday: Weekday.FRIDAY },
      { employeeId: employeeByLastName.get("Белова")!.id, floor: 2, weekday: Weekday.FRIDAY },
      { employeeId: employeeByLastName.get("Егоров")!.id, floor: 3, weekday: Weekday.FRIDAY },
    ],
  });

  await prisma.stay.createMany({
    data: [
      {
        guestId: guestByPassport.get("4510 123456")!.id,
        roomId: roomByNumber.get("101")!.id,
        checkInDate: new Date("2026-04-18"),
      },
      {
        guestId: guestByPassport.get("4510 234567")!.id,
        roomId: roomByNumber.get("102")!.id,
        checkInDate: new Date("2026-04-19"),
      },
      {
        guestId: guestByPassport.get("4510 345678")!.id,
        roomId: roomByNumber.get("102")!.id,
        checkInDate: new Date("2026-04-20"),
      },
      {
        guestId: guestByPassport.get("4510 456789")!.id,
        roomId: roomByNumber.get("201")!.id,
        checkInDate: new Date("2026-04-16"),
      },
      {
        guestId: guestByPassport.get("4510 567890")!.id,
        roomId: roomByNumber.get("202")!.id,
        checkInDate: new Date("2026-01-10"),
        checkOutDate: new Date("2026-01-15"),
      },
      {
        guestId: guestByPassport.get("4510 678901")!.id,
        roomId: roomByNumber.get("203")!.id,
        checkInDate: new Date("2026-02-04"),
        checkOutDate: new Date("2026-02-11"),
      },
      {
        guestId: guestByPassport.get("4510 789012")!.id,
        roomId: roomByNumber.get("301")!.id,
        checkInDate: new Date("2026-03-03"),
        checkOutDate: new Date("2026-03-09"),
      },
      {
        guestId: guestByPassport.get("4510 890123")!.id,
        roomId: roomByNumber.get("302")!.id,
        checkInDate: new Date("2026-03-28"),
        checkOutDate: new Date("2026-04-03"),
      },
      {
        guestId: guestByPassport.get("4510 901234")!.id,
        roomId: roomByNumber.get("303")!.id,
        checkInDate: new Date("2026-04-05"),
        checkOutDate: new Date("2026-04-10"),
      },
      {
        guestId: guestByPassport.get("4510 012345")!.id,
        roomId: roomByNumber.get("203")!.id,
        checkInDate: new Date("2026-04-06"),
        checkOutDate: new Date("2026-04-12"),
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
