import { LitElement, html, css } from 'lit'
import { tagName } from './definition.js'
import { DarkMode } from './theme.js'
import { webUrl } from './urls.js'

export class BlockDateUrlElement extends LitElement {
  static properties = {
    urlTemplate: { type: String },
    buttonTitle: { type: String },
    _invalidTemplate: { state: true }
  }

  static styles = css`
    :host {
      display: block;
      color-scheme: light;
    }

    :host([dark]) {
      color-scheme: dark;
    }

    form {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      margin-block-end: 1rem;
    }

    label {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    input,
    button {
      font: inherit;
    }
  `

  constructor() {
    super()
    this._invalidTemplate = false
    this._darkMode = new DarkMode(this)
  }

  willUpdate(changedProperties) {
    if (changedProperties.has('urlTemplate')) {
      this._invalidTemplate = false
    }
  }

  _submit(event) {
    event.preventDefault()
    const date = new FormData(event.currentTarget).get('date')
    const url = this.urlTemplate?.includes('{date}')
      ? webUrl(this.urlTemplate.replaceAll('{date}', date))
      : null

    if (!url) {
      this._invalidTemplate = true
      return
    }

    window.location.assign(url.href)
  }

  render() {
    return html`
      <form @submit=${this._submit}>
        <label>Date <input name="date" type="date" required /></label>
        <button type="submit">${this.buttonTitle ?? 'Open'}</button>
        ${
          this._invalidTemplate
            ? html`<span role="alert">Use an HTTP, HTTPS, or relative URL with {date}.</span>`
            : null
        }
      </form>
    `
  }
}

window.customElements.define(tagName, BlockDateUrlElement)
