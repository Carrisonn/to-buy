import { saveProducts, getProducts } from './storage.js'
import { renderList, formatProduct, setUpEvents } from './dom.js'

export function setUp() {
  const { products } = useState()

  setUpEvents()
  renderList(products)
}

function useState() {
  let products = getProducts()

  function setProducts(newState) {
    products = sortProducts(newState)

    saveProducts(products)
    renderList(products)
  }

  return {
    products,
    setProducts
  }
}

export function handleSubmit(event) {
  event.preventDefault()
  const { target } = event

  const product = new FormData(target).get('product').trim()
  if (!product) return alert('No has añadido ningún producto, estúpido')

  addProduct({
    id: crypto.randomUUID(),
    product: formatProduct(product)
  })

  target.reset()
}

function addProduct(product) {
  const { products, setProducts } = useState()
  const newProducts = [...products, product]

  setProducts(newProducts)
}

export function deleteProduct(id) {
  const { products, setProducts } = useState()
  const newProducts = products.filter(product => product.id !== id)

  setProducts(newProducts)
}

function sortProducts(array) {
  return array.toSorted((a, b) => a.product.localeCompare(b.product, 'es'))
}