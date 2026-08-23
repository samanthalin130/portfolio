# Portfolio

Source for [samanthalin.vercel.app](https://samanthalin.vercel.app/), a case
study site for **AuraPod AI**, my master's thesis at Elisava Barcelona.

The case study covers the design problem underneath the project: a language
model that misreads someone is usually a bad autocomplete, but this system acts
on a person's nervous system, so a wrong read is a breach of trust. The page
walks through how the system was designed around that, from check-in to affect
estimation to the confirm-and-correct step that gates anything from running.

The system itself is at [aurapod-ai](https://github.com/samanthalin130/aurapod-ai).

## Build

A single hand-authored `index.html`. No framework, no build step, no
dependencies. Tailwind for layout, a small amount of vanilla JS for the
interactive state band, and imagery inlined as base64 so the page is fully
self-contained and ships as one file.

That is most of the 1.3 MB: thirteen inline JPEGs rather than any framework
weight.

Deployed on Vercel from `main`.

## Files

```
index.html    the entire site
```
