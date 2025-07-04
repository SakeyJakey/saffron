# Saffron

Saffron is a social media designed in a similar way to Instagram.
It features posting, messaging and sending money using Solana.

## Features Specification

### Accounts

- Ability to create accounts
- Ability to log in
- Ability to add information (like bio) and profile picture to accounts

### Posting

- Ability to post images
 - Risks: Large images that take up too much storage, files of incorrect type
 - Mitigations: Add a file size limit, check file type
- Ability to add a caption and location

### Social Features

- Ability to like
- Ability to comment
- Dynamic feed with algorithm

### Direct Messaging

- Ability to send messages to other users
- Ability to share posts with other users
- History of messages, posts and payments exchanged

### Crypto Integration

- Ability to send Solana using Phantom Wallet
 - Risk: Loss of money
 - Mitigation: Ensure recipient's wallet address is valid by having them sign a message
- Ability to link your public address to your account

## 💻 Tech Stack

### Bun
- Uses a very fast JavaScript engine called Zig
- Low memory footprint
- Similar to NodeJS

### TypeScript

- Less prone to errors and bugs
- Type safety
- Database structures can be stored as types

### Vite

- Very fast server start
- Optimises production build
- Hot Module Replacement: Live changes without having to refresh

### Svelte

- Faster performance:
 - No VDOM
 - Does not embed itself into the page
 - Generates the code that is required to run as a standalone bundle
- Has React's features:
 - Reactivity
 - State management
 - Conditional and iterative rendering
- And other useful features:
 - Global state is built-in
 - Less boilerplate
 - Scoped CSS

### PostgreSQL

- Powerful, balanced and simple
- Has a [vast ecosystem](https://github.com/dhamaniasad/awesome-postgres) of tools, libraries and extensions
- Has advanced features including full text search and PostGIS
- Very reliable; ACID compliant
- Can be scaled in the future

### Drizzle ORM

- Automatically updates database migrations based on your schema defined in TypeScript
- Allows you to query the database using type-safe functions
- Built in safety against SQL injections
- Very lightweight; 0 dependencies

## 🧾 Record

### 28/05/25
Added Phantom Wallet integration for later use in payment system

### 13/06/25
For the messaging feature of the app, I wanted the messages to update live. I found [a library](https://github.com/razshare/sveltekit-sse) to handle server sent events so the server can transmit the new messages to the client as it receives them.

### 14/06/25
Finished implementing the live updating messages feature.

### 17/06/25
Added a conversation selector to the messages.

### 18/06/25
Made messages page have a separate layout and restructured application
using route groups so conversation selector is the only thing on the
messaging section of the app.

### 30/06/25
Added ability to link Solana address to account.

### 02/07/25
Added post menu, improved messaging and improved UI

Messages:
- Added message types to schema
- Added ability to share posts as messages

Database:
- Made references in database cascade when deleted so for
example when a user deletes their account, their posts, likes
and comments will now be deleted.

Improved UI:
- Improved buttons
- Improved create UI

### 03/07/25
Many bug fixes and made dark mode functional.

### 04/07/25
Uploaded the project to GitHub.

## 🚀 Deployment

There are three approaches I could take if I would like to deploy:
- Use a containerisation platform and deploy to a VPS
- Use a SvelteKit adapter
- Use dynamic DNS service and self-host it

### Containerisation on VPS

There are many containerisation applications like Docker, Podman and Kubernetes.
Docker is very popular and widely adopted so I will use it for my example along with
Vultr as the hosting provider because it is affordable
(~£2.60/month for an IPv4 server).

First, create a Dockerfile (an example is in the docs directory)

The downsides of this system are that you will have to redeploy manually
unless you get a CI/CD system set up

### SvelteKit Adapter

SvelteKit includes a variety of "adapters" which allow you to tailor your
application for your specific environment.
It has some official and other community adapters including:
- Netlify
- Vercel
- Cloudflare
- Bun

In my example I am going to use the Bun adapter and deploy to Railway through GitHub.
1. Install the adapter with `bun add -d svelte-adapter-bun`.
1. Change the first line on `svelte.config.js` use the adapter.
1. Push your code to GitHub.
1. Create a new project on Railway and select Deploy from GitLab.
1. Finish setting up the project by following the instructions.
1. On your project, add PostgreSQL as a service.
1. Link environment variables to the database.
1. Deploy your project.

This approach is relatively easy to setup and deploy.
Railway also manages scaling and infrastructure for you.
The downside of this is that you are locked in to Railway and it is
harder to debug as you cannot SSH into the platform like a traditional server.

