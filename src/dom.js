import { handleSubmit, handleSearch, deleteProduct } from './app.js'

export const $ = domElement => document.querySelector(domElement)

export function renderList(products) {
  setTotalProducts(products)

  if (isEmptyList(products)) return $('.list').setHTMLUnsafe(emptyListHTML)

  cleanList()

  for (const { id, product } of products) {
    createProductCard(id, product)
  }
}

export function setUpEvents() {
  $('form').addEventListener('submit', handleSubmit)
  $('input[name="search"]').addEventListener('input', handleSearch)
}

function setTotalProducts(products) {
  $('.product_counter').textContent = products.length
}

function isEmptyList(products) {
  return products.length === 0
}

function cleanList() {
  const list = $('.list')
  while (list.firstChild) {
    list.removeChild(list.firstChild)
  }
}

export function formatProduct(product) {
  return product.charAt(0).toUpperCase() + product.slice(1)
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
  $('.list').append(containerProduct)
}

export const emptyListHTML = '<p class="empty_list">Nada que mostrar</p>'

export const deleteSVG = `
<svg width="24px" height="24px" viewBox="0 0 1024 1024" fill="#000000">
<g  stroke-width="0"></g>
<g  stroke-linecap="round" stroke-linejoin="round"></g>
<g >
<path fill="#fff" d="M160 256H96a32 32 0 0 1 0-64h256V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32V256zm448-64v-64H416v64h192zM224 896h576V256H224v640zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32zm192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32z">
</path>
</g>
</svg>
`