# TTFL Store — Design Notes

## Brand
The existing cart mark (black line art) on **danfo yellow**, the colour of Lagos buses.

| Token | Hex | Use |
|---|---|---|
| ink | #141414 | text, primary buttons, admin sidebar |
| danfo | #FFC400 | hero, utility bar, active states, dark-mode primary button |
| cloud-100 | #F2F2EF | product image tiles, category tiles |
| sale | #C62F1D | discounts only |
| verified | #12794A | verified badges only |

Type: Bricolage Grotesque (headings), Hanken Grotesk (everything else), self-hosted through @fontsource.

## Rules that keep it from looking generated
- No gradient washes, no tracked-out capital labels, no emoji in headings.
- Product tiles have no card border: image, price, name.
- The bus stripes appear once, under the home hero.
- Hero copy states only what the store really does.

`ember-*` in Tailwind is now the ink scale; the name is kept so older pages did not need editing.
