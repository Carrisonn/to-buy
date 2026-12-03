export const $form = document.querySelector('form')
export const $list = document.querySelector('.list')
export const $productCounter = document.querySelector('.product_counter')

export const emptyListHTML = '<p class="empty_list">No hay nada listado</p>'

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