// // 类型注解
// // let 变量名：类型 = 值

// // let userName: string = '张三'
// // let age: number = 18
// // let isStudent: boolean = true

// // 类型推断
// let userName = '张三'
// let age = 18
// let isStudent = true

// let point: number

// // 数组

// let examPoint: number[] = [90, 100, 80]
// let esamName: Array<string> = ['alan', 'bob', 'tom']

// // 元组
// let studentExam: [string, number] = ['Alan', 90]

// // 对象
// let studentProfile: {
//   readonly id: number
//   name: string
//   age: number
//   isGraduate: boolean
//   email?: string
// } = {
//   id: 10001,
//   name: 'alan',
//   age: 18,
//   isGraduate: true
// }

// // 函数
// function add(a: number, b: number): number {
//   return a + b
// }

// function printProfile(name: string, age?: number): void {
//   console.log(name, age)
// }

// // 联合类型

// let id: number | string

// // 字面量类型

// let size: 'small' | 'medium' | 'large'

// // 类型别名

// type Student = {
//   name: string
//   age: number
//   email?: string
// }

// let student01: Student = {
//   name: 'alan',
//   age: 18
// }

// // 接口
// interface StudentProfiles {
//   name: string
//   age: number
//   email?: string
// }

// // 继承

// interface StudentExamProfiles extends StudentProfiles {
//   point: number
// }
