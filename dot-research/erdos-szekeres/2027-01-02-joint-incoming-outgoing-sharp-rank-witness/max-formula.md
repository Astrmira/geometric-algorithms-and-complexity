# Exact maximum of the compatible-pair witness expression

Let T,I range over lower ideals in [a]×[b] with T∩rot I empty. Use w=Σ maximum corner (u+c−1). Without loss a≤b by transposing. The exact maximum of 1+w(T)+w(I) is
- a<b: 1+a(a+b−1);
- a=b=m: 1+m²+(m−1)².
This is a universal simultaneous-witness upper bound for actual stocks by main proof; it is actual sharp for a,b≥3 there, and the separately audited low-dimensional construction supplies remaining attainment if accepted.

## Non-square bound, attainment
Rotate I into an upper ideal U. Its minimal corners are rot of I maximum corners; their weights are a+b+1−j−d at column j,row d. T's maximal corner at column j,row c has weight j+c−1. Each ideal has at most one corner per column. If both in same column, disjointness implies c<d, and sum weight a+b+c−d≤a+b−1. A sole corner also weighs ≤a+b−1. Summing a columns proves w(T)+w(I)≤a(a+b−1), universally.
For a<b choose T corners (i,a+1−i), I corners (i,b−i), i=1..a. These are valid positive coordinates, disjoint after rotation because in each column j the T highest included row a+1−j and the U lowest included row a+2−j are adjacent without overlap. Corner weights constant a and b−1 respectively; sum a²+a(b−1), attaining the formula.

## Square stronger deficit
For m×m, write k,l for respective corner counts. If one is0, single-side bound gives w(T)+w(I)≤m². If both m, both max-corner antichains are necessarily full anti-diagonal {(i,m+1−i)}, unchanged by rotation, incompatible. If one is m and other <m, some column has only a full-antidiagonal corner of weight m, a loss of m−1 from per-column bound 2m−1. Thus total ≤m(2m−1)−(m−1)=m²+(m−1)².

Otherwise 1≤k,l≤m−1. If any column empty, its loss 2m−1≥m−1 proves same. Assume no empty column. The number of T-only columns is m−l, number of U-only m−k (because union of column supports all m). For any k-corner antichain (u_i,c_i) in sorted u, we have u_i≤m−k+i and c_i≤m−i+1, hence individual weight≤2m−k. Similarly individual I weights≤2m−l. Those sole corners therefore lose at least k−1 and l−1 from per-column max. Total lost ≥(m−l)(k−1)+(m−k)(l−1). Let x=m−k,y=m−l positive; x+y≤m by no empty columns. Loss ≥(m−1)(x+y)−2xy. For m≥4, put s=x+y in[2,m]; this is at least (m−1)s−s²/2, a concave quadratic whose minimum on that interval is at one endpoint. At s=2 value2m−4≥m−1, at s=m value m²/2−m≥m−1. Thus all lose≥m−1. For m=3 directly (x,y)=(1,1),(1,2),(2,1) all give2. For m=2 the residual k=l=1 cannot have both corners of weight3 since that would mean both full (2,2) and incompatible; sum≤5, desired. For m=1 compatibility leaves at most one nonempty ideal, sum≤1. 
Attain with T corners (i,m−i), i=1..m−1, and I corners (i,m+1−i), i=1..m. Their rotated upper minima sit one row above T maxima in every common column, and T has no last column. Weights total (m−1)²+m². This completes exact combinatorial max all positive integers, including rectangular asymmetry and square deficit.

Examples: 3×3 max joint witness 14, single-side10; 4×4 max26; 3×4 max19; 2×2 max6. No implication of general ES or central no-convex-seven closure.
