function App() {
  const name = '张三'
  const age = 20
  const className = '软件1班'
  return (
    <>
      <StudentCard name1={name} age2={age} className={className} />
    </>
  )
}

function StudentCard({ name1, age2, className }) {
  return (
    <>
      <p>学生姓名：{name1}</p>
      <p>年龄：{age2}</p>
      <p>班级：{className}</p>
    </>
  )
}
