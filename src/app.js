import { saveProducts, getProducts } from './storage.js'
import { renderList, formatProduct, setUpEvents } from './dom.js'

let products = getProducts()

export function setUp() {
  setUpEvents()
  renderList(products)
}

function setProducts(newState) {
  products = sortProducts(newState)

  saveProducts(products)
  renderList(products)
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

export function handleSearch({ target }) {
  const filteredProducts = products.filter(({ product }) => {
    return product.toLowerCase().includes(target.value.toLowerCase().trim())
  })

  renderList(filteredProducts)
}

function addProduct(product) {
  const newProducts = [...products, product]

  setProducts(newProducts)
}

export function deleteProduct(id) {
  const newProducts = products.filter(product => product.id !== id)

  setProducts(newProducts)
}

function sortProducts(array) {
  return array.toSorted((a, b) => a.product.localeCompare(b.product, 'es'))
}