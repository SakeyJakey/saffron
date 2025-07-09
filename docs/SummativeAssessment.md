# Saffron

Saffron is a social media designed in a similar way to Instagram.

It features posting, messaging and sending money using Solana.

## 🏃 How to Run

1. Install PostgreSQL if you do not have it already. 
1. Create a database for saffron. 
1. Create a .env from .env.example and add your database URL 
1. Install Bun if you do not have it: `npm install -g bun`
1. Install required dependencies: `bun install`
1. Push to database: `bun run db:push --force`
1. Build the project: `bun run build`
1. Run the project with `bun .`
1. Go to `localhost:3000` and create an account (or two for testing purposes) 
1. Start posting 

Alternative with Node:

1. Install PostgreSQL if you do not have it already. 
1. Create a database for saffron. 
1. Create a .env from .env.example and add your database URL 
1. Install required dependencies: `npm install`
1. Push to database: `npm run db:push --force`
1. Build the project: `npm run build`
1. Run the project with `node .`
1. Go to `localhost:3000` and create an account (or two for testing purposes) 
1. Start posting 

## 🧾 Features Specification

### Accounts

- Ability to create accounts 
- Ability to log in 
- Ability to add information (like bio and profile picture) to accounts 

### Posting

- Ability to post images 
- Ability to add a caption and location 

### Social Features

- Ability to like other people’s posts 
- Ability to comment on other people’s posts 
- Dynamic feed with algorithm 

### Direct Messaging

- Ability to send messages to other users with live updates 
- Ability to share posts with other users 
- History of messages, posts and payments exchanged 

### Crypto Integration

- Ability to send Solana using Phantom Wallet 
- Ability to link your public address to your account 

## ⚠️ Risk Assessment

| Feature	     | Risk	                                      | Mitigation                                                 | Complete? | Comments                                               |
|----------------|--------------------------------------------|---------------------------------------------------------------------|--|--------------------------------------------------------|
| Posting images | Large images that take up too much storage | Add a file size limit                                               |✅|                                                        | 
| Posting images | Files of the incorrect type                | Match the file’s mimetype against /image\\/\*/                      |✅|                                                        |
| Posting images | Inappropriate images                       | Use a service like Amazon Rekognition                               |❎| Irrelevant before deployment and at such a small scale |
| Sending money  | Loss of money                              | Ensure recipient’s address is correct by making them sign a message |✅|                                                        |

## 💻 Tech Stack

### Bun

This was selected for the following reasons:

- Created in Zig[^1]
- Low memory footprint 
- Drop in replacement for NodeJS 
- “25x faster” installs compared to npm[^2]

### TypeScript

This was selected for the following reasons:

- Less prone to errors and bugs 
- Type safety 
- Database structures can be stored as types 

### Vite

This was selected for the following reasons:

- Very fast server start 
- Optimises production build 
- Hot Module Replacement: Live changes without having to refresh 

### Svelte

This was selected for the following reasons:

Faster performance:

- No VDOM 
- Does not embed itself into the page 
- Generates the code that is required to run as a standalone bundle 

Has React’s features:

- Reactivity 
- State management 
- Conditional and iterative rendering 

Other useful features:

- Global state is built-in 
- Less boilerplate 
- Scoped CSS 

### PostgreSQL

This was selected for the following reasons:

- Powerful, balanced and simple 
- Has a vast ecosystem of tools, libraries and extensions 
- Has advanced features including full text search and PostGIS 
- Very reliable; ACID compliant 
- Can be scaled in the future 

### Drizzle ORM

This was selected for the following reasons:

- Automatically updates database migrations based on your schema defined in
  TypeScript 
- Allows you to query the database using type-safe functions 
- Built in safety against SQL injections 
- Very lightweight; 0 dependencies[^3]

## 📅 Record

Full code history can be found in the Git history.

### 28/05/25

> 880dc82

Added Phantom Wallet integration for later use in payment system

### 11/06/25

> 321bc08

I fixed some errors with $props due to a previous misunderstanding of how they
work. If the data is from the server, then it is put into data whereas if the
data is passed as a property to a component then it is named.

For example:

```ts
const {data} = $props(); /* from server code */
const {account} = $props(); /* from a property */
```

### 13/06/25

> 321bc08

For the messaging feature of the app, I wanted the messages to update live. I
found a library to handle server sent events so the server can transmit the new
messages to the client as it receives them.

### 14/06/25

> 321bc08

Finished implementing the live updating messages feature.

### 17/06/25

> 0821232

Added a conversation selector to the messages.

### 18/06/25

> 0821232

Made messages page have a separate layout and restructured application using
route groups so conversation selector is the only thing on the messaging
section of the app.

### 30/06/25

> d9e4ddc

Added ability to link Solana address to account.

### 02/07/25

> 9913b19

