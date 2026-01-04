export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">motorparts</h1>
      <p className="text-lg text-gray-600">a lazada-like motorcycle parts and hardware e-commerce store with search, cart, checkout, authentication, and admin features.</p>
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>admin_panel</li>
          <li>authentication</li>
          <li>payment_integration</li>
          <li>product_search</li>
          <li>responsive_ui</li>
          <li>shopping_cart</li>
        </ul>
      </div>
    </main>
  )
}
