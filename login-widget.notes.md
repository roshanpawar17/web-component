# `login-widget.js` — Notes

## What It Is

A **self-contained Login UI Web Component** — one JS file that bundles all HTML, CSS, and JS together.
Drop it into any Angular, React, or plain HTML page with a single `<script>` tag.

---

## Usage

```html
<!-- 1. Load the script once (e.g. in index.html) -->
<script src="assets/login-widget.js"></script>

<!-- 2. Place the element wherever you need it -->
<login-widget
  primary-color="#0038ea"
  button-text="Login">
</login-widget>
```

---

## Supported Attributes

| Attribute | Default | Description |
|---|---|---|
| `primary-color` | `#6c63ff` | Button gradient + focus ring colour |
| `button-text` | `Sign In` | Label on the submit button |

Attributes are reactive — changing them at runtime re-renders the widget automatically.

---

## Events

### `login-success`
Fired on valid form submit. Bubbles through Shadow DOM into the host document.

```js
document.querySelector('login-widget')
  .addEventListener('login-success', (e) => {
    console.log(e.detail); // { email: '...', password: '...' }
  });
```

**In Angular:**
```html
<login-widget (login-success)="onWidgetLogin($event)"></login-widget>
```
```ts
onWidgetLogin(event: CustomEvent | Event): void {
  const { email, password } = (event as CustomEvent).detail;
  this.signInForm.patchValue({ username: email, password });
  this.login(); // delegates to existing API auth method
}
```

---

## Angular Setup (one-time)

### `index.html` — register before Angular boots
```html
<script src="assets/login-widget.js"></script>
```

### `login.module.ts` — allow custom element tags
```ts
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginModule {}
```

---

## File Structure

```
login-widget.js
│
├── buildTemplate(primaryColor, buttonText)
│   ├── <style>  — All CSS (Shadow DOM scoped, glassmorphism dark card)
│   └── HTML     — Card, email field, password field, toggle, submit, success msg
│
└── class LoginWidget extends HTMLElement
    ├── static observedAttributes   → ['primary-color', 'button-text']
    ├── constructor()               → attachShadow({ mode: 'closed' })
    ├── connectedCallback()         → _render() + _attachEvents()
    ├── attributeChangedCallback()  → re-render on attribute change
    ├── _render()                   → shadow.innerHTML = buildTemplate(...)
    └── _attachEvents()             → all event listeners (shadow-scoped)
```

---

## Validation Rules

| Field | Rule |
|---|---|
| Email | Must match `user@domain.tld` — validated on input + submit |
| Password | Minimum 6 characters — validated on input + submit |

Errors show inline below each field. Success banner appears on valid submit.

---

## Shadow DOM — Key Points

- **All CSS is isolated** — Angular global styles cannot override the widget's styles
- **All JS queries use the shadow root** — `root.getElementById(...)` not `document.getElementById(...)`
- **`mode: 'closed'`** — `element.shadowRoot` returns `null` from outside; code is protected
- **`composed: true`** on the CustomEvent — allows the event to cross the Shadow DOM boundary so Angular can receive it

---

## Editing the Widget

| What to change | Where |
|---|---|
| Card design (colours, layout) | `buildTemplate()` → `<style>` block |
| HTML structure | `buildTemplate()` → HTML markup |
| Validation logic | `_attachEvents()` → `isValidEmail()` / length checks |
| New attribute support | Add to `observedAttributes`, read in `connectedCallback`, pass to `buildTemplate` |
| Success action | `_attachEvents()` → `form.addEventListener('submit', ...)` |

> ⚠️ Never use `document.getElementById()` inside `_attachEvents()`.
> Always use `root.getElementById()` (where `root = this._shadow`).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `'login-widget' is not a known element` | Add `CUSTOM_ELEMENTS_SCHEMA` to your Angular module |
| Widget renders but Angular doesn't receive event | Ensure `composed: true` on the `CustomEvent` |
| Widget appears blank | Open DevTools Console — look for JS errors in `login-widget.js` |
| Angular styles leaking into widget | Confirm `attachShadow({ mode: 'closed' })` is present |
| Attribute changes not reflected | Verify attribute name is listed in `static get observedAttributes()` |
| Duplicate element definition error | Guard already present: `if (!customElements.get('login-widget'))` |
