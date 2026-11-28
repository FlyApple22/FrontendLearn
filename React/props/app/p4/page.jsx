function App() {
  const user = {
    username: 'zhangsan',
    email: 'zhangsan@example.com',
    vipLevel: 'VIP3'
  }
  return (
    <>
      <UserProfile user={user} />
    </>
  )
}

function UserProfile({ user }) {
  return (
    <>
      <UserInfo user={user} />
    </>
  )
}

function UserInfo({ user }) {
  return (
    <>
      <p>用户名：{user.username}</p>
      <p>邮箱：{user.email}</p>
      <p>会员等级：{user.vipLevel}</p>
    </>
  )
}
