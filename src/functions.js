import { addProduct } from './products.js'
import { renderList } from './ui.js'
import { $form } from './dom.js'

export function setUp() {
  renderList()
  $form.addEventListener('submit', handleSubmit)
}

export function handleSubmit(event) {
  event.preventDefault()

  const product = new FormData(event.target).get('product')
  if (!product) return alert('No has añadido ningún producto, estúpido')

  addProduct({ id: crypto.randomUUID(), product })
  renderList()
  $form.reset()
}

export function getElement(element) {
  return document.querySelector(element)
}