// // 第六道题：元组
// //
// // 题目
// //
// // 编写一个二维坐标管理程序。
// //
// // 要求：
// // 1. 使用元组保存一个坐标，初始位置为 (100, 200)。
// // 2. 元组的第一个元素代表 X 坐标，第二个代表 Y 坐标。
// // 3. 编写一个 movePosition 函数，接收当前坐标、X 轴移动距离和 Y 轴移动距离。
// // 4. 函数返回移动后的新坐标。
// // 5. 将坐标向右移动 50，向下移动 30。
// // 6. 输出移动前后的坐标。

// let zuoBiao: [number, number] = [100, 200]
// let X = zuoBiao[0]
// let Y = zuoBiao[1]
// function movePosition(X: number, Y: number, corrent: [number, number]): [number, number] {
//   return [corrent[0] + X, corrent[1] + Y]
// }

// let zuoBiao2 = movePosition(50, 30, zuoBiao)
// console.log(zuoBiao2)
