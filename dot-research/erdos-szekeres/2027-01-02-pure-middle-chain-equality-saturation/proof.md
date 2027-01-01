# Insertion saturation of pure middle-chain equality in pinned budget two

Status: PROVED. This is the pure-chain subclass of ordinal-sum equality (all levels singletons), not all ordinal sums. It is independent of central-layer tiling saturation and uses only the exact one-dimensional potential and a short geometric case split.

## 1. Statement and rank conventions

An actual GP stock has two anchors a=(0,0), b=(1,0), old interior labels C_0,...,C_{m-1} above the chord and strictly increasing in x, forming a single strict middle order (all pairs i<j are M). Here M denotes r_i<r_j and s_i>s_j for r=x/y,s=(1-x)/y. Positive integer costs t_i>=1, pinned G=2 and total old mass sum_i 2^(-t_i)=2. 

Insert any new GP point p strictly between the anchors in original x. It is unselectable as a paid label, but every H rank of an old connector is recomputed on the full physical augmented stock. Let G^- be the new pinned maximum over old paid sequences (including empty). Then G^-=3.

Recall R edge slope below both right-anchor slopes q_i=-y_i/(1-x_i), L above both left-anchor slopes l_i=y_i/x_i, and M between both q,l. Relative to any fixed common interior endpoint, the order is R<q<M<l<L. Strictness follows from GP and positive coordinates. A decreasing two-edge M path would extend with a,b to a four-edge cap, violating H_ab<=4. Therefore whenever H_ab<=4 all M chains are strict cups.

For the old pure middle chain, all intervals of C alone are strict cups of exactly j-i edges, and their maximum cap is one edge. Hence H_ij=j-i+1 for old interior i<j. Every old cup from a to C_i has one edge, since any intermediate edge M is below the preceding a-ray and cannot be in such a cup. The cap from a to C_i has exactly two edges if i>0, one if i=0 (a cap a-to-i can use at most one M edge). Similarly the old U_{i,b}=1, C_{i,b}=2 if i<m-1 else 1. Write baseline alpha_i^0=H_ai-2=1_{i>0}, beta_i^0=H_ib-2=1_{i<m-1}.

## 2. Equality forces tight cut in every feasible augmented potential

Assume for contradiction G^-<=2. The old paid-path DP, evaluating all H terms in the actual augmented stock without allowing p as a selected label, gives integers A_i>=H'_ai-2, B_i>=H'_ib-2, B_i+A_j>=H'_ij for every old i<j and A_i+B_i=t_i+1. This is the same DP used for unaugmented potentials: d_a=0, d_j=max_{old i<j}(d_i+H'_ij-1-t_i), with t_a=0, A_i=d_i-1, B_i=t_i-A_i+1, and d_b<=3. The empty path implies H'_ab<=4.

Since ranks are monotone upon adding a point, A_i>=alpha_i^0, B_i>=beta_i^0 and B_i+A_j>=j-i+1. Put a'_i=A_i-alpha_i^0, b'_i=B_i-beta_i^0. These are nonnegative; b'_i+a'_j>=j-i-1 for i<j. The closed intervals [i-a'_i-1/2,i+b'_i+1/2] have a common point z clamped to [0,m-1] by the residual lattice lemma. It bounds a'_i+b'_i>=E(i)=max(0,ceil(|i-z|-1/2)). Each t_i is alpha_i^0+beta_i^0-1+a'_i+b'_i, so the mass bound is 2W(0)+sum_{0<i<m-1}W(i)+2W(m-1), W(i)=2^(-1-E(i)). This equals the full integer lattice sum (the omitted tails exactly supply the doubled endpoints), at most 2 and equal to 2 only when z=h+1/2 is a strict half integer.

The old mass is still exactly 2 because costs have not changed. Thus every individual mass bound and the infinite lattice bound must be tight. The interval lower bounds on each a',b' independently sum to E(i), so a'_i=max(0,ceil(i-z-1/2)), b'_i=max(0,ceil(z-i-1/2)). Therefore for all i<=h, A_i=alpha_i^0, b'_i=h-i; for all j>=h+1, B_j=beta_j^0, a'_j=j-h-1. In particular, the following gains are impossible under G^-<=2:
 (a) increased H_ai at any old left label i<=h;
 (b) increased H_jb at any old right label j>=h+1;
 (c) increased H_ij at ANY cross-cut pair i<=h<j, because B_i+A_j=j-i+1.
We will always produce one of these gains (or the empty-path gain).

## 3. The actual insertion geometry

If p is below ab, it produces a two-edge cup from a to b while the old cap already has three edges (m>=2; positive mass2 in fact implies m>=4). Thus H'_ab>=5, contradiction. GP excludes p on ab. Hence p is above ab and the R/M/L slope classification applies. If H'_ab>4 we already contradict. Otherwise all M chains in the augmented stock are strict cups.

