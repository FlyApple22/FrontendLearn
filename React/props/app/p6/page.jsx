import { useState, createContext, useContext, useRef } from 'react'

//1.创建creat context
//2.储存数据
//3.传递数据 provider
//4.读取数据 useContext

const ThemeContext = createContext('light')

function App() {
  const [theme, setTheme] = useState('light')
  function toggleTheme() {
    setTheme((currentTheme) => {
      return currentTheme === 'light' ? 'dark' : 'light'
    })
  }
  return (
    <>
      <ThemeContext value={{ theme, toggleTheme }}>
        <Page />
      </ThemeContext>
    </>
  )
}

function Page() {
  return (
    <>
      <Header />
      <Content />
    </>
  )
}

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  return (
    <>
      <h1>{theme}</h1>
      <button onClick={toggleTheme}>切换</button>
    </>
  )
}

function Content() {
  const { theme } = useContext(ThemeContext)
  return (
    <>
      <h1>{theme}</h1>
    </>
  )
}

function Test() {
  const countRef = useRef(0)
  // {
  //   current:0
  // }
  let count = 0
  const [counter, setCounter] = useState()
  //[]
  return (
    <>
      <h1>文案</h1>
    </>
  )
}
