# Sharp combined spread threshold for uniform dimension overhead

## Statement
For a designated candidate-target strict improvement table at a source, write d0 for unconstrained incidence dimension and prescribe positive candidate lengths r_i and target lengths s_j. Assume each positive entry is radius-feasible (r_i<2s_j), which is necessary and, as previously proved, sufficient for realizability in some finite dimension. Let R be the maximum over ALL prescribed lengths divided by the minimum over ALL prescribed lengths, including both sides.

There is a sharp threshold for the existence of a universal ambient dimension upper bound depending only on d0 and a fixed bound on R:
- If R<2, there is always a realization in d0+3 dimensions.
- If R<=2, there is always a realization in d0+4 dimensions.
- For every fixed bound R_bar>2 there is no such uniform bound, even for d0=2. The near-equal-price-linear-dimension construction realizes exact dimension m for arbitrarily large m, with R<2 exp(lambda)<R_bar by sufficiently small lambda>0.

Thus the sharp spread threshold is 2 for lengths, or 4 for squared prices. This is a statement about whether ANY uniform overhead bound exists, not optimal additive constants on the bounded side. The previous margin-sensitive upper bound uses a positive slack hypothesis; this threshold theorem needs no quantitative positive slack and permits arbitrary near-equalities.

## Direct low-dimensional baseline proof
Put a_i=r_i/2, b_j=s_j, theta_ij=a_i/b_j. From R<=2 follows max a_i<=min b_j. If max a<min b, choose L strictly between them and one-dimensional baselines U_i=a_i/L, W_j=L/b_j. All norms strictly below one, with K_ij=U_i W_j=theta_ij. For R<2 the inequality max a<min b always holds.

In the remaining case set L=max a=min b. The only equality pairs theta=1 form a rectangular block whose candidates a_i=L and targets b_j=L are all prescribed negative. Choose c>1 so c²<b_j/a_i for every pair with b_j>a_i (including negative entries too). Such c exists by finiteness; if no such pairs, any c>1 works. Take two unit vectors g_y,g_x in R² with dot c^-2. Define
  U_i=(c a_i/L) g_y if a_i<L, otherwise U_i=g_x/c;
  W_j=(c L/b_j) g_x if b_j>L, otherwise W_j=g_y/c.
Each norm is <=1/c, using the strict ratios L/a_i and b_j/L at nonextremal levels. Their cross product K_ij exactly equals theta_ij except the equality rectangle, where it equals c^-4<1=theta_ij. One can also see this as rank-one theta plus a rank-one rectangle correction, but the explicit two-dimensional baseline requires no abstract rank compression or spectral argument.

Take a strict incidence-only witness v_i,t_j in R^d0 after candidate inversion, signs v_i dot t_j>1 or <1. To the baselines append the original incidence witness as scaled blocks:
  u'_i=(sqrt(1-delta) U_i,sqrt(delta) a_i v_i),
  w'_j=(sqrt(1-delta) W_j,sqrt(delta) t_j/b_j).
For sufficiently small delta>0 all partial norms remain below one. Complete to full unit directions using two separate private filler coordinates, one nonzero for candidates and one nonzero for targets. For every pair their dot is (1-delta)K_ij+delta theta_ij(v_i dot t_j). On positives, K=theta, so exact positivity follows. On negatives, K<=theta and the witness is strictly below one, making them strictly negative; in particular the equality rectangle is harmless. Scale by the prescribed physical radii. Distinctness and rational density under strict finite comparisons are as in the previous A5 two-sided-price constructions. Dimension is d0+1+2 or d0+2+2 as stated.

## Independent finite control
Companion -replay.js/-data.json uses the explicit 1D or 2D baseline and actual rational physical-coordinate realization, no unimplemented compression. 24 banks (8 strict all-feasible, 16 actual spread exactly two with a nonempty equality corner) give:
- 2,468 exact baseline, exact lifted-dot and independently checked rational physical comparison triples;
- 1,754 positives, 714 negatives, including 241 theta=1 entries;
- 489 unit-norm and squared-price checks each, and 4,844 distinct-label pairs.
The realized dimensions are 5 and 6 for d0=2 witnesses, upper bounds not asserted minimal. Literal direction construction uses rational sphere retraction and BigInt comparison checks. The prior exact linear-dimension family supplies the lower side of the sharp threshold, not merely a failure of the 2D baseline method.

The distinction between combined versus individual spread is essential: the unbounded family can have both individual spreads approaching 1, while its combined spread approaches 2 from above.
