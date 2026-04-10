import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["list", "result"]

  connect() {
    this.chosen = new Set()
    this.lastPickedId = null
  }

  // Called from checkbox change event; event.target is the checkbox
  toggle(event) {
    const checkbox = event.target
    const id = checkbox.value
    const name = checkbox.parentElement.textContent.trim()
    if (checkbox.checked) {
      this.addFromCheckbox(id, name, checkbox)
    } else {
      this.removeById(id)
    }
  }

  addFromCheckbox(id, text, checkbox) {
    if (this.chosen.has(id)) return
    this.chosen.add(id)

    const li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    li.dataset.id = id
    li.textContent = text

    const removeBtn = document.createElement('button')
    removeBtn.type = 'button'
    removeBtn.className = 'btn btn-sm btn-outline-danger'
    removeBtn.textContent = 'Remove'
    removeBtn.addEventListener('click', () => this.remove(id, li))

    li.appendChild(removeBtn)
    this.listTarget.appendChild(li)
  }

  selectAll(event) {
    event.preventDefault()
    const checkboxes = Array.from(this.element.querySelectorAll('input[type="checkbox"]'))
    checkboxes.forEach(cb => {
      if (!cb.checked) {
        cb.checked = true
        // trigger addition
        const changeEvent = new Event('change', { bubbles: true })
        cb.dispatchEvent(changeEvent)
      }
    })
  }

  clearAll(event) {
    event.preventDefault()
    const checkboxes = Array.from(this.element.querySelectorAll('input[type="checkbox"]'))
    checkboxes.forEach(cb => {
      if (cb.checked) {
        cb.checked = false
        const changeEvent = new Event('change', { bubbles: true })
        cb.dispatchEvent(changeEvent)
      }
    })
  }

  remove(id, li) {
    this.chosen.delete(id)
    // uncheck corresponding checkbox if present
    const checkbox = this.element.querySelector(`input[type="checkbox"][value="${id}"]`)
    if (checkbox) checkbox.checked = false
    li.remove()
  }

  removeById(id) {
    // find the li in the selected list and remove
    const li = this.listTarget.querySelector(`li[data-id="${id}"]`)
    if (li) this.remove(id, li)
  }

  pickRandom(event) {
    event.preventDefault()
    const items = Array.from(this.listTarget.querySelectorAll('li'))
    if (items.length === 0) {
      this.showResult('No friends selected')
      return
    }

    const choice = items[Math.floor(Math.random() * items.length)]
    const id = choice.dataset.id

    // clear previous highlight
    if (this.lastPickedId) {
      const prev = this.listTarget.querySelector(`li[data-id="${this.lastPickedId}"]`)
      if (prev) prev.classList.remove('list-group-item-info')
    }

    choice.classList.add('list-group-item-info')
    this.lastPickedId = id

    const name = choice.textContent.replace('Remove','').trim()
    this.showResult(`Picked: ${name}`)

    // navigate to the pick page for the chosen friend
    const url = `/friends/${encodeURIComponent(id)}/pick`
    // small delay so user sees highlight/result before navigation
    setTimeout(() => { window.location.href = url }, 300)
  }

  showResult(text) {
    if (this.hasResultTarget) {
      this.resultTarget.textContent = text
    }
  }
}
