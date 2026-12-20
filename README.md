# shabirahmad427.github.io

Source of my academic website: https://shabirahmad427.github.io

| To change | Edit |
|---|---|
| CV page | `_pages/cv.html` |
| CV download | replace `files/Shabir_Ahmad_CV.pdf` |
| Publications | add a file in `_publications/` (copy an existing one) |
| Impact factors and quartiles | `_data/journals.yml`, once a year after the June JCR release |
| Citation counts | nothing: the page loads current counts from OpenAlex |
| Talks | `_data/talks.yml` |
| Home and research pages | `_pages/about.md`, `_pages/research.html` |
| Profile links | `_config.yml`, `_includes/profiles.html` |
| Design | `assets/css/site.css` |

GitHub Pages rebuilds the site after every push to `main`.

To preview locally (Ruby 3): `bundle install`, then `bundle exec jekyll serve`.

The home page chart and the enzyme picture on the research page (made with PyMOL) use data from https://github.com/Shabirahmad427/HiCel6A (CC BY 4.0).
