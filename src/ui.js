import { getProducts, handleDelete } from './products.js'
import { $list, emptyListHTML, deleteSVG } from './dom.js'

export function renderList() {
  const products = getProducts()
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
    deleteButton.innerHTML = deleteSVG
    deleteButton.addEventListener('click', () => {
      handleDelete(id)
      renderList()
    })

    containerProduct.append(productName, deleteButton)
    $list.append(containerProduct)
  }
}