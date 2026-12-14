# H54: final exclusion via the E=32 tie

Continue the [E=33 elimination](../c5-h54-tight33/README.md), with all of its hypotheses, seed generation, full extension tests and closure/linking arguments. We need only test the 382,593 induced twelve-site graphs with exactly 32 edges. The other four vertices now contribute exactly 22 edges, with at most five contacts each to the chosen maximal twelve-set.

## Tie optimization

If R has minimum degree ≤3 all four contact degrees are at most four. Since 54−32=22, all four must equal four, with all six exterior links present. Each of the four must then see any fixed minimum-degree vertex, creating a forbidden five-clique. Also, if R itself has a four-clique the first row cannot have degree four: all four rows would have degree four and constitute another four-clique.

Of all twelve-sets attaining E now choose one maximizing a secondary key. Write c(d)=13^(11−d). The primary part is the sum of c(degree) over those twelve sites; the secondary part is the sorted list of

    16 × sum of c(d) over neighboring degrees d + own degree.

Maximize lexicographically, retaining ties. These are isomorphism invariants of the twelve-set; even 16·12·13^11+11 fits unsigned 64-bit integers. Test the key whenever a replacement ties E. This includes all single-site exchanges independently on each mask and the larger exchanges in every prefix. A mask of degree d must include each site of R of degree below d. Generate each needed weight lazily. The first prefix requires no duplicate test since its constraints are already applied to the individual masks.

In particular all masks of equal degree are permitted in nonincreasing numerical order including repeats. The initial degree bound is min(5,1+minimum degree in R) by the single-site exchange.

## Result

The generator is the same as in the previous packet, split at a fixed line in its deterministic output before the E=32 filter. The two ranges are disjoint and exhaustive. See COUNTS.txt for depth visits, labeled outputs, then totals for labeled, nonisomorphic, forced-closure-consistent, linking-consistent, further cap-consistent and unused zero. Run `sh replay.sh` with the sibling packets present; no graph survives linking.

Consequently H54 is impossible, with or without a four-clique. Together with the earlier exclusions of larger H this gives **at least 67 exact pair traces** among the 120 pairs. We do not assert attainability at 67.

## Independent direct check

The [unmodified Python consistency test](../c5-h55-linking-cap/link.py) rejects **all 65 labeled outputs individually**, before isomorphism reduction or any forced-completion propagation. Thus neither the enhanced triple set nor the closure step is required for E=32. We import consistent directly because the historical command-line wrapper accepts only H55. The independent final replay verifies graph symmetry, looplessness, edge count and this rejection on every labeled output.
