// 第十二道题：类型别名
//
// 题目
//
// 编写一个学生信息管理程序。
//
// 要求：
// 1. 使用 type 定义学生编号类型 StudentId，允许数字或字符串。
// 2. 定义学生状态类型 StudentStatus，只允许 "active" 和 "graduated"。
// 3. 使用 type 定义 Student 对象类型，包含编号、姓名、年龄、状态和可选邮箱。
// 4. 创建两个符合 Student 类型的学生对象。
// 5. 将两个学生保存到数组中。
// 6. 遍历数组，打印所有学生的姓名与状态。

type StudentId = number | string
type StudentStatus = 'active' | 'graduated'
type Student = {
  studentId: StudentId
  studentName: string
  studentAge: number
  studentStatus: StudentStatus
  email?: string
}

let student1: Student = {
  studentId: 1,
  studentName: 'allan',
  studentAge: 18,
  studentStatus: 'active'
}

let student2: Student = {
  studentId: '二',
  studentName: 'xiaoming',
  studentAge: 18,
  studentStatus: 'graduated'
}

let studentProfile: Student[] = [student1, student2]
console.log(studentProfile)
