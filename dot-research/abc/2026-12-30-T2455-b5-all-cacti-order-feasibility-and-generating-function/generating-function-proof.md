# Exact ordered-cactus generating functions under the universal-apex feasibility theorem

Count all feasible edge sets on m fixed linearly ordered nonapex old labels in a disk with the old universal apex at the cut position Z. The companion theorem exactly characterizes arbitrary cacti; all feasible cycles are triangles or squares, all components consecutive, and the cut-spine structure is unique. Count labeled ordered edge sets, not their embeddings and not unlabeled isomorphism types. Let C(x) count nonempty connected feasible cacti and F(x) count all feasible cacti including empty.

The rational answers are

 C(x) = x(1-x-x²)² / (1-3x-2x²+x³+6x⁴+4x⁵-x⁶-x⁷),

 F(x) = 1/(1-C(x))
      = (1-3x-2x²+x³+6x⁴+4x⁵-x⁶-x⁷)
        /(1-4x+2x³+4x⁴+3x⁵-x⁶-x⁷).

Connected counts m=1,... start 1,1,4,15,47,157,523,1732,5748,19074,63282,... .
All counts including m=0 start 1,1,2,7,28,105,395,1491,5624,21211,80002,... .
This counts all possible ordinary feasible circular orders over the fixed graph labels of every cactus, not just the triangle subclass. No exact paid-price claim follows from the count.

## Derivation

Let G=1/(1-x-x²) enumerate a sequence (possibly empty) of leaf or pendant-triangle groups in a gap, respectively weights x or x². Let Q=G-1. Every exterior gap at a cut is either such a sequence; such a sequence followed by a terminal same-extreme pendant square of additional weight x³; or just a terminal opposite-extreme square of weight x³ without other groups. Its generating function and nonempty version are

                       E0=G+x³(G+1), E1=E0-1.

Each internal cut-spine gap between its bounding cut vertices has flags for whether it has a nonempty sequence of pendant groups owned by its left and right ends. Classify by the two flags 00,10,01,11. A bridge/triangle connector has weight 1 or x and at most one nonempty owner group. A same-extreme square connector has weight x² (two noncut internal roots) and independent left/right sequences; an opposite-extreme square connector also weight x² but no sequences. Hence

                   D00=1+x+2x²,
                   D10=D01=(1+x+x²)Q,
                   D11=x² Q²,
                   D=D00+2D10+D11.

A component with no cut vertices is an isolate, edge, whole triangle or whole square, with two different nonalternating fixed-order square patterns, contributing x+x²+x³+2x⁴.

A component with one cut vertex has two independent exterior gaps, and at least two pendant blocks total (otherwise its owner would not be a cut). Subtract the zero-block choice and single-block choice leaf, triangle, or either square orientation on either side of the cut. Its contribution is

                   x [E0²-1-2(x+x²+2x³)].

For a cut spine with exactly two cut vertices, each endpoint must actually be a cut, i.e. must have at least one pendant block in its exterior gap or in its own side of the internal connector gap. Split the usual four internal flags:
  - 00 both exteriors nonempty E1²;
  - 10 and 01 the flagged end exterior unrestricted E0, other nonempty E1;
  - 11 both exterior gaps unrestricted E0².
This contributes x² H2, where

                   H2=D00 E1² + 2D10 E0 E1 + D11 E0².

For any cut spine of length h>=3, its first and last internal gaps are separate. For either endpoint, an exterior may be empty only if the neighboring connector has the corresponding owner flag nonempty. Its end factor is therefore

          A=E0(D10+D11)+E1(D00+D10)
           =E1 D+D10+D11.

The h-3 remaining internal gaps each have D and all h cuts have weight x. Sum h>=3 to obtain x³ A²/(1-xD).

Combine:

 C=x+x²+x³+2x⁴
       +x[E0²-1-2(x+x²+2x³)]
       +x² H2+x³ A²/(1-xD).

Straight algebra gives the displayed rational function. In particular no quotienting or repeated marked endpoints is hidden: every root's cut status, cut spine positions, block connector type, and each pendant group's size/order and ownership are uniquely determined from the ordered actual edge set, by the companion theorem. Our endpoint conditions count only actual cut vertices, and no square orientation is multiply counted. The component blocks are consecutive and can be concatenated in the prescribed linear order, giving the ordered sequence F=1/(1-C).

The smallest modulus zero of the denominator of F is the positive real rho≈0.265133038185882, with growth factor rho^{-1}≈3.77169140006954. An analytic proof of uniqueness and simple pole does not need numerical root separation: the connected coefficients are nonnegative and contain both x and x² terms. The gap expression for C has strictly increasing real value before its first positive singularity (all structural sequence terms have nonnegative coefficients before algebraic cancellation). By the positive sequence count the equation C(rho)=1 has a simple crossing inside its convergence interval: the unconstrained gap D grows to infinity before the pole of G, so 1-xD vanishes at an earlier positive point with A>0; thus C rises from zero to infinity. Since C has nonzero coefficients of consecutive degrees one and two, for |z|=rho equality |C(z)|=C(rho) and C(z)=1 require z=rho by triangle equality. Thus F has a unique simple dominant singularity and f_m=Theta(rho^{-m}). The decimal rho given above is only an approximation to this rigorously characterized root.

The native replay independently generates every connected canonical cut-gap edge stock for m<=9 and verifies the recovered structural condition and absence of duplicate edge sets; its counts equal 1,1,4,15,47,157,523,1732,5748. The rational recurrences use exact BigInt arithmetic through degree 30, checking both C-to-F sequence convolution and the complete exhaustive all-graph counts through m=6. The same replay checks actual physical sector realizations and projection, as described in the companion proof. This count adds no numerical assumptions to the feasibility theorem.
