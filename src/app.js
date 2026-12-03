import { $form, $list, $productCounter, deleteSVG, emptyListHTML } from './dom.js'

export function setUp() {
  const products = getProducts()

  $form.addEventListener('submit', handleSubmit)
  renderList(products)
}

function handleSubmit(event) {
  event.preventDefault()

  const product = new FormData(event.target).get('product').trim()
  if (!product) return alert('No has añadido ningún producto, estúpido')

  addProduct({
    id: crypto.randomUUID(),
    product: formatProduct(product)
  })

  $form.reset()
}

function addProduct(product) {
  const products = getProducts()
  const newProducts = [...products, product]

  localStorage.setItem('Products', JSON.stringify(newProducts))
  renderList(newProducts)
}

function deleteProduct(id) {
  const products = getProducts()
  const filteredProducts = products.filter(product => product.id !== id)

  localStorage.setItem('Products', JSON.stringify(filteredProducts))
  renderList(filteredProducts)
}

function renderList(products) {
  $productCounter.textContent = products.length

  if (products.length === 0) return $list.setHTMLUnsafe(emptyListHTML)

  while ($list.firstChild) {
    $list.removeChild($list.firstChild)
  }

  for (const { id, product } of products) {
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
}

function getProducts() {
  return JSON.parse(localStorage.getItem('Products')) ?? []
}

function formatProduct(product) {
  return product.slice(0, 1).toUpperCase() + product.slice(1)
}