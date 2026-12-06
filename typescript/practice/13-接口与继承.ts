// 第十三道题：接口与继承
//
// 题目
//
// 编写一个用户权限信息管理程序。
//
// 系统中有普通用户和管理员两类人员。
//
// 要求：
// 1. 使用 interface 定义 User 接口，包含 id、username 和 email。
// 2. 定义 Admin 接口，继承 User。
// 3. 管理员额外具有 permissions 属性，类型为字符串数组。
// 4. 创建一个普通用户对象和一个管理员对象。
// 5. 编写 printUser 函数打印普通用户信息。
// 6. 编写 printAdmin 函数打印管理员信息及其权限。

interface User {
  id: number
  username: string
  email: string
}

interface Admin extends User {
  permissions: string[]
}

let user: User = { id: 1, username: 'xiaoming', email: '' }
let admin: Admin = { id: 2, username: 'Allen', email: '', permissions: ['1', '2', '3'] }

function printUser(profile1: User): void {
  console.log(profile1.username)
  console.log(profile1.email)
}

printUser(user)
