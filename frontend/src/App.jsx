import './App.css'
import { useEffect, useState } from 'react'
import Chatbot from './Chatbot'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
function App() {
  const [prediction, setPrediction] = useState(null)
  const [stockCode, setStockCode] = useState('10002')
  const [predictionLoading, setPredictionLoading] = useState(false)
  const [overview, setOverview] = useState(null)

useEffect(() => {
  fetch('http://127.0.0.1:8000/analytics/overview')
    .then((response) => response.json())
    .then((data) => setOverview(data))
    .catch((error) => console.error('API Error:', error))
}, [])
const [monthly, setMonthly] = useState([])

useEffect(() => {
  fetch('http://127.0.0.1:8000/analytics/monthly')
    .then((response) => response.json())
    .then((data) => setMonthly(data))
    .catch((error) => console.error('Monthly API Error:', error))
}, [])
const [products, setProducts] = useState([])
const [productSearch, setProductSearch] = useState('')

useEffect(() => {
  fetch('http://127.0.0.1:8000/analytics/products?limit=10')
    .then((response) => response.json())
    .then((data) => setProducts(data))
    .catch((error) => console.error('Products API Error:', error))
}, [])
const [countries, setCountries] = useState([])
const [selectedCountry, setSelectedCountry] = useState('All')
useEffect(() => {
  fetch('http://127.0.0.1:8000/analytics/countries')
    .then((response) => response.json())
    .then((data) => setCountries(data))
    .catch((error) => console.error('Countries API Error:', error))
}, [])

const fetchPrediction = async () => {
  setPredictionLoading(true)

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/predictions/product/${stockCode}?months_ahead=1`
    )

    if (!response.ok) {
      throw new Error('Prediction request failed')
    }

    const data = await response.json()
    setPrediction(data)
  } catch (error) {
    console.error('Prediction error:', error)
    alert('Prediction load nahi ho saki. Backend check karo.')
  } finally {
    setPredictionLoading(false)
  }
}
const filteredCountries =
  selectedCountry === 'All'
    ? countries
    : countries.filter((country) => country.Country === selectedCountry)
    const filteredProducts = products.filter((product) =>
  product.Description?.toLowerCase().includes(productSearch.toLowerCase()) ||
  String(product.StockCode).toLowerCase().includes(productSearch.toLowerCase())
)

  return (
    <div className="dashboard">
      <header className="header">
        <h1>StockPulse Lite</h1>
        <p>Retail Sales Analytics Dashboard</p>
      </header>

      <main>
                <section className="prediction-section">
          <h2>Product Revenue Prediction</h2>

          <div className="prediction-controls">
            <input
              type="text"
              value={stockCode}
              onChange={(e) => setStockCode(e.target.value)}
              placeholder="Enter Product Code"
            />

            <button onClick={fetchPrediction} disabled={predictionLoading}>
              {predictionLoading ? 'Predicting...' : 'Predict Revenue'}
            </button>
          </div>

          {prediction && (
            <div className="prediction-card">
              <h3>Prediction Result</h3>
              <p>Product Code: {prediction.stock_code}</p>
              <p>Last Actual Month: {prediction.last_actual_month}</p>
              <p>Prediction Month: {prediction.prediction_month}</p>
              <p>Last Actual Revenue: ${prediction.last_actual_revenue.toLocaleString()}</p>
              <p>Predicted Revenue: ${prediction.predicted_revenue.toLocaleString()}</p>
            </div>
          )}
        </section>
        <section className="stats">
          <div className="stat-card">
  <h3>Total Revenue</h3>
  <p>
    {overview ? `$${overview.total_revenue.toLocaleString()}` : 'Loading...'}
  </p>
</div>

          <div className="stat-card">
  <h3>Total Orders</h3>
  <p>
    {overview ? overview.total_orders.toLocaleString() : 'Loading...'}
  </p>
</div>

          <div className="stat-card">
  <h3>Units Sold</h3>
  <p>
    {overview ? overview.total_units_sold.toLocaleString() : 'Loading...'}
  </p>
</div>

          <div className="stat-card">
  <h3>Active Customers</h3>
  <p>
    {overview ? overview.active_customers.toLocaleString() : 'Loading...'}
  </p>
</div>
        </section>
        <section className="monthly-section">
  <h2>Monthly Sales Analysis</h2>
  <div className="chart-container">
  <ResponsiveContainer width="100%" height={350}>
    <LineChart data={monthly}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="YearMonth" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="Revenue"
        stroke="#2563eb"
        strokeWidth={3}
      />
    </LineChart>
  </ResponsiveContainer>
</div>

  <div className="monthly-list">
    {monthly.map((item) => (
      <div className="monthly-card" key={item.YearMonth}>
        <h3>{item.YearMonth}</h3>
        <p>Revenue: ${item.Revenue.toLocaleString()}</p>
        <p>Orders: {item.Total_Orders.toLocaleString()}</p>
      </div>
    ))}
  </div>
</section>
<section className="products-section">
  <h2>Top 10 Products</h2>
  <input
  type="text"
  placeholder="Search product name or code..."
  value={productSearch}
  onChange={(e) => setProductSearch(e.target.value)}
/>

  <div className="products-list">
    {filteredProducts.map((product) => (
      <div className="product-card" key={product.StockCode}>
        <h3>{product.Description}</h3>
        <p>Product Code: {product.StockCode}</p>
        <p>Revenue: ${product.Total_Revenue.toLocaleString()}</p>
        <p>Units Sold: {product.Total_Units.toLocaleString()}</p>
      </div>
    ))}
  </div>
</section>
<section className="countries-section">
  <h2>Country-wise Sales</h2>
  <select
  value={selectedCountry}
  onChange={(e) => setSelectedCountry(e.target.value)}
>
  <option value="All">All Countries</option>
  {countries.map((country) => (
    <option key={country.Country} value={country.Country}>
      {country.Country}
    </option>
  ))}
</select>

  <div className="countries-list">
    {filteredCountries.map((country) => (
      <div className="country-card" key={country.Country}>
        <h3>{country.Country}</h3>
        <p>Revenue: ${country.Total_Revenue.toLocaleString()}</p>
        <p>Units Sold: {country.Total_Units.toLocaleString()}</p>
        <p>Orders: {country.Unique_Invoices.toLocaleString()}</p>
      </div>
    ))}
  </div>
</section>
<Chatbot />
      </main>
    </div>
  )
}

export default App