# Exact generating function of feasible ordered universal-apex triangle cacti

Use the exact structural cut-spine/pendant triangle-cactus order feasibility characterization in the companion proof. Count edge sets on m fixed nonapex labels (their order 1,...,m is fixed, apex lies before root 1 after cutting the rim at Z). Do not quotient by reversal or graph isomorphism, and permit isolates and disconnected components. All triangle-cactus connected components must be consecutive blocks.

Let r_m count connected admissible ordered triangle cacti on m>=1 nonapex labels, and f_m all admissible ordered triangle cacti on m>=0 labels. Then their ordinary generating functions are

 C(x)=sum_(m>=1) r_m x^m
      = x(1-x-x²)/(1-2x-3x²-2x³-x⁴),

 F(x)=sum_(m>=0) f_m x^m
      = 1/(1-C(x))
      = (1-2x-3x²-2x³-x⁴)/(1-3x-2x²-x³-x⁴).

The coefficients begin r_m=1,1,4,13,41,130,413,1311,4162,13213,... and f_m=1,1,2,7,26,95,346,1261,4596,16751,61052,... (including f_0=1). This counts all orders of all fixed-label triangle cacti, not embeddings, not just a subclass, and not larger cactus families including squares. It is independent of the unresolved general exact paid price.

## Derivation by cut spine and pendant groups

Every component with no cut vertex is an isolated root, bridge, or full triangle. They contribute x+x²+x³. In every other component the actual cut vertices are uniquely determined by its edge set. They form a cut spine in the original linear order, with every connector between successive cuts being bridge or triangle. Pendants at a cut occupy an ordered sequence of single leaves (weight x) and adjacent mate pairs (pendant triangles, weight x²). The freely ordered sequence generating function is

                       G=1/(1-x-x²).

Every exterior gap is such a sequence G. An internal cut gap has either a bridge connector (weight 1) or a triangle connector with one middle noncut root (weight x). Its pendant sequence is either empty or nonempty and wholly owned by exactly one of its two bounding cuts; if connector is triangular the sequence is placed on the corresponding owner-to-middle side, with no additional order multiplicity. Thus an unrestricted internal gap contributes

               D=(1+x)(1+2(G-1))=(1+x)(2G-1).

For a cut spine of length h=1 (one cut vertex), at least two pendant blocks total must be present, or else the owner is not actually a cut (single pendant leaf gives whole bridge, single pendant mate pair gives whole triangle). Its contribution is

                        x [G²-1-2(x+x²)].

For h=2, both cuts must actually be cuts: each needs at least one pendant block beyond their common connector, either in its exterior gap or the internal gap if assigned to it. If the internal pendant sequence is empty both exterior sequences must be nonempty. If internal sequence is nonempty and owned by one end, that end's exterior sequence is unrestricted while the other end needs nonempty exterior. Either connector choice is allowed. Hence contribution

                 x² (1+x) (G-1)² (1+2G).

For h>=3, the first and last internal gaps are distinct and their requirements decouple. For the first end, if its interior gap is owned by it and nonempty, its exterior is unrestricted; if the interior is empty its exterior must be nonempty; if interior nonempty owned by the other end, its exterior must also be nonempty. Together with either connector choice the end factor is

   E=(1+x)[G(G-1)+(G-1)+(G-1)²]
    =2(1+x)G(G-1).

The other end has same factor. Each of the h-3 remaining internal gaps has unrestricted D, and each of h cut vertices has weight x. All h>=3 give x³ E²/(1-xD). Combining:

 C=x+x²+x³ + x(G²-1-2(x+x²))
     + x²(1+x)(G-1)²(1+2G)
     + x³ E²/(1-xD).

Straight polynomial simplification gives the first displayed rational function. No implicit graph symmetry factor is needed: the cut set, connectors, pendant ownership and ordered groups are recoverable uniquely from the actual fixed-order edge set. Our endpoint restrictions count precisely the true cut spine, not additional arbitrary marked noncuts. Since every component is contiguous, the set of components is a sequence, yielding F=1/(1-C). This includes the empty forest/G as f_0=1. The previous exact forest generating function can be recovered by disallowing weight-x² pendant groups and triangular connector choices throughout, but we do not rely on it.

For m>=5, f_m=3f_(m-1)+2f_(m-2)+f_(m-3)+f_(m-4), with the displayed initial values. The unique positive root of x⁴+x³+2x²+3x-1 is approximately 0.274372501834828. Nonnegative recurrence coefficients with the adjacent-lag coefficient positive give the strictly dominant exponential growth factor about 3.6446801094; equivalently other singularities have larger absolute radius by strict triangle inequality at equal modulus and the presence of lags 1,2. The numerator does not vanish there since F denominator arises from 1-C and C has positive simple crossing before its first positive pole. The pole is simple and gives f_m=Theta(3.6446801094^m).

## Independent exact replay

The companion native source exhausts all 33,867 fixed-label simple graphs on m=1,...,6 and identifies 7,733 actual triangle cacti using independently computed biconnected blocks. It compares the local noncrossing/sole-owner necessary tests to the cut-spine criterion on every such graph and finds exact agreement (477 feasible). It also independently generates all canonical cut-spine gap choices for connected m<=9, verifying by actual edge sets that no duplicate appears and that every generated stock passes both structural and local tests. Census connected 1,1,4,13,41,130,413,1311,4162, total 6,076. The two rational coefficient recurrences and C-to-F sequence convolution are checked in exact BigInt arithmetic through m=40, including exhaustive m<=6 all counts. The source also checks all 46,200 rim orders of cycles lengths 5 through 8 against the local necessary condition, zero passes.

Independent actual physical construction of 6,662 accepted stocks (including all connected m=7..9 and 300 larger stocks) uses 40,556 paid pairs, 11,885 extra triangle-pair internal chains, 159,379 actual face insertions, 17,252 scaffold edge deletions, 504,530 rotation darts, 511,977 exact signed projection checks. 6,445 small sign banks are additionally exhausted with 225,838 satisfying assignments. Max 56 nonapex roots. All native controls completed with no cutoffs; source and output in the same package.