Added post menu, improved messaging and improved UI

Messages:

- Added message types to schema 
- Added ability to share posts as messages 

Database:

- Made references in database cascade when deleted so for example when a user
  deletes their account, their posts, likes and comments will now be deleted. 

Improved UI:

- Improved buttons 
- Improved the interface of the create page

### 03/07/25

> 474b899

Made dark mode functional and many bug fixes:

- Fixed image file type validation being inverted (only accepting files that
  aren’t not images). 
- Made location of post optional. 
- Made notifications containing messages show what type they are. 
- Made the “delete post” button in the post menu only available to the post
  owner. 

### 04/07/25

> 97283f6

<https://codeberg.org/sakey/saffron>

Added license. Uploaded the project to Codeberg.

### 05/07/25

> d8d0847

Finished payment system and added user list to the pay screen.

### 06/07/25

> d8d0847

Improved notification system by creating a separate endpoint for text
notifications so that clients that are not on the messaging screen don’t have
to parse messages and we can include information like the sender’s username
without a separate API query. This can also be used to notify the user of other
events like if their post was liked or if they receive a comment.

> d54bb23

Added a close button to the share overlay, made the image dim when sharing
instead of adding a translucent overlay which could sometimes be in the wrong
position, added icons to the post menu.

> 0445969

Fixed conversations mobile not stacking properly on mobile due to a bug where
the CSS selector for the menu toggle button was incorrect and also applied to
the conversation buttons which put them in the wrong position.

You can now no longer message or pay yourself. This was a feature for
development purposes which has been removed.

The navigation menu now automatically closes when you go to another page on
mobile.

The payment and conversation user lists are now based on mutual followers.

> 5cee566

Added ability to change your profile picture.

> 6aed142

Formatted code.

> 1cdfc8b

Removed some unnecessary imports and made profile pictures circular.

### 07/07/25

> 51a0f80

Added account deletion feature.

> 3a6e8c1

Added the Node adapter so the application is ready for production. I also
created a custom server for the adapter which uses Express as a custom to serve
the public directory which was not being updated live with the default Vite
server in the previous production builds. This also means that the application
would be able to be deployed now.

### 08/07/25

> 65cb3fc

Prepared application for Docker build by creating a Dockerfile that will work
with the Node adapter.

## 🧪 Testing (local hosting pre-deployment)

My iterative testing method was to add a new feature, run it on the local
server, test it on the browser to try and find any issues with the feature, and
fix the code if required. I repeat this until the feature is satisfactory. If I
didn’t fix the feature immediately, I would put it into a to-do list so I
wouldn’t forget about the issue and I could fix it later. To test mobile
features, I would shrink the screen down to a mobile size (enough to be in the
threshold to enable the mobile CSS).

When using this testing technique, I faced some issues. If you test one feature
in isolation, It sometimes creates problems in other areas of the app. This is
why I also used this method in conjunction with terminal testing. This is where
you do large tests of the app to try and test everything. This helped me find
an issue where after I updated my notification/event system, the live messages
stopped working. If I didn’t do any terminal testing, many features that worked
before would be broken.

Sometimes the issue is not with the code but with another part of the system.
For example, when I tried to add the Node adapter with Express, I wasn’t able
to log in. Because the issue was not happening on the development server, I
knew it was something to do with the production environment. After looking in
the network tab of the debugger on my browser, all of the requests were being
forbidden with a message: “Cross-site POST form submissions are forbidden”.
This led me to the solution of setting the ORIGIN environment variable[^4] to
fix the CORS issue.

*A demonstration of local pre-deployment and testing can be found in the
video:* [docs/Saffron.mp4](./docs/Saffron.mp4)

## 🚀 Deployment

There are three approaches I could take if I would like to deploy:

- Use a containerisation platform and deploy to a VPS 
- Use a SvelteKit adapter 
- Use dynamic DNS service and self-host it 

### Containerisation on VPS

There are many containerisation applications like Docker, Podman and
Kubernetes. Docker is very popular and widely adopted so I will use it for my
example along with Vultr as the hosting provider because it is affordable
(~£1.60/month for an IPv4 server).

I have already created a Dockerfile and a .dockerignore file so the project is
ready to be built as a docker image.

1. Install Docker on your instance.
1. Install Docker Compose.
1. Clone the repository: `git clone "https://codeberg.org/sakey/saffron"`
1. Navigate to where you cloned it.
1. Build the image with `docker build -t saffron .`
1. Run the image with `docker run -d -p 3000:80 saffron .` (3000:80 maps the
container port to the host port).
1. If you would like to use SSL, you could set up a reverse proxy like Nginx.

The downsides of this system are that you will have to redeploy the application
manually unless you get a CI/CD system set up.

### SvelteKit Adapter

SvelteKit includes a variety of “adapters” which allow you to tailor your
application for your specific environment.

