# C1–C3: sharp finite-radius-count profile on a fixed sphere of centers

This concerns the number of different allowed radii, not sample coordinates or sample support. New result extends packet 177 (curved center locus and sphere-center singleton/radius-band transition) quantitatively. It also gives an abstract union-of-finitely-many-3D-halfspace-families sampling theorem. No solution of free C1 common polynomial-width window or C2 logarithmic coordinate size is claimed.

Fix center sphere Σ=S_ρ(O) in ordinary R³, ρ>0. Fix any nonempty relatively open patch U of allowed centers. Let J contain a nonempty open interval strictly inside (0,ρ). For N≥k≥1 and integer M≥1, define H_{Σ,U,J}^{≤M}(N,k) as the maximum of τ_k over N actual distinct sample labels and any radius palette A⊂J of at most M positive real values. Queries are actual open balls with centers in U∩Σ and radii in A. Define R=N/k and L=min{k, ln(2+R), ln(2+M)} (natural log).

**Theorem.**
\[
                H_{\Sigma,U,J}^{\le M}(N,k)=\Theta(RL).        \tag{T}
\]
Constants may be chosen absolute, independent of N,k,M,ρ,U,J; precision is unbounded. The upper holds on the whole sphere for any positive radius palette, including palettes above ρ, even if given *in advance* rather than maximized. Lower chooses the palette, whose values can lie in an arbitrarily narrow specified open band strictly below ρ. No claim here of sharpness for a palette entirely above ρ or for every prescribed palette in that lower regime.

More generally, let a labeled stock P of N elements be given with M range families. For each family i, assume P is partitioned (independently of the choice of query in that family) into ≤B classes, B fixed, and on each class all traces of the family are restrictions of halfspace traces on a labeled R³ feature representation, which may depend on i and class. Then there exists a common strong net for all k-heavy ranges of the M families of size
\[
                            O_B(R\ln(2+M)).                  \tag{G}
\]
This improves the immediate O(MR) union of linear halfspace nets. We prove (G) directly, without assuming arbitrary range systems with linear individual nets have such a property.

## 1. The abstract repair theorem

Use the standard linear strong epsilon-net bound for halfspaces in Euclidean 3-space (Matoušek–Seidel–Welzl, SoCG 1990, corrected version), also for a labeled feature stock and any absolute threshold t, O(n/t). A single feature representation need not be injective: on finite data, select one strict halfspace per realizable trace (shift its affine threshold to make all signs strict). A sufficiently small common perturbation of the labeled features then preserves all these traces. We may choose the perturbation in general position (all features distinct, no three collinear, no four coplanar). The selected label net for perturbed features maps back to the same labels. Do this independently for each of the finitely many feature classes of all M families. It is only an auxiliary representation, not a perturbation of physical sample points/queries. Every original halfspace trace in each class is retained.

Put t₀=ceil(k/B) and t₁=ceil(t₀/3)≥k/(3B). Omit classes of size n<t₀, which cannot contribute a heavy share. For each original k-heavy range in family i, at least one class of that family contributes ≥t₀ original labels.

Take one shared Bernoulli sample S of P, with inclusion probability
\[
                p=\min\{1,C_B\ln(2+M)/k\}.
\]
Choose the fixed constant C_B sufficiently large below. If p=1 select all labels, of allowed size O_B(R ln(2+M)). Otherwise p k=C_B ln(2+M), and p t₁≥C_B ln(2+M)/(3B), so take C_B large enough to ensure p t₁≥1. For each class, its restriction of S is Bernoulli p, though samples are not independent across classes of different families (no independence across classes will be needed).

In a class having at least four sampled features, the sampled convex hull K is full-dimensional by general position. For every facet F, let C_F be its conflict list, consisting of all feature labels in the class lying strictly outside its oriented facet plane. If |C_F|≥t₁, take a linear halfspace strong net on C_F at threshold t₁, of size ≤C₀ |C_F|/t₁. Add its corresponding original labels to the repair set.

To check coverage, consider an open class halfspace H={x:a·x>b} with ≥t₀ labels disjoint from S, and nonzero a. (The entire class case with S empty is handled by fallback; if S nonempty H is not all features.) Let v be a maximizing vertex of a·x on K, so b≥a·v. The normal cone of K at v is the conic hull of the outward normals of all its incident facets. By conic Carathéodory in R³, a is a nonnegative linear combination of at most three such normals. (This elementary fact follows by eliminating a linearly dependent generator while keeping nonnegative coefficients, until at most three linearly independent generators remain.) Every x∈H has a·(x−v)>0, hence at least one of those selected outward facet normals has positive value on x−v. Thus each label of H belongs to the union of at most three chosen facet conflict lists. At least one C_F contains ≥ceil(t₀/3)=t₁ labels of H. Their intersection with H is a halfspace trace in C_F. The local repair net therefore hits H. The argument gives coverage for all original k-heavy ranges via a heavy class, as the auxiliary feature perturbations preserve all original traces.

If a class K has fewer than four sampled points, use instead one ordinary linear halfspace net on its entire n-label feature stock at threshold t₀; its size is O(n/t₀). Thus every original range is covered even on small/empty sample outcomes. The entire construction selects actual data labels.