If p lies before the first old interior point, H'_{a,C_0}>=3 rather than 2, contradiction (a). If after the last point, (b) similarly. Therefore let c=C_k,d=C_{k+1} be the two immediately neighboring old vertices with x_c<x_p<x_d.

For clarity one structural fact: if an old point is M-incomparable with p, its anchor triangle is strictly nested with p's triangle (r,s both greater or both smaller). All such compatible old points have the *same* nesting direction relative to p. If p were componentwise larger than one old (strictly inner) and smaller than another (strictly outer), those two old vertices would be componentwise comparable in r,s, contradicting that every old pair is M.

If both neighbor edges c→p and p→d are M, then transitivity of the middle strict order puts p into the entire old M chain. The new cup through C_0,...,C_{m-1} includes p as an additional point; the pair of first/last old labels spans the central cut, its cap old one edge persists, and H increases by one. This gives (c).

Otherwise at least one neighbor pair is compatible, and all compatible pairs relative to p are uniformly inner or outer by the structural fact. We may assume k<=h (p is left of the central cut or in its own gap). When k>h, reflect x to 1-x, interchange a,b, reverse all labels and fees; H is unchanged by reversal (cups/caps may exchange), M order reverses, inner/outer triangle relations are preserved and the tight-cut conditions (a,b) exchange. Thus it suffices to prove k<=h.

### Inner case: p is strictly inside the anchor triangles of its compatible old points

If p→d is compatible, it is L. For k<h, the actual a,p,d is a strict cup (a→p has slope l_p and the next L edge is above it). It increases U_ad from the old value one to at least two, while C_ad does not decrease. The right neighbor d is still on the old left half, giving (a).

If p→d is compatible and k=h, the preceding c→p is either R (inner compatible) or M. In either case its slope is below l_p, whereas p→d is L above l_p. Hence c,p,d is a strict cup with two edges, increasing the old one-edge cup between the central adjacent pair; their one-edge cap persists. This gives (c).

If p→d is M, p is M-comparable to all later C by transitivity. The previous c→p must then be compatible (otherwise both neighbors M), hence is R. Choose any old right vertex C_j with j>=h+1. The real path c,p,d,C_{k+2},...,C_j is a cup: R at c→p is below q_p, the next M above q_p, and all subsequent M edges are a strict cup chain. It has one more edge than the previous full cup c,...,C_j. The cap does not decrease. This is (c).

### Outer case: p's triangle strictly contains the triangles of its compatible old points

If c→p is compatible, it is L. For any old right C_j, j>=h+1, p→C_j is either M or R (outer compatible), each below l_p. Therefore c,p,C_j is a strict two-edge cap, increasing the old cap length one while the old cup c,...,C_j persists. This is (c).

Otherwise c→p is M and p→d must be compatible, hence R. If k=h, c,p,d is a strict two-edge cap because M at c→p is above q_p and R below q_p, giving (c). If k<h, append a at the beginning. The actual a,c,p,d is a strict three-edge cap, because a→c slope l_c exceeds the following M, itself greater than q_p and the following R. The old C_ad=2; this increases H_ad at old left neighbor d, giving (a).

All possibilities contradict an impossible gain. This completes G^->=3. For the upper bound, adding one GP point can increase a fixed H of an interval of old endpoints by at most one: deleting the inserted point from an extremal cup or cap preserves the same strict type (neighboring slopes merge by weighted average), and only one of the two chain types can contain it since they lie on opposite sides of the chord. A written old path has disjoint open x intervals and hence at most one affected connector, including anchor intervals. Its net increase is at most one. Thus G^-<=old G+1=3, so exactly 3.

## 4. Scope and controls

This proves saturation of equality for a pure M chain with any protected old positive integer fees; the residual equality cut was derived under the assumed nonsaturated augmentation and need not be preselected by the input. The proof does not apply automatically to ordinal sums with nonsingleton levels, since then the cap prefixes/suffixes and local rank extras matter. It also does not prove the G2 mass bound itself for arbitrary one-sided nonnested stock.

The replay generates two families of actual pure chains (integer exponential order realization and randomly sloped strictly convex chain in r,-s transformed coordinates), chooses exact equality fee vectors at varying internal half-integer cuts (m>=4), and inserts real rational points on both sides, varied r,s and x locations. It recomputes raw full slope dynamic ranks and the old paid-path DP with the new label excluded. It additionally categorizes every proof branch and checks the corresponding strict rank gain at an old left endpoint, old right endpoint, cross-central pair, or empty path, independently of the calculated G. Native finite controls do not replace the argument.