# A3 — near-critical ellipse geometric localization and almost-free removal of individually inadmissible chords

A previous theorem establishes the exact universal ellipse U=C threshold a/b=sqrt(2). Above the threshold the actual plane optimum can be strictly more expensive, even for seven sites. Here we quantify one geometric part of the near-threshold regime. It is deliberately a result about the edge library of **individually admissible chords**, with crossings still allowed; it is not an upper bound for the true plane optimum C. The separate seven-point counterexample with an all-admissible unrestricted optimum and C>U warns explicitly against that inference.

Scale so ellipse semiaxes are sqrt(K),1, and write K=2+δ with 0<δ≤1/64. A site is represented by its unit-circle coordinates (x,y), actual point (sqrt(K)x,y); x²+y²=1. Distances below are actual Euclidean distances.

Let U_adm be the minimum length of a genuine strict all-target navigator constrained to buy only admissible chords (as defined by the global opposite-arc test), but not required to be globally plane. This edge library contains every compulsory nearest-neighbor edge; write W0 for their union cost. Then

    U−W0 ≤ U_adm−W0 ≤ sqrt(1+11δ)(U−W0).                 (1)

In particular enforcing individual admissibility alone has a near-critical residual penalty at most 1+(11/2)δ. The argument provides explicit geometric localization of every inadmissibility witness, not merely a price existence estimate.

## 1. Localization of a bad chord and every actual witness

Suppose chord ab fails the admissibility test, witnessed by an actual pair v,t on opposite open hull arcs with

    d(v,t)≤min(d(a,t),d(b,t)).

Take the continuous closed ellipse arc from a to b containing v and not containing t. Because an interior v has distance at most both endpoints, the squared distance function to t attains its minimum on this arc at some interior q (if the endpoints share the same minimal value, v itself can be such an interior minimum). This q need not be a stock point. It is distinct from t, stationary, and has nonnegative second derivative along ellipse arclength. The previous normal-chord theorem's calculation therefore gives that t is the other normal-chord endpoint of q and κ(q)L(q)≤1. This applies even to a degenerate local minimum.

In unit-circle coordinates write q=(u,v0). The earlier ellipse formula gives

    κ(q)L(q)=2K/(u²+K²v0²).

Thus u²+K²v0²≥2K and

    u² ≤ Kδ/(K²−1) ≤ (2/3)δ.                             (2)

Here K/(K²−1) decreases for K≥2. Reflect the ellipse if necessary so q is at the upper minor-axis tip, v0>0. Solving for the other normal endpoint exactly, or using the earlier normal-length formula, gives the unit horizontal coordinate u_t of t as

    u_t = u [Kδ v0²−u²]/[u²+K²v0²].

The unit vertical coordinate of t has sign opposite v0, because its normal-coordinate formula is

    y_t = −v0[(2K−1)u²+K²v0²]/[u²+K²v0²].

The denominator is at least 2K≥4 by (2)'s antecedent, the absolute numerator bracket is at most max(Kδv0²,u²)≤3δ, and |u|≤sqrt(δ). Hence

    |u_t|≤δ^(3/2),      y_t=−sqrt(1−u_t²),      s:=1+y_t≤δ³.       (3)

These are bounds for the actual witness target t, even though q was continuous.

Write B=(0,−1). For any ellipse site z with unit coordinates (x,y), let w=1−y≥0. Direct expansion gives

    d(z,B)²=4+2δ w−(1+δ)w²,      |x|≤sqrt(2w).
    d(z,t)²−d(z,B)²
       = −2K x u_t + K u_t² −2(y+1)s+s².

Equations (2),(3) and K<3 show for q that w_q=1−v0≤u²≤(2/3)δ, so d(q,B)²≥4 (the linear term dominates its quadratic correction). Also the displayed difference at q is at least −6δ²−4δ³≥−7δ², because |u|≤sqrtδ, |u_t|≤δ^(3/2), 0≤s≤δ³ and 0≤v0+1≤2. Therefore

    d(q,t)²≥4−7δ².

For any z whose distance to t is at least d(q,t), the difference formula gives

    4−7δ² ≤4+2δ w−(1+δ)w²+9 δ^(3/2) sqrt(w)+4δ³,

where 2K|x|≤6sqrt(2w)≤9sqrt(w), the negative vertical term was discarded and K u_t²+s²≤4δ³. Rearranging and using δ≤1/64 yields

    w² ≤2δ w+9δ^(3/2)sqrt(w)+8δ².

