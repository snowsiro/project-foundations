# Pack: AI-generated images, video and voice

For apps that generate pictures (posters, product shots in a setting, illustrations), illustrations, product shots, video or voice.

- **Generate on a fixed base you own.** Keep reference sheets (a style board, a layout grid, base characters if any) in the project and always edit on top of them. Never put another artist's work, another service's name or a real person in the prompt or reference. *Why: consistency comes from the base, not from the prompt, and borrowed references carry rights you don't have.*
- **A label for every generated asset:** tool, model, prompt, base used, date, who reviewed it. Keep it next to the file or in a manifest.
- **Automated checks, then one human look** before an asset joins the library (size, background, framing, no text or logos in the image). Images users generate are not added to the shared library automatically.
- **No real people's likeness** (celebrities, staff, customers), no real logos, no news photos. Photos of real people are not used as a base, even with permission, unless the person explicitly decides otherwise for their own image.
- **Say it's generated.** Previews show "AI preview, the real product may look different". *Why: a generated preview is a promise about how the real thing looks that you can't fully keep.*
- **Budget:** generation costs money. Write a monthly limit in a config file, check it before each call, and stop with a clear message at the limit. Cache results; don't regenerate what you have.
- **Graphics in code where possible:** backgrounds, frames and decorations drawn with CSS/SVG cost nothing and stay consistent.
- **Big files** go to object storage or releases, not git. Check the size before committing.
- Put the open questions in the PRD: which tool and model, cost per image, what happens when generation fails or is slow (show a placeholder and a retry).
