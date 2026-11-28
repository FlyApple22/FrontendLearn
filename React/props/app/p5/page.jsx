const { useEffect } = require('react')

function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: '学习 props' },
    { id: 2, title: '完成 React 作业' },
    { id: 3, title: '复习 map 渲染' }
  ])
  function handleDelete(id) {
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }
  return (
    <>
      <TodoList todos={todos} handleDelete={handleDelete} />
    </>
  )
}

function TodoList({ todos, handleDelete }) {
  return (
    <>
      {todos.map((item) => (
        <TodoItem key={item.id} title={item.title} handleDelete={handleDelete} />
      ))}
    </>
  )
}

function TodoItem({ key, title, handleDelete }) {
  useEffect(
    () => {
      //副作用代码
      return () => {
        //清理副作用代码
      }
    },
    [
      //依赖项:1.不写数组；2.数组为空（组件第一次提交执行，后续不执行）；3.指定依赖项
    ]
  )
  return (
    <>
      <div>任务名称：{title}</div>
      <button
        onClick={() => {
          handleDelete(key)
        }}></button>
    </>
  )
}
