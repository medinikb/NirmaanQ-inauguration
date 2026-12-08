# NirmaanQ inauguration

This is a one-page ceremony for a presenter and guests. The presenter selects **Please proceed for ribbon cutting.** The curtain reveals the NirmaanQ launch artwork, and the browser opens the existing cost-estimation app five seconds after the reveal. The **Opening NirmaanQ.** button on the artwork is clickable during that pause.

## Publish on GitHub Pages

You need a GitHub account and permission to manage Pages on the chosen repository. GitHub Free supports Pages in a public repository. The repository files and Pages link will be public with that setup.

1. Create a GitHub repository named `nirmaanq-inauguration`, or open the repository you intend to use. For an existing site, check the current files and publishing folder before replacing its home page.
2. On the repository’s **Code** tab, use **Add file → Upload files**. Upload the six website files alongside this guide directly into the repository’s top level, then commit the upload. You can also include this guide.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, choose **main** and **/(root)**, then select **Save**.
4. When GitHub shows **Visit site** on the Pages settings screen, open that link. For a new project repository with the suggested name, the URL will look like `https://YOUR-USERNAME.github.io/nirmaanq-inauguration/`.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## What each file does

| File | Purpose |
| --- | --- |
| `index.html` | Holds the page text, launch link and five-second pause. |
| `styles.css` | Styles the page, scales it for phones and animates the curtain, ribbon and scissors. |
| `launch.js` | Runs the ribbon-cutting sequence and opens the app. |
| `nirmaanq-official-poster.png` | Provides the official inauguration layout. |
| `nirmaanq-logo.png` | Supplies the original NirmaanQ logo for the center card. |
| `nrl-logo.jpg` | Supplies the original NRL logo for the upper-right badge. |

The page runs in the visitor’s browser. It needs a network connection for GitHub Pages and the destination app. The destination’s own access rules still apply.

## Rehearse

1. Double-click `index.html` to open a local copy.
2. Select **Please proceed for ribbon cutting.** Verify the ribbon parts, the curtain reveals the complete launch artwork and the browser opens NirmaanQ after five seconds.
3. Go back and repeat with the keyboard. Press **Tab** to focus the link and **Enter** to activate it.
4. Repeat on the published URL using the phone or presentation computer you will use on the day.

If the GitHub URL shows **404**, check the deployment status under **Actions** and confirm `index.html` sits at the top level of the selected branch. If the page is unstyled, check that the CSS, script and image sit beside `index.html`. If the app asks for sign-in or does not load, open its URL directly on the presentation computer and confirm the required access.

To change the destination, edit the `href` on the **Opening NirmaanQ.** link in `index.html`. To change the pause, edit its `data-hold-seconds` value.
