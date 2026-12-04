import { $form, $list, $productCounter, deleteSVG, emptyListHTML } from './dom.js'

export function setUp() {
  const products = getProducts()

  $form.addEventListener('submit', handleSubmit)
  renderList(products)
}

function handleSubmit(event) {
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
  const products = getProducts()
  const newProducts = [...products, product]

  saveProducts(newProducts)
  renderList(newProducts)
}

function deleteProduct(id) {
  const products = getProducts()
  const filteredProducts = products.filter(product => product.id !== id)

  saveProducts(filteredProducts)
  renderList(filteredProducts)
}

function renderList(products) {
  setProductsQuantity(products)

  if (isEmptyList(products)) return $list.setHTMLUnsafe(emptyListHTML)

  cleanList()

  for (const { id, product } of products) {
    createProductCard(id, product)
  }
}



function getProducts() {
  return JSON.parse(localStorage.getItem('Products')) ?? []
}

function saveProducts(products) {
  localStorage.setItem('Products', JSON.stringify(products))
}

function setProductsQuantity(products) {
  $productCounter.textContent = products.length
}

function isEmptyList(products) {
  return products.length === 0
}

function cleanList() {
  while ($list.firstChild) {
    $list.removeChild($list.firstChild)
  }
}

function formatProduct(product) {
  return product.slice(0, 1).toUpperCase() + product.slice(1)
}

function createProductCard(id, product) {
  const containerProduct = document.createElement('div')
  containerProduct.classList.add('container_product')

  const productName = document.createElement('p')
  productName.classList.add('product')
  productName.textContent = product

  const deleteButton = document.createElement('button')
  deleteButton.classList.add('delete_button')
  deleteButton.setAttribute('type', 'button')
  deleteButton.setHTMLUnsafe(deleteSVG)
  deleteButton.addEventListener('click', () => deleteProduct(id))

  containerProduct.append(productName, deleteButton)
  $list.append(containerProduct)
}