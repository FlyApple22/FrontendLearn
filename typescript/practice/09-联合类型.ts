// 第九道题：联合类型
//
// 题目
//
// 编写一个用户编号管理程序。
//
// 系统中存在两种用户编号：
// - 普通用户使用数字编号，例如 1001。
// - 第三方登录用户使用字符串编号，例如 "github_1001"。
//
// 要求：
// 1. 定义一个用户编号变量，允许保存数字或者字符串。
// 2. 初始值为 1001。
// 3. 输出编号。
// 4. 将编号修改为 "github_1001"。
// 5. 再次输出编号。
// 6. 定义一个用户昵称变量，允许保存字符串或者 null，初始值为 null，随后修改为 "小明"。

let userNumber: number | string = 1001
userNumber = 'github_1001'
console.log(userNumber)

let userName: string | null = null
userName = '小明'
console.log(userName)
