// 1-topshiriq Ixtiyoriy Maydon
// interface IProfile {
//   username: string;
//   bio: string;
//   avatarUrl?: string;
// }
// function getAvatar(profile: IProfile): string {
//   return profile.avatarUrl || "default.png";
// }
// console.log(getAvatar({ username: "ali", bio: "developer" }));
// console.log(
//   getAvatar({ username: "vali", bio: "designer", avatarUrl: "vali.png" })
// );
// 2-topshiriq Faqat O'qish
// interface Config {
//   readonly host: string;
//   readonly port: number;
// }
// const config: Config = { host: "localhost", port: 3000 };
// config.host = "example.com";
// Cannot assign to 'host' because it is a read-only property. Xatolik ma'lumoti readonly bo'lgani uchun ozgartirib bo'lmaydi biz readonlyni faqat o'qish uchun ishlatamiz
// 3-topshiriq Union Type
// type Status = "pending" | "active" | "inactive";
// function getStatusText(status: Status): string {
//   return status === "pending"
//     ? "Kutilmoqda"
//     : status === "active"
//     ? "Faol"
//     : "Nofaol";
// }
// console.log(getStatusText("pending"));
// console.log(getStatusText("active"));
// console.log(getStatusText("inactive"));

// 4-topshiriq Tuple
// function getUserInfo(): [string, number] {
//   return ["Dilorom", 19];
// }
// const [name, age] = getUserInfo();

// console.log(name);
// console.log(age);

// 5-topshiriqm Enum — Kunlar
// enum Day {
//   Monday,
//   Tuesday,
//   Wednesday,
//   Thursday,
//   Friday,
//   Saturday,
//   Sunday
// }

// function isWeekend(day: Day): boolean {
//   return day === Day.Saturday || day === Day.Sunday;
// }

// console.log(isWeekend(Day.Saturday));
// console.log(isWeekend(Day.Monday));

// 6-topshiriq Generic Funksiya
// function getFirst<T>(arr: T[]): T | null {
//   return arr[0] ?? null;
// }
// console.log(getFirst([10, 20, 30]));
// console.log(getFirst(["ali", "vali"]));
// console.log(getFirst([]));
// 7-topshiriq Partial — Yangilash
// interface IUser {
//   name: string;
//   age: number;
// }
// function updateUser(user: IUser, updates: Partial<IUser>): IUser {
//   return { ...user, ...updates };
// }
// const user = { name: "Ali", email: "ali@mail.com", age: 22 };
// console.log(updateUser(user, { age: 23 }));
// 8-topshiriq Record
// function wordCount(words: string[]): Record<string, number> {
//   const result: Record<string, number> = {};

//   for (const word of words) {
//     result[word] = (result[word] ?? 0) + 1;
//   }

//   return result;
// }

// console.log(wordCount(["ali", "vali", "ali", "ali"]));
// 9-topshiriq
// class Pair<T,U>{
//   constructor(
//     public first: T,
//     public second: U,
//   ){
//     this.first = first
//     this.second = second
//   }
//   swap(){
//     return new Pair(this.second, this.first)
//   }
// }
// const pair = new Pair<string, number>("salom", 42)
// console.log(pair.swap());
// 10-topshiriq Kengaytirilgan interfeys
// interface IAnimal {
//   name: string;
//   sound: string;
// }
// interface IPet extends IAnimal {
//   owner: string;
// }
// function describePet(pet: IPet): string {
//   return `${pet.owner}ning ${pet.name} isimli uy hayvoni bor, u ${pet.sound}  deydi`;
// }
// console.log(describePet({ name: "Mitti", sound: "miyov", owner: "Aziz" }));
// 11-topshiriq
// type Flyable = { fly: () => string };
// type Swimmable = { swim: () => string };
// type Duck = Flyable & Swimmable;
// const duck: Duck = {
//   fly: () => "Men uchyabman!",
//   swim: () => "Men suzayabman",
// };
// console.log(duck.fly());
// console.log(duck.swim());
// 12-topshiriq
// interface IProduct {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string | number;
// }
// type ProdectPreview = Pick<IProduct, "name" | "price">;
// const preview: ProdectPreview = {
//   name: "Kitob",
//   price: 25000,
// };
// console.log(preview);
// 13-topshiriq
// interface IProduct {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string | number;
// }
// type NewProduct = Omit<IProduct, "id">;
// let nextId = 1;
// function createProduct(product: NewProduct): IProduct {
//   return {
//     id: nextId++,
//     ...product,
//   };
// }
// console.log(
//   createProduct({
//     name: "Daftar",
//     price: 5000,
//     description: "Katak daftar",
//     category: "konstovar",
//   })
// );
// console.log(
//   createProduct({
//     name: "Qalam",
//     price: 1500,
//     description: "Qora qalam",
//     category: "konstovar",
//   })
// );
// 14-topshiriq
// interface Car{
//   brand: string
//   speed: number
// }
// interface Bike{
//   brand: string
//   gears: string
// }
// function isCar(vehicle: Car | Bike): vehicle is Car {
//   return (vehicle as Car).speed !== undefined;
// }

// function describe(vehicle: Car | Bike) {
//   if (isCar(vehicle)) {
//     console.log(`Mashina: ${vehicle.brand}, tezlik: ${vehicle.speed}`);
//   } else {
//     console.log(`Velosiped: ${vehicle.brand}, viteslar: ${vehicle.gears}`);
//   }
// }

