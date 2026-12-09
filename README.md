# appstore-website
AppStore website - Git &amp; GitHub team lab

## Branching Convention

We never commit features directly to `main`. Every change is made on a short-lived branch named `<type>/<short-description>`, where type is `feature/` (new pages or functionality), `fix/` (bug fixes) or `chore/` (cleanup / config), e.g. `feature/home-page`, `fix/navbar-link`, `chore/cleanup`. Each branch is merged into `main` only through a reviewed Pull Request that references its GitHub Issue.

## Project Structure

- `index.html` – Home page and navigation
- `product.html` – Featured apps
- `contact.html` – Contact Us page with a form
- `css/style.css` – Basic styling
- `js/script.js` – Simple interactive behavior