Some of these are more general (like the node adapter) but some of them make
Svelte work for serverless platforms including:

- Netlify 
- Vercel 
- Cloudflare 

In this example I am going to use the Vercel adapter.

1. Install the adapter with `bun add -d @sveltejs/adapter-vercel`.
1. Change the first line on `svelte.config.js` use the adapter. 
1. Push your code to GitHub (or you can set it up using another Git provider
like Codeberg through the Vercel CLI). 
1. Create a new project on Vercel and connect to GitLab. 
1. Finish setting up the project by following the instructions. 
1. Use Supabase to handle the database.
1. Link database URL environment variable to Supabase. 
1. Deploy your project. 

This approach is relatively easy to setup and deploy and Vercel manages scaling
and infrastructure for you. The downside of this is that it is harder to debug
as you cannot SSH into Vercel like a traditional server.

### Self Host with DDNS

For me, this approach seems like the easiest option while the project is at a
small scale. I would remain fully in control of the server and the only cost is
for the domain. For this example, I am going to use Alpine Linux as it is a
very small and lightweight distro which is well-suited for servers. For this
approach you need to:

1. Download an ISO for Alpine Linux. 
1. Follow the instructions on their wiki to install it. 
1. Install and setup PostgreSQL. 
1. Create a database for Saffron. 
1. `curl -fsSL https://bun.sh/install | bash`
1. Add these to your .bashrc: `export BUN_INSTALL="$HOME/.bun"` and `export
   PATH="$BUN_INSTALL/bin:$PATH"`
1. `git clone https://codeberg.org/sakey/saffron`
1. Set up your environment variables.
1. `bun run db:push --force`
1. `bun run build`
1. `bun .`

## ✍️ Evaluation

### Notification System

My notification system uses Server-Sent Events (SSE) to send the notifications
and new messages to the user. At first, I tried implementing a system with a
message queue that gets processed every tick for every client but it was
unreliable and sometimes dropped messages. Later on I improved upon it by
creating a queueless, tickless system where every message immediately gets sent
to the client by storing the clients in a map rather than having a queue for
each individual client.

### UI

I think my UI was appealing and user friendly. It used shadows, rounded corners
and flat colours to create a material-design-like interface. To expand on this
project in the future, I will most likely use a UI component library like
shadcn for a more unified design but I wanted to instead practice my CSS skills
for this project. My dark mode was simple, only using the CSS light-dark
feature to change the colours based on the user’s browser preferences. Although
this approach does not let you add a separate dark mode option in a settings
page, it is not too complicated.

### Areas for Improvement

To simplify the complexity of the properties passed to the components, I could
have utilised the Svelte context feature which “allows components to access
values owned by parent components without passing them down as props” For
example, instead of passing conversations from Home -> Feed -> Post, I could
have set it as context in Home and then used it in Post. 

Another useful addition would have been asymmetric key encryption for the
messages because currently, the messages are stored as plaintext in the
database which is not best practice in case of a security breach.

Adjusting to the workflow of Git at the beginning of the project would have
been more helpful to look back on the history because the first couple of
commits are very big. Nearing the end, I started making commits more frequently
which creates a helpful backup in case of a destructive action like deleting
the src directory. Using features of Git like branching could help in the
future for example when I am implementing shadcn for the UI.

Almost every social media includes a group chat feature which I did not code.
To implement this, I could replace the recipient ID with a reference to a group
chat ID which in a groups table. This table would need an ID column and a user
ID reference column.

### Future Targets

In the future, I also aim to add other endpoints to the API to fully finish it.
It is currently used for liking posts, commenting and other small actions but
other additional actions like account creation and posting are handled through
a form. By also having endpoints for these operations it would allow developers
to create other applications that interface with Saffron. This could, for
example, be used to create a mobile app or a random wallpaper selector.

Stories is a feature which I could implement in the future. If I did implement
them I would have to consider how to create the player interface and how to
stream the videos from the server. A similar approach could be taken to create
a short-form video feature like Reels.

### Conclusion

Overall, using Svelte has been a promising and enjoyable start to using
Javascript. It is the most popular language for professional developers[^5]
which will provide many job opportunities in the future. Although the features
are currently limited, I plan to expand on this project and eventually deploy
it publicly. Learning SQL has also been a useful skill that I can continue to
develop and apply it to other projects. This project has taught me about how
versatile Javascript is and has demonstrated some of its many uses.

## 🔗 References

[^1]: <https://bun.sh/docs>

[^2]: <https://bun.sh/docs/cli/install>

[^3]: <https://orm.drizzle.team/docs/overview#serverless>

[^4]: <https://stackoverflow.com/a/73821896>

[^5]:
<https://survey.stackoverflow.co/2024/technology#most-popular-technologies-language-prof>
