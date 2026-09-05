import { renderList } from './ui.js'

export function getProducts() {
  return JSON.parse(localStorage.getItem('Products')) ?? [] // if is null returns empty array
}

export function addProduct(product) {
  const products = getProducts()
  products.push(product)

  localStorage.setItem('Products', JSON.stringify(products))
}

export function handleDelete(id) {
  const products = getProducts().filter(product => product.id !== id)
  localStorage.setItem('Products', JSON.stringify(products))
  renderList()
}