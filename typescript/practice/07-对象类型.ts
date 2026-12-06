// 第七道题：对象类型
//
// 题目
//
// 编写一个学生档案管理程序。
//
// 每个学生具有：
// - id：学生编号，数字，不允许修改。
// - name：学生姓名，字符串。
// - age：学生年龄，数字。
// - email：学生邮箱，字符串，可以不填写。
// - isGraduated：是否毕业，布尔值。
//
// 要求：
// 1. 直接使用对象类型定义一个学生对象，不允许使用 type 或 interface。
// 2. 学生编号为 1001，姓名为 "张三"，年龄为 20，尚未毕业。
// 3. 初始时不填写邮箱。
// 4. 修改学生年龄为 21。
// 5. 为学生添加邮箱。
// 6. 输出完整的学生信息。

let student: { id: number; name: string; age: number; email?: string; isGraduated: boolean } = {
  id: 1001,
  name: '张三',
  age: 20,
  isGraduated: false
}

student.age = 21
student.email = ''
console.log(student)