With W=w/δ, this is W²≤2W+9sqrt(W)+8. For W≥8 the inequality is impossible, since at W=8 the right side is strictly below 64 and the ratio of the right side to W² decreases thereafter. Hence w<8δ.

Every actual witness a,b,v has distance to t at least d(q,t), by q's minimum property and the witness inequality. Consequently all three lie in the same small upper tip arc

    y>1−8δ ≥7/8,   x²<16δ,

with t at the opposite tip and |u_t|≤δ^(3/2). Reflection gives the identical result if q is at the lower tip. This proves a uniform localization of **every** ordered inadmissibility witness, irrespective of stock size and any distance ties. In particular v lies between a,b in their small tip arc in horizontal order, since t lies outside that arc and the original opposite-arc property puts v in the arc not containing t.

## 2. Local shortening recursion preserves all true rows

We use the old exact inadmissible-chord shortening lemma in main `paper/geometric-transversals/chapters/19-length.tex`. If ab has failure witness (v,t), then the two spokes av and bv are strictly shorter than ab and substitute for the original two directions on every ordered target row each originally served.

For clarity, the crossing ab with vt at o and the witness inequalities give |vo|<min(|ao|,|bo|) by strict triangle inequality, so v lies inside the diameter disk of ab and both spokes are shorter. For any other target z on the open arc from t to v through a, the crossing b z with v t gives |b z|+|v t|>|v z|+|b t|, and |v t|≤|b t| implies |v z|<|b z|. This makes v improve every row from b toward that z, and also every row from a that was improved by b. On the other open arc interchange a,b. At z=t, if b improves a toward t, then |v t|≤|b t|<|a t|, so v works; similarly reverse. At z=v the spoke directly improves; at z=a,b the shorter-spoke inequalities suffice. Thus both direction lists are preserved.

By Section 1, on this near-critical ellipse every such witness v is strictly between the chord endpoints along the same tiny tip arc. Recursively split an original inadmissible chord at its witness, and split either resulting chord again if inadmissible. Each split partitions a local horizontal interval at a distinct interior stock point, so recursion terminates in finitely many consecutive subintervals (some original stock vertices may be skipped). The final leaves are all globally admissible chords. At the original two endpoints the terminal spoke still inherits the corresponding full original row list, by the shortening lemma at each step; intermediate rows do not need to be assigned, so there is no new unverified navigation demand. The overall graph obtained by doing this for every original inadmissible edge preserves every original ordered row.

## 3. Uniform price of the local replacement chain

The upper tip of the actual ellipse is a graph Y of its actual horizontal coordinate X=sqrt(K)x. In the localized region y≥7/8, x²<16δ,

    |dY/dX|² = x²/(K y²) ≤16δ/[2(7/8)²] <11δ.

The lower tip is identical by symmetry. All recursive subintervals lie inside the localized original arc between a,b, since each witness is internal, and the whole connecting local arc remains in that same tip region by monotonic horizontal x (the absolute x never exceeds its endpoint maximum, so its y never becomes smaller than its endpoint minimum). Thus the total leaf chord length is bounded by this arc length, which is at most

    sqrt(1+11δ)|X_a−X_b| ≤ sqrt(1+11δ)|ab|.

Every compulsory nearest-neighbor edge is admissible because its closed diameter disk is empty (any other site there would strictly approach the nearest target), and such a chord passes the old admissibility test. Start with a true unrestricted minimum, retain every admissible edge, and apply the preceding split only to its inadmissible optional edges. Their lengths are part of U−W0. Deduplicating cannot increase prices. Hence the resulting actual all-row navigator, using only admissible edges, has residual price bounded by the right side of (1), completing the theorem.

The all-admissible-only optimum exists because the constructed graph is feasible. This theorem expressly permits crossings between retained/new admissible edges. It is not valid to infer C≤U_adm: the separate exact seven-site `A3-admissible-only-optimum-crossing-counterexample` proves such an inference false for general strictly convex geometry. Whether the actual plane residual ratio uniformly tends to one as K↓2 on ellipses, and its sharp scale, remain open here.

## 4. Exact controls

The independent exact rational checker creates actual unit-circle-stock points scaled in x by sqrt(K), including the near-critical seven-site loss family and dense mixed tip banks. For every inadmissible chord and every actual witness it checks (3) and w<8δ, strict shorter spokes and all-target inherited improvement rows. It recursively splits each bad chord using actual witness labels, confirms final leaf edges all admissible, the horizontal interval partition, terminal two direction lists, and exact squared slope bound 11δ. The sum of the horizontal increments is the parent horizontal span, so the proved price factor also follows from those exact independent slope checks. No claimed continuous location or price depends on floating point controls.
