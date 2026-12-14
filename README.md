# Steps to Build this Project

## 1. Start by creating a React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## 2. Create your repository Github to host your project

If you want to build a website with a custom domain, use `user.github.io` as the project name, with `user` being your GitHub handle.

## 3. Start building your website and visualize it thanks to GitHub Pages

To do so, run the commands explained in the [tutorial](https://github.com/gitname/react-gh-pages), and don't forget to set the publishing link on the `gh-pages` branch!

You'll have to do a `npm run deploy` each time to update the `gh-pages` branch.

## 4. Add a Custom Domain to GitHub Pages

I used hostinger and followed this [tutorial](https://dev.to/sidmohanty11/how-to-add-a-custom-domain-to-github-pages-hostinger-edition-p4p)

## 5. Last step if a white page occurs

Make sure to not forget the https in the `homepage` field of the `package.json` was enough for me.

Also, add a `?` after the `favico.ico` to make it visible: `<link rel="icon" href="favicon.ico?" />`.

*ALSO* if `npm run deploy` reset the custom domain, add the CNAME file in your public folder with the domain name.


Visit my webpage here: [pavloffulysse.com](https://pavloffulysse.com/)

## Local development

- `npm ci` installs the locked dependencies.
- `npm start` starts Vite (the terminal prints the local URL).
- `npm test` runs the test suite once.
- `npm run build` writes the production site and its GitHub Pages fallback to `build/`.

The homepage opens on Papers (`/`). Writing is at `/writing` and Talks is at `/talk`.
Existing links to `/posts`, `/talks`, and `/cv` still open Writing, Talks, and the CV PDF, respectively.
Update the lists in `src/content.js`.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
