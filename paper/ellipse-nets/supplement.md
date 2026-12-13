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

## Selected Lean statements

The two local Lean packages retain their relative paths. The toolchain files pin Lean 4.36.0 and the manifest pins Mathlib. Install Lean via elan and use Lake with access to its external dependencies. The Mathlib cache can shorten the build.

```sh
cd lean/analysis
lake exe cache get
lake build EpsNetsAnalysis.TwoB.Radial EpsNetsAnalysis.TwoB.Dual EpsNetsAnalysis.TwoB.Sharp EpsNetsAnalysis.TwoB.ZeroWidth EpsNetsAnalysis.BinaryAspect
lake env lean Checks.lean
```

Checks.lean prints definitions, theorem types and axiom dependencies. The statements are in EpsNets3D.TwoB unless otherwise indicated.

| Statement | Scope |
| --- | --- |
| recursive_cubics, Dense.sample | Recursive incidence tables and the hypergraph sampling step |
| cubic_hypographs_embed_in_almost_circular_ellipses | Finite strict comparisons transferred to ellipses near a circle |
| cubic_switches, cubic_envelope | Many changes and ties on the upper envelope of full cubics. Negate the polynomials for the lower envelope. |
| ellipse_switches, ellipse_union | Changes of the radial winner and exposed boundary points in a fixed positive-width interval |
| sharp_bucket, interval_dichotomy | Primal bounds on a fixed interval and the transition at width zero. The upper constant here can depend on the interval. |
| dual_log_lower | Fixed-interval dual lower bound |
| EpsNets3D.BinaryGrid.aspect_lower | Primal lower bound from the binary construction for 0 < epsilon <= 1/4 |

The Lean files contain independent versions of these arguments. The paper supplies the general-position interpretation of exposed pairs. Its uniform upper bounds in the two parameters, the growing-aspect dual lower bound, and the union upper bound are proved in the text. The Lean dependency closure is restricted to the imports of Checks.lean.
