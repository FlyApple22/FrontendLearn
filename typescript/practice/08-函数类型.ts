// 第八道题：函数类型
//
// 题目
//
// 编写一个商品订单计算程序。
//
// 要求定义三个函数：
// 1. calculateTotal：接收商品单价和数量，返回总价。
// 2. greetCustomer：接收顾客姓名和一个可选的称呼，称呼默认是 "顾客"，返回问候字符串。
// 3. printOrder：接收商品名称和总价，打印订单信息，不需要返回值。
//
// 最后调用这三个函数，输出一笔订单的信息。
// 必须为参数和返回值添加类型。

function calculateTotal(price: number, count: number): number {
  return price * count
}
console.log(calculateTotal(1, 1))

function greetCustomer(userName?: string): string {
  return userName ? '你好👋顾客' + userName : '你好👋顾客'
}
console.log(greetCustomer('zhao'))

function printOrder(productName: string, allPrice: number): void {
  console.log(productName, allPrice)
}

printOrder('电脑', 10000)
