"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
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
// function wordCount(word: Record<string,number>){
//   return 
// }
// 9-topshiriq
class Pair {
    first;
    second;
    constructor(first, second) {
        this.first = first;
        this.second = second;
        this.first = first;
        this.second = second;
    }
    swap() {
        return new Pair(this.second, this.first);
    }
}
const pair = new Pair("salom", 42);
console.log(pair.swap());
//# sourceMappingURL=app.js.map