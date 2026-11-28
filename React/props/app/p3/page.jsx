function App() {
  const products = [
    { id: 1, name: '键盘', price: 199 },
    { id: 2, name: '鼠标', price: 99 },
    { id: 3, name: '显示器', price: 899 }
  ]
  return (
    <>
      <ProductList products={products} />
    </>
  )
}

function ProductList({ products }) {
  return (
    <>
      {products.map((item) => (
        <div key={item.id}>
          <p>商品名：{item.name}</p>
          <p>价格：{item.price}</p>
        </div>
      ))}
    </>
  )
}
