// 练习1：获取当前时间戳
// 请获取当前时间的时间戳，并输出到控制台。
// let now = new Date();
// console.log(now);

// 练习2：计算两个时间相差多少秒
// 已知两个时间：

// - `2026-04-18 10:00:00`
// - `2026-04-18 10:01:30`

// 请计算这两个时间相差多少秒。
// let now = new Date('2026-04-18 10:00:00');
// let date = new Date('2026-04-18 10:01:30');
// let diff = date - now;
// console.log(diff / 1000);

// 练习3：计算距离某个日期还有多少天
// 假设今天是当前时间，请计算距离 `2026-05-01 00:00:00` 还有多少天。
// let now = new Date();
// let date = new Date('2026-05-01 00:00:00');
// let diff = date - now;
// console.log(Math.ceil(diff / (1000 * 60 * 60 * 24)));

// 练习4：把秒数换算成“时分秒”
// 已知一个时间差为 `7265` 秒，请把它转换成：

// - 多少小时
// - 多少分钟
// - 多少秒

// 最终输出格式：
let hour = Math.ceil(7265 / (60 * 60));
console.log(hour);
let minute = Math.ceil(7265 / 60);
console.log(minute);

// 练习5：随机生成一个未来时间，计算还剩多少分钟
// 请随机生成一个 **1 到 120** 之间的整数，表示“未来多少分钟后”。
// 然后基于当前时间，创建一个未来时间，并计算“距离这个未来时间还剩多少分钟”。
let time = Math.floor(Math.random() * 120) + 1;
console.log(time);
let now = new Date();
let b = now.getTime();
let a = time * (1000 * 60) + b;
let diff = a - b;
console.log(diff / (1000 * 60));
