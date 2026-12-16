# Happy Trails Hiking

A website introducing Happy Trails Hiking and its mission to connect hikers with one another and their communities back home.

## Preview locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

To preview the production build with Express, run the following and open `http://127.0.0.1:3000`.

```sh
npm run build
npm start
```

React renders both pages to HTML at build time. Vite also builds the interactive trail map at `/demo/`, including its map image and photos. Express and GitHub Pages both serve the files from `dist/`.

## Publish to GitHub Pages

1. In the GitHub repository, select **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Commit the site files and push your changes to `main`. The workflow builds and publishes the contents of `dist/`. You can also run **Deploy to GitHub Pages** manually from the **Actions** tab.
3. Open the URL shown in the workflow’s deployment or on the repository’s **Settings → Pages** screen.

## Update the site

Edit the page copy in `src/App.jsx`, the title and description in `index.html`, and the layout in `src/site.css`. The site serves optimized WebP copies of the provided photo from `public/`.
