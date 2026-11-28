function App() {
  const title = '数学课'
  const isSelected = false
  return (
    <>
      <CourseItem title={title} isSelected={isSelected} />
    </>
  )
}

function CourseItem({ title, isSelected }) {
  return (
    <>
      <p>课程名：{title}</p>
      <CourseStatus isSelected={isSelected} />
    </>
  )
}

function CourseStatus({ isSelected }) {
  return (
    <>
      <p>选课状态：{isSelected ? '已选课' : '未选课'}</p>
    </>
  )
}
