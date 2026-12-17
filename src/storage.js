export function getProducts() {
  return JSON.parse(localStorage.getItem('Products')) ?? []
}

export function saveProducts(products) {
  localStorage.setItem('Products', JSON.stringify(products))
}
