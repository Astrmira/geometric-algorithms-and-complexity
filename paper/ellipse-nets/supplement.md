# Cubic envelopes and ellipse nets

The paper compiles from main.tex alone. Work from the ancillary directory for the commands below.

## Exact finite examples

Run with Python 3.10 or newer and assertions enabled. The recursive example uses fractions from the standard library, or gmpy2 when installed. Its console messages are in Chinese. The three arguments of --case are recursion depth (including the active occurrence), active block length and maximum ordinary row length.

```sh
python -E -X utf8 -B verify_recursive_cubic_ellipses.py
python -E -X utf8 -B verify_growing_aspect.py
python -E -X utf8 -B review_growing_aspect.py
```

- The first program constructs six small tables by default. It checks the cubic and ellipse comparisons both for members and for excluded columns. Its depth is one more than the ordinary multiplicity in Section 2.
- The second checks clipped alternating traces, both choices of order, a sampling calculation, intersections, and the octal grid through side 8.
- The third independently tests interval nesting and the weighted graph bound, and computes hitting numbers from the octal coordinates through side 16.

These are finite examples of the arguments. The asymptotic proofs are in the paper.

## Replaying the Lean declarations

From the ancillary directory, with Python 3.10 or later, Git and Lean 4.36.0 (via elan or on PATH), run

~~~sh
cd lean/analysis
python -B replay.py
~~~

The manifests pin the external dependencies. The first run needs network access. The script fetches the cache for the Mathlib imports listed in `mathlib-imports.txt`, runs `lake build EpsNetsAnalysis`, then runs `lake env lean Checks.lean`. Pass `--no-cache` to skip the cache download. The local umbrella module imports only the dependencies of this paper's checks.

Compare the output with `lean-audit.txt` in the ancillary directory. Each `#print axioms` query must report dependencies drawn from `propext`, `Classical.choice` and `Quot.sound`. The script checks the names as well as the dependencies.

The older declarations in the table are relative to `EpsNets3D.TwoB` unless otherwise indicated. The new dual upper bounds are relative to `EpsNets3D.Transversals`.

| Statement | Scope |
| --- | --- |
| recursive_cubics, Dense.sample | Recursive incidence tables and the hypergraph sampling step |
| cubic_hypographs_embed_in_almost_circular_ellipses | Finite strict comparisons transferred to ellipses near a circle |
| cubic_switches, cubic_envelope | Many changes and ties on the upper envelope of full cubics. Negate the polynomials for the lower envelope. |
| ellipse_switches, ellipse_union | Changes of the radial winner and exposed boundary points in a fixed positive-width interval |
| sharp_bucket, interval_dichotomy | Primal bounds on a fixed interval and the transition at width zero. The upper constant here can depend on the interval. |
| dual_log_lower | Fixed-interval dual lower bound |
| Transversals.Dual.plane | Upper bound for indexed ellipses, with inclusive aspect endpoints and individually open or closed tests |
| Transversals.Dual.sharp_dual, Transversals.Dual.dual_order | Both bounds and attainment of the maximum on the open aspect interval l < a/b < h for 0 < l < h and R > 1 |
| Transversals.Thin.Simple.net | The sampling argument from hereditary counts of size-two traces used in the fixed-interval proof |
| EpsNets3D.BinaryGrid.aspect_lower | Primal lower bound from the binary construction for 0 < epsilon <= 1/4 |

For h/l ≤ 2^(j+1), the formal upper factor in `Dual.factor` grows as (j+1)^2. The proof in Sections 5 and 6 instead uses the union complexity to obtain the sharper dependence on the interval width. The general-position interpretation of the union lower bound, both uniform upper bounds, the dual construction with growing aspect ratios, and the finite-ratio and leading-coefficient corollaries use the arguments in the text.
