// 第十一道题：字面量类型
//
// 题目
//
// 编写一个按钮样式管理程序。
//
// 按钮尺寸只允许三种：
// - small
// - medium
// - large
//
// 要求：
// 1. 定义按钮尺寸的类型。
// 2. 编写 getButtonWidth 函数，根据尺寸返回宽度。
// 3. small 返回 80。
// 4. medium 返回 120。
// 5. large 返回 160。
// 6. 分别测试三种尺寸。

type button = 'small' | 'medium' | 'large'

function getButtonWidth(size: button): number {
  if (size === 'small') {
    return 80
  }
  if (size === 'medium') {
    return 120
  }
  return 160
}

console.log(getButtonWidth('large'))
