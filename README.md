# Vinayaka's Online Space

- Hosted at https://vinayakakv.com.
- Built using https://astro.build/.
- Theme from https://edwardtufte.github.io/tufte-css/

## Running locally

```sh
bun i
bun run dev
```

The homepage embeds [Top Mountain](https://top-mountain.vinayakakv.com/) by
default in both development and production. To test changes to the
[viewer](https://github.com/vinayakakv/top-mountain), start it with `bun run dev`
in its own directory, then run `PUBLIC_TOP_MOUNTAIN_URL=http://localhost:5173/ bun run dev` here.
