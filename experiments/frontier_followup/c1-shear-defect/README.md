# A constant common-height defect even with unconstrained shear sites

Consider the full heavy-trace roster of the [correlated shear](../c1-deterministic-shear/README.md).
The following is **necessary**, not an existence or impossibility theorem for arbitrary 3D balls. Unlike [the pencil exclusion](../c1-shear-pencil/README.md), the main defect bound needs no straight, curved, regular or ordered fibres. Its skew-line corollary measures a rank displacement of **actual ball centres**.

Choose one representative per identity per reservoir leaf. On any coarse block Z in §1 assign one common nonconstant affine functional on lifted space to be the scalar height at every representative, e.g. a projection of the site or squared distance from any pole. The functional may even depend on the full coarse experiment before its private digits and role are drawn. For each identity A and block B write I_A(B) for the closed interval spanning these heights in B.

For the random directed comparison A→D, parent B and all L daughter blocks F in §1, allow **any** closed intervals
$$
 I_C(F)\subseteq J_C(F)\subseteq I_C(B),\qquad C=A,D.
$$
These may depend on the entire comparison, including both identities and all their sites. Define the charge
$$
 b_* = \min\{1,\;L^{-1}\#\{F:J_A(F)\cap J_D(F)=\varnothing\}
        + 2L^{-1}\max_x\#\{F:x\in J_D(F)\}\}.
$$
Charge zero on unavailable experiments. Every exact realization by open 3D balls satisfies
$$
 \mathbf E b_*\ge (1-o(1))/108.
$$
In fact this holds for arbitrary affine separation of four-dimensional sites. In particular, on a constant fraction of the specified comparisons either a constant fraction of paired daughter intervals are disjoint, or the destination intervals pile up at one height to constant fractional depth, **even after optimizing their extensions**. Here L is exponential in d. This is not a statement about uniformly sampling the entire roster.

If each identity lies on its own arbitrary line, choose any common linear projection nonconstant on all these lines. Select one realizing ball per test. Additionally draw a uniform daughter F. Orthogonally project its test's centre to each of the two lines, then read both feet in that common scalar projection. With probability at least **1/200** for sufficiently large d, **more than 1/2000 of all destination representatives in the parent** have heights strictly between the two feet. Spacings and orders need not match. These bounds concern empirical ranks, not Euclidean distances or angles.

## 1. Comparison experiment

Use the shear notation $D_0=(3d+1)d$, $b=\lceil(d-1)/64\rceil$. Fix arbitrarily or independently sample integers
$$
 h\in[d/4,d/3],\quad k\in[2d/3,3d/4],\quad
 G\in[D_0/2,2D_0/3],\quad
 u\in[.45d,.55d],\quad n\in[d/1000,d/900].
$$
Take any depth-u block Z, s=u+1. Use uniform independent d-bit words X,Y forced to have $X_h=X_k=Y_{d-h}=Y_{d-k}=0$. Leave two horizontal digits $h+1,h+2$ and two vertical digits $d-k+1,d-k+2$ private until the end. Varying them gives four low labels (level h, varied by Y) and four high labels (level k, varied by X). All 16 combinations are available simultaneously except with probability $o(1)$, as proved below. Coarse identities use group $G+s\ell$ at level $\ell$. Draw both private digit pairs uniformly and independently and a uniform one of **twelve roles**:

* Orient a coarse jump either low→high or high→low. Use the two labels specified by this private combination, alternating through three steps to reach the other side. Start at the coarse group for the chosen orientation.
* Choose triplet 1 or 2 with $(a,c)=(n,2n)$ or $(4n,5n)$ respectively. The three successive signed slopes are $s+a,-(s+c),-(s+a+c)$. At each step starting at group g, level $\ell$, the test uses intercept $g-\sigma\ell$ and the chosen words. Destination group is obtained by evaluating this affine rule at the opposite level. The net displacement is exactly s times the signed level difference, so the destination is coarse again.
* Choose one of the three steps. The role thus fixes source A, destination D and test bank. In the combined list of depth offsets $0,n,2n,3n,4n,5n,9n$, take a uniform descendant B of Z at the immediately preceding offset and **all** its daughters F at the step's offset. Thus $L\ge 2^n$. Triplet 2 starts from offset $3n$ even though its initial identity uses its own coarse group.

These tests use whole banks. Indeed all slopes have absolute value below $.57d$ for large d, and the displacement from a coarse start never exceeds $2(.57d)(d/2)$. Every test group across the full level range therefore lies between $G-1.14d^2$ and $G+1.71d^2$, inside $[0,2D_0)$; intercepts are legal as well. The depth v of every test, including the coarse one, is in $[.45d,.57d]$. With minimum clone count q the threshold $qb2^{3d-v}/2$ is integral, strictly within $[N^{1/3},N^{2/3}]$ for large d and selects precisely this depth by the smallest-block rule.

**Survival.** Temporarily keep every eligible label whose two stored words obey $8\#\mathrm{zeros}-r+d/16\ge0$ at every prefix length r. For a fixed such label, in a uniform completion each walk starts its continuation at height at least seven by the final zero bit. As $((2/3)^7+3/2)/2<1$, the chance of ever going negative is at most $(2/3)^7$ per walk by the nonnegative exponential supermartingale. Among other internal matching indices, exactly one terminal bit is stored and at least $d/8-d/64-2$ stored bits are zero. Their opposite bits are independent fair tosses, giving at least b double zeros except with probability exponentially small in d. Intersecting with both walk events leaves probability greater than one half. All such double zeros then give temporarily kept labels. Induction proves survival under the actual peel.

For each of the sixteen completions of the private choices, at most eight digits of the two words combined are prescribed. Each prefix walk stays nonnegative except with exponentially small probability: automatic for $r\le d/16$, then a binomial lower tail and union bound. Likewise the count of double zeros outside the at most eight constrained indices is binomial with success probability 1/4 and exceeds b except with exponentially small probability. Take the union bound over all sixteen choices. Declare the whole experiment unavailable if any of these checks fail. Otherwise all stated tests are heavy.

## 2. Why the average cannot vanish

Fix an available outer choice. Keep **any** three private labels on either side, the unused ones serving as spares. Among these six coarse identities two Z intervals must be disjoint. Otherwise interval Helly gives a common height; interpolate each identity's lifted sites inside Z to that height. Every coarse test keeps strict signs (shrink each open ball slightly to make misses strict before using power scores). The six mixtures now lie in an affine space of dimension at most three. The two spares allow all singleton separations, and all nine low/high pairs can also be isolated. Thus all six are vertices and every such pair is an edge: break ties slightly with an affine score preserving the top two, and the runner-up's ascending incident edge can only lead to the top vertex. This contradicts planarity via $K_{3,3}$.

Walk from one disjoint identity to the other via triplet 1 for opposite sides or triplets 1 and 2 via any marked opposite label for the same side. Fix the original starting Z interval I. Along a uniform nested daughter chain, as long as the current source parent interval is contained in I, the destination daughter interval remains contained unless its extension is disjoint from the source extension or contains an endpoint of I. Hence first failure at each step has probability bounded by the unconditional mean charge of that role over uniform parents: the chain gives uniform parents without conditioning and first failure is a subset of the stated local bad event. Containment must fail by the end because the last Z interval misses I. The sum of at most six distinct role means is therefore at least one.

In particular, summing **all** twelve role means for **all** nine combinations in any marked $3\times3$ subgrid gives at least one. Average over the spare on either side: each private pair is included with probability $9/16$. Divide the resulting full-grid sum by $16\cdot12$ to obtain $1/108$. This proves the assertion, including if extensions are optimized separately per role and parent (a single choice is used consistently across the auxiliary markings).

## 3. Centre-foot displacement on skew lines

Put $\delta=1/2000$, $M=\lfloor\delta L\rfloor+2$. Each daughter is a consecutive group along each line since its ball selects just that group within the identity's parent. Equal scalar coordinates cannot belong to different groups. Enlarge each group's interval to include the M neighbouring whole groups on each side, clipped to the parent. Depth is at most $2M+1$ because the groups are strictly ordered.

Omit the two end groups on the source and the first and last M groups on the destination, costing at most $2+2M$. For any remaining F its two projected centre-feet lie between the neighbouring groups' outer endpoints on the respective lines: the ball's chord endpoints lie in the two gaps between selected and missed neighbours, and its midpoint is the orthogonal foot. Thus the source foot belongs to its extension. If it is outside the destination extension, at least $M-1$ complete destination groups lie strictly between the two feet (only the immediately adjacent group in that direction may be incomplete). Each group has the same number of representatives, and $M-1>\delta L$. Therefore, writing p for the local fraction with more than $\delta$ empirical mass between feet, the charge is bounded by
$$
 b_*\le p+(2+2M+2(2M+1))/L\le p+6\delta+16/L.
$$
Averaging gives the stated result since $1/108-6/2000>1/200$. For unavailable choices count the event as false. This argument works for the original centres, not centres obtained by a change of coordinates.

Run `python3 -B check.py` for finite arithmetic, averaging and depth controls. The asymptotic tail estimates and geometric contradiction are analytic.
