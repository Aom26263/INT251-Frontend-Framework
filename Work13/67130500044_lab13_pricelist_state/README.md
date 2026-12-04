# Lab 13 · Price List — starter (state + useEffect + declarative routes)

Starting point for Lab 13. Data is fetched with `useState` + `useEffect`,
kept in `App`, and passed down as props. Routes are declared with
`<BrowserRouter>` / `<Routes>` / `<Route>`.
The lab converts it to **data mode** (`createBrowserRouter`, loaders, actions)
— see `lab13_pricelist` for the finished version.

```bash
npm install
npm run server   # json-server  -> http://localhost:3000/products
npm run dev      # Vite         -> http://localhost:5173
npm run reset-db # restore the 5 sample products
```

| URL | Element | Data comes from |
|---|---|---|
| `/` | `<Navigate to="/products" />` | – |
| `/products` | `ProductsPage` | `products` state in `App` (`useEffect`) |
| `/products/new` | `ProductForm` | `onSave={handleCreate}` |
| `/products/:id` | `ProductForm` | `useEffect` → `getProduct(id)`, `onSave={handleUpdate}` |
| `*` | `NotFoundPage` | 404 Page not found! |