## 2. Expected repair cost

For any given class, define a potential oriented triple as any three distinct feature labels with their plane and a choice of its strict outside side. Its defining set has size exactly three and its conflict count m is the number of other labels strictly on that side. General position ensures no other label is on the plane. Say that the potential triple appears if all three labels are sampled and no conflict label is sampled, even for a sample of exactly three. For any sample of size ≥4, appearing oriented triples are precisely the (simplicial) oriented convex hull facets. For size three there are just two appearing orientations; for size ≤2 none. In all cases their number is O(|S_class|) by the planar polyhedral Euler bound. Real genuine facets used in §1 form a subfamily of these candidates.

For independent Bernoulli p, appearance probability is exactly p³(1−p)^m. At sampling probability p/2 it is (p/2)³(1−p/2)^m; hence the ratio is at most
\[
          8\left({1-p\over 1-p/2}\right)^m
                         \le 8e^{-pm/2}.                    \tag{1}
\]
For m≥t₁ and p t₁≥1, the quantity (m/t₁)e^{-pm/2} is at most a universal constant times e^{-p t₁/4}. Indeed x=m/t₁≥1, A=p t₁≥1; x e^{-Ax/2}≤e^{-A/4} sup_{x≥1} x e^{-x/4}<∞. Thus the expected total facet-local repair cost for the class is at most
\[
    O(e^{-p t_1/4})\,\mathbb E_{p/2}[\#\text{appearing triples}]
             =O(p n e^{-p t_1/4}).                           \tag{2}
\]
No assumption on independence of possible facets is needed; apply (1) termwise and sum.

When |S_class|<4, using the linear fallback net costs O(n/t₀). A binomial sample size X has
\[
 \Pr(X<4)\le e^3\mathbb E e^{-X}
       =e^3(1-p+pe^{-1})^n\le e^3e^{-(1-e^{-1})pn}.
\]
Since n≥t₀≥t₁ and p t₀≥1, the expected fallback cost is O(p n e^{-p t₁/4}). Summing these costs over all classes of M families, with total class-label count ≤MN (each family is a partition; omitted classes can only reduce the sum), gives
\[
 \mathbb E |S\cup\text{repairs}|
   \le pN+O(M p N e^{-p t_1/4})=O_B(pN)
\]
once C_B≥12B times a sufficiently large absolute constant. Indeed e^{-p t₁/4}≤(2+M)^{-C_B/(12B)}. By averaging there is a realized shared sample + repairs with this bound, and every realization covered all target heavy traces by §1. This proves (G). The proof works with open/closed halfspace traces via the finite strict feature-representative step, and when the family has ≤B classes including some empty.

## 3. Application to spherical centers: upper

Translate O to zero. For data label p, a center c with |c|=ρ, and a radius r fixed for one palette entry, the exact ordinary ball test is
\[
                2c\cdot p > D_p,\qquad
                         D_p=|p|^2+\rho^2-r^2 .
\]
For that radius-classify labels as D_p>0, =0, <0, before seeing any center. Transform p into ψ=p/|D_p| if D_p≠0 and ψ=p otherwise. Ball membership on the three classes respectively is 2c·ψ>1, >0, >−1. Hence (G) applies to the M radii with B=3, giving O(R ln(2+M)). The three class partitions may be different for different radii, which (G) explicitly allows. The net uses exactly selectable sample labels, not transformed synthetic sites.

The unrestricted ordinary 3-dimensional ball VC theorem gives O(R ln(2+R)); selecting all costs N=Rk. Taking the best of these three valid nets gives the upper O(RL), independent of whether the radii are below, at, or above ρ, and of their spacing or the center patch. The upper is for any palette, chosen ahead of time or otherwise.

## 4. Sharp lower by true radial isolation and common palette

We use the complete pointwise sharp log profile at k₀~ln n₀ from packet 177, which itself transfers existing main's b=1 switch thm:profile with true centers on a given nonflat C² patch. Specifically for every sufficiently large integer n₀ and k₀=ceil(ln n₀), a finite exact witness bank on n₀ actual distinct data labels has τ_{k₀}≥c₀ n₀ for an absolute c₀>0. Choose spherical centers in an arbitrarily small open neighborhood of any specified point on S_ρ(O), radii arbitrarily near any given r₀>0, and data in an arbitrarily small neighborhood of the inward normal seed p₀=o+r₀ (O−o)/ρ. All witness signs are strict. This remains true with localization windows depending on the finite n₀: the old combinatorial bank is fixed first, and packet 177's choices of base and horizontal scale place its exact realization in the requested tiny windows. Thus no uniform metric precision is assumed.

Fix a radius r₀ strictly between 0 and ρ in an open subinterval of J. We first state the rotation-copy mechanism. For any finite q≥1 choose q distinct center directions u_i unit with o_i=ρ u_i in the allowed open patch U of the sphere (now O=0). Their corresponding inward data seeds are p_i=(ρ−r₀)u_i. For i≠j:
\[
 |p_j-o_i|^2-r_0^2
        =2\rho(\rho-r_0)(1-u_i\cdot u_j)>0.                  \tag{3}
\]
Here r₀<ρ is essential. For q=1 no cross exclusion is needed. Finitely many strict cross-separations allow common positive widths for center and data neighborhoods of o_i,p_j and a radius interval (r₀−δ,r₀+δ)⊂J such that every query whose center is near o_i and whose radius is in this band strictly excludes all points near p_j for j≠i. Shrink the center disks inside U, and data neighborhoods mutually disjoint. The same widths can be used for all groups, by their finite number. This follows by ordinary continuity of squared distance and radius, not a virtual independence assumption.

Implement the hard base stock and exact witness bank at o_1 with those tiny data/center/radius neighborhoods. Choose a representative genuine ball for each distinct nonempty hard witness trace of size≥k₀, deduplicating only equal traces on the base stock. There are at most 6 n₀^5 distinct traces (lift ordinary R³ balls to halfspaces in R⁴, VC dimension at most 5, use Sauer bound), so the number of **distinct real physical radii** of this representative bank is at most 6 n₀^5. Shrinking a representative's radius isn't needed, because packet 177 already gives strict traces. All these radii lie in the chosen band.

Replicate each base label by ℓ distinct sufficiently near actual points, preserving every representative ball's strict inside/outside tests on all its copies. The new block has ℓ n₀ actual points. If ℓ k₀≥k, then every representative k₀-heavy base trace induces a k-heavy trace on it. A net hitting all these traces must project to a base-label net; even allowing multiple selected copies of a single label does not lower the required number of labels. It needs ≥c₀ n₀ actual points.

For each i choose an orthogonal rotation fixing O that sends u_1 to u_i. Rotate the whole replicated block and its representative witness bank. Their centers still lie on S_ρ(O) in the desired disk; sites lie in their prescribed neighborhoods. Their radii are **exactly the same** palette in every rotated copy. By (3) and the fixed neighborhoods, each witness ball from block i excludes all other blocks. Thus taking all q blocks forces at least q c₀ n₀ selected points in their union, with at most 6 n₀^5 different radii total, independent of q and ℓ. Fill any remaining stock labels outside all finitely many witness balls, choosing distinct additional points. Filler changes none of the required traces, so cannot reduce this lower. This is genuine physical isolation on the very same fixed center sphere, not a scaling or translation that moves allowed centers or introduces new radii.

## 5. Parameters for the uniform order lower

Let L=min{k, ln(2+R), ln(2+M)}, so L≥1 for k,M≥1,R≥1. For L bounded by a fixed large absolute constant, the single-radius disjoint trace lower of packet 177 gives τ≥floor(R)≥R/2=Ω(RL). Choose any allowed radius in the open subinterval J; the construction on spherical centers is valid arbitrarily locally.

For larger L choose a small fixed a, e.g. a=1/16, and
\[
 n_0=\lfloor e^{aL}\rfloor,\quad k_0=\lceil\ln n_0\rceil,\quad
 \ell=\left\lceil{k\over k_0}\right\rceil,\quad
 q=\left\lfloor{N\over\ell n_0}\right\rfloor .
\]
By increasing the fixed cutoff for L we ensure n₀ is above the absolute threshold for the critical-profile lower and k₀≥1, k₀≈aL≤k. Also 6 n₀^5≤6(2+M)^{5a}≤M because M≥e^L−2 and 5a<1. Further \(\ell\le2k/k_0\), and \(n_0\le(2+R)^a\), which for R≥e^L−2 with large L ensures \(\ell n_0\le2k n_0/k_0\le N/2\). Thus positive q≥N/(2ℓ n₀), chosen before any geometry localization. The lower from §4 satisfies
\[
 q c_0 n_0\ \ge {c_0 N\over2\ell}\ \ge {c_0\over4}{N\over k} k_0
                        \ =\ \Omega(RL).
\]
The one chosen palette covers every witness, and the points number exactly N after filler. All constants are independent of geometry by the exact arbitrary-localization result in 177. This proves (T).

## 6. Scope and provenance

The upper is a common net on one sample for all members of a *finite radius palette*, not a single sequence of samples simultaneously optimal at all k. The lower may change the location and number of blocks, base stock and radius palette when N,k,M change. Its rotations preserve the common radius palette exactly; a different copy does not consume new radius values. It proves that merely bounding count of allowed radii interpolates logarithmically on the fixed center sphere (not just linearly in count), and that a singleton and unrestricted band are the opposite endpoints. Radii below ρ in the lower are essential for (3); we do not extend that lower to arbitrary prescribed values, to palettes entirely above ρ, or to short bits.

Known existing main note71 and related support-cylinder count results change the *sample* support and tangent-ball conditions. The statement here fixes the *query-center sphere* and allows unrestricted data. Main's 09-switch.tex thm:profile and packet 177 provide the critical one-bank input. The abstract sampling/normal-cone theorem (G) is given independently. Native controls check actual spherical rotations and identical radii, finite cross block isolation/replication/filler, exact halfspace normal-cone coverage and potential facet occurrence probabilities. They are not substituted for the analytical asymptotic proof.
