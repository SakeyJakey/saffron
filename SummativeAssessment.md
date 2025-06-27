# Saffron

_The social media of the future_

## TODO

Phantom Wallet sign message 2FA

## 🧾 Record

### 28/05/25
Added Phantom Wallet integration for later use in payment system

### 13/06/25
For the messaging feature of the app, I wanted the messages to update live. I found [a library](https://github.com/razshare/sveltekit-sse) to do server sent events so the server can send the new messages as it receives them.

### 14/06/25
I finished implementing the live updating messages feature.

### 17/06/25
Added a conversation selector to the messages.

### 18/06/25
Made messages page have a separate layout.

## 💻 Tech Stack

- SvelteKit
- Faster performance:
- No VDOM
- Generates small bundles (no embedding)
- Has React's features:
- Reactivity
- State management
- Global state built-in unlike React

- PostgreSQL
- Powerful, balanced and simple
