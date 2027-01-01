# Exact heterogeneous critical-aspect capacity curve and strict common-law iid gap

The earlier occupied-slice width-debt theorem gave a universal upper for critical aspect, and the subsequent arithmetic construction closed the exact singleton iid and heterogeneous saturation threshold. This note closes the **entire heterogeneous curve**, including the formerly unresolved subcritical region. It moreover proves that the stricter common-law iid envelope is strictly below it at every strictly subcritical positive aspect constant.

For the single-tap physical interval model (guards are simply consecutive open intervals between sites), let Λ_d^-(C),Λ_d^+(C) be the inferior and superior normalized large-k envelopes when the d independently drawn k-site motifs may have different laws, each motif having individual site-gap aspect at most C k^(d−1). Deterministic axes are allowed. Let Γ_d^±(C) denote the stricter same-law iid envelopes.

**Theorem.** For every fixed integer d≥2 and every C>0,
  Λ_d^-(C)=Λ_d^+(C)=min{2^(−d), C/[1+2^(d−1)C]}.      (1)
The upper is the previously established universal occupied-slice aspect cap. For C≥C_*=2^(−(d−1)), the exact saturation lower (even iid) is already proved. The new subcritical lower below uses a nonuniform cycle of largest-axis translations with all r residue classes, allowing a fractional *average* number of subdivided broad gaps without requiring each row to have the same integer subdivision count. This is an exact physical construction; it is not obtained by interpolating two discrete numerical densities.

**Second theorem (strict iid loss).** For every fixed d≥2 and 0<C<C_*=2^(−(d−1)),
  Γ_d^−(C)≤Γ_d^+(C)<Λ_d^±(C).                       (1a)
At and above the threshold they coincide; the leading small-C slope is one for both. Section 4.1 gives an explicit positive, nonoptimized deficit; the exact iid curve remains open. Section 4 proves (1a) by a finite width-debt stability argument, rather than assuming the largest/smaller specialization is indispensable.

## 1. The smaller axes fill an exact arithmetic residue grid

Fix d≥2 and C strictly below C_*, put t=d−1, n=floor(k/2), A=C k^t, and choose integers r=r_k→∞ with r=o(k), e.g. r=floor(sqrt k). Use n narrow guards on each of the first t axes, indexed j=0,...,t−1. On axis j set
  T_j=r n^j,    δ_j=T_j/(A+1).
Place the n narrow intervals at the actual site pairs (uT_j,uT_j+δ_j), 0≤u<n, and append residual sites at gap δ_j to reach k. For large k, A≥1, so the broad gaps are T_j−δ_j=A δ_j≥δ_j and their aspect is exactly A (or at most A with padding). All chosen narrow guards are consecutive real site pairs of the singleton model.

Put N=n^t. The full lower-axis narrow sum starts are exactly r h, h=0,...,N−1, each occurring once, by mixed-radix uniqueness of the integer Σ_(j=0)^(t−1)n^j u_j. Their full lower widths sum to
  σ=Σ_(j=0)^(t−1)δ_j = r/(A+1) Σ_(j=0)^(t−1)n^j.
This tends to zero: n^(t−1)/A=O(1/k), and r=o(k). Set the last axis's narrow width
  δ=1−σ.
It is positive for large k and tends to one. Every chosen full d-dimensional narrow sum window will have width exactly one. The integer lower residue step r allows the largest axis to use all distinct residues mod r while preserving almost maximal total range.

## 2. Design one exact length-Nr largest-axis cycle

We want r largest-axis narrow start positions y_0,...,y_(r−1) in a cycle of length N r:
  y_0=0, y_r=N r,
  y_j≡j mod r, and strictly increasing.
Let ∆_j=y_(j+1)−y_j for j=0,...,r−1. Requiring every ∆_j≡1 mod r guarantees the desired residues, including the wrap to y_r (which is zero mod r). We will make each physical gap between neighboring narrow guards divisible into an integer p_j≥1 of ordinary broad gaps satisfying the aspect bound A. Because the narrow width is δ, this is possible exactly when
  (p_j+1)δ ≤ ∆_j ≤ (p_j A+1)δ.                     (2)
Indeed the displacement ∆_j consists of one narrow gap δ followed by p_j broad gaps; split the broad part evenly, so each gap equals (∆_j−δ)/p_j ∈[δ,Aδ]. The splitting sites are actual real sites, not an interval approximated by an unphysical fractional count.

Choose the total number of broad gaps in the cycle as the integer
  B_r=ceil[(N r+r²)/(A δ)].
Since N/A→C_*/C>1 and δ→1, while r/A→0, one has
  B_r/r → C_*/C,                                  (3)
so for sufficiently large k B_r≥r. Distribute B_r among r positive integers p_0,...,p_(r−1) as evenly as possible (each floor or ceil of B_r/r), whose common upper bound is some fixed constant depending only on d,C. We next prove there are integer ∆_j satisfying (2), residue1 mod r, and exact total N r.

For each j let l_j and h_j be the smallest and largest integers congruent one mod r in the closed range (2), respectively. They exist for all large k since the upper bound grows like A and r=o(A) (indeed A=C k^t with t≥1 and r=o(k)), while the lower bound stays bounded. More explicitly,
  l_j≤(p_j+1)δ+r,
  h_j≥(p_j A+1)δ−r.
Therefore
  Σ l_j=O(r²)<N r
because p_j bounded and r=o(N). And
  Σ h_j ≥ Aδ B_r+rδ−r² ≥ N r+rδ >N r.
All l_j,h_j and allowed intervening increments are congruent one mod r, so their sums over r slots are divisible by r. The target N r is divisible by r too. Starting from all l_j, one can increase individual ∆_j by integral multiples of r up to h_j to achieve any total on this same r-grid between the sum of minima and sum of maxima. This is elementary additivity of finite integer interval ranges after dividing by r. Hence choose exact ∆_j with sum N r.

Then form y_j=Σ_(h<j)∆_h. They are strictly increasing, y_r=N r, and y_j≡j mod r. Equation (2) ensures the corresponding narrow interval [y_j,y_j+δ] has a strictly positive following broad gap, physically subdivisible into p_j gaps in [δ,Aδ]. The end of the last subdivision is precisely the next cycle's start y_r. Thus one whole cycle is an exact finite site sequence with r designated actual narrow guards and r+B_r consecutive gaps of lengths within [δ,Aδ]. Its closure endpoint can be shared with the next identical translated cycle; no duplicate real site is introduced.

The nonuniform p_j values are what remove the apparent integer obstruction at nonintegral ratio C_*/C. An ordinary periodic single-step largest motif would require either floor or ceil consistent subdivisions and lose capacity. Here all residues are preserved while only the *average* number of broad gaps is fixed.

## 3. Repeat cycles under the exact k-site aspect budget

Let
  L=floor[(k−1)/(r+B_r)].
Starting at site zero on the last axis, concatenate L translated copies of the gap cycle, each starting at c N r, c=0,...,L−1. Consecutive cycles share only their boundary endpoint, since the last gap lands exactly at the next start. Including the final boundary, the site count is exactly L(r+B_r)+1≤k. Append any residual sites at the minimum gap δ. All site gaps are in [δ,Aδ], so the aspect remains at most A=C k^t, the exact prescribed constant. All designated largest-axis narrow guards at
  c N r+y_j, 0≤c<L,0≤j<r
are actual consecutive site intervals of width δ; none of the subdivisions or appended sites lies inside a chosen narrow interval.

The last axis has L r designated guards. From (3) and r=o(k),
  (L r)/k → 1/(1+C_*/C).                             (4)
Here the floor error is ≤r/k→0, and the denominator (r+B_r)/r converges to a positive finite constant. Thus an actual fraction of largest-axis narrow guards is achieved matching the occupied-slice upper's natural count budget.

Consider every selected combination of the smaller-axis narrow guards (one per radix digit) and every selected largest guard. Its real start is
  c N r + y_j + r h,   0≤c<L, 0≤j<r, 0≤h<N,
and full width exactly one. If two such starts agree, reduce modulo r: y_j≡j gives equal j. Subtract this fixed y_j and divide by r: c N+h has unique mixed-radix decomposition for 0≤h<N, so c,h are equal. The lower-axis mixed radix then also uniquely specifies all their index choices. Therefore all (L r)N actual sums are distinct integers, separated by at least one, and their positive open unit-width intervals are disjoint (touching endpoints are excluded by definition). This proof directly verifies every full sum-window, not merely a count of distinct residues without physical widths.

The normalized pack is
  (L r)N/k^d → [1/(1+C_*/C)] C_*
                 = C/[1+2^(d−1)C],
using N/k^t→2^(−t)=C_* and (4). The construction exists for every sufficiently large integer k (no prime or special subsequence is required here), with deterministic possibly different motifs for the d axes, all obeying the same exact aspect cap. It follows that Λ_d^- has at least this value. The universal occupied-slice upper then gives equality with Λ_d^+, proving (1) throughout the subcritical region.

The construction also gives a concrete geometric interpretation of the rational curve: the d−1 smaller axes fill their maximal lower residue grid; the last axis spends a fraction 1/(1+C_*/C) of its site locations on selected narrow guards, and the remaining physical gaps on enough large displacement to keep all full sum-window intervals disjoint. Nonuniform subdivisions realize the fractional average expenditure exactly in the limit.

## 4. The iid envelope is strictly smaller at every positive subcritical C

We use two elementary uniform slice bounds from the singleton occupied-slice theorem. If each axis has m=k−1 guards and any set of full sum intervals is pairwise disjoint, a slice with one fixed guard has size at most L=(k/2)^(d−1), and a slice with two fixed guards has size at most L₂=(k/2)^(d−2). For no remaining coordinate the bound is one; for one remaining coordinate the fixed positive length ensures two adjacent guards have overlapping sum interiors, so an independent selection in a path has at most ceil((k−1)/2)≤k/2. For ≥2 remaining axes project away the fixed intervals: disjointness of full sums implies disjointness of projected intervals, and the earlier universal singleton product bound applies. We do not round the real upper L or L₂ down; these conservative exact bounds suffice.

Let A=Ck^(d−1), L=(k/2)^(d−1), m=k−1. For each axis j let its actual gap lengths be a_(j,i) (i=1,...,m), δ_j=min_i a_(j,i)>0, so a_(j,i)∈[δ_j,Aδ_j]. For any disjoint optimal pack of cardinality P let r_(j,i) be the number of its windows using guard i in axis j, and u_j=# {i:r_(j,i)>0}. Then Σ_i r_(j,i)=P, 0≤r_(j,i)≤L and u_j≥P/L. Since the full intervals all lie in the sum of the axis spans, width debt gives
  Σ_(j,i)(r_(j,i)−1)a_(j,i)≤0.
Define the nonnegative defect
  E = Σ_j [Σ_(i:r>0)(r_(j,i)−1)(a_(j,i)−δ_j)
             +Σ_(i:r=0)(Aδ_j−a_(j,i))].
The identity obtained by adding/subtracting these bounds on occupied and unoccupied guards is exact:
  Σ_(j,i)(r_(j,i)−1)a_(j,i)
    = E + Σ_j δ_j[P−Am+(A−1)u_j].
Consequently,
  E+(A−1)Σ_j δ_j(u_j−P/L)
    ≤ S := (Σ_j δ_j)[Am−P−(A−1)P/L].                (5)
This also proves the universal upper P≤U_k:=Am/[1+(A−1)/L], since every term on the left is nonnegative. The ratio U_k/k^d converges to F=C/[1+2^(d−1)C].

Suppose, towards contradiction, Γ_d^+(C)=F for some fixed strictly positive C<C_*. From the definition of the superior envelope there is a sequence k→∞ and admissible iid motif laws π_k with expected optimal pack cardinality P satisfying E_π[P]/k^d→F. They may vary arbitrarily with k; any approximation to the supremum suffices. On this sequence the nonnegative random deficit U_k/k^d−P/k^d has expectation tending to zero. By Markov there is a deterministic τ_k→0 such that its being ≤τ_k has probability 1−o(1). Call these tuples good. On every good tuple, with δ_D=max_j δ_j (choose any designated maximizing axis D, for ties choose smallest index), (5) yields uniformly
  S ≤ d δ_D [1+(A−1)/L] τ_k k^d = o(k^d δ_D).       (6)
Indeed A/L=2^(d−1)C is fixed. Also P=(F+o(1)) k^d uniformly on good tuples.

Let α=F/C_*=C/(C+C_*)∈(0,1/2). The maximizing axis D has
  P/L ≤ u_D ≤ P/L+S/[(A−1)δ_D],
hence u_D=(α+o(1))k from (6), because A is Θ(k^(d−1)). Call a guard small if its actual gap length is strictly below Aδ_j/2; this definition depends only on its own motif and k. Every unoccupied small guard of D contributes at least Aδ_D/2 to E, so the number of such unoccupied small guards is ≤2E/(Aδ_D)=o(k) by (5)–(6). The entire motif of D therefore has at most (α+o(1))k small guards.

Choose any fixed η>0 with 2(α+η)<1. Call a motif intrinsically bad if more than (α+η)k of its guards are small. On every good tuple and for all sufficiently large k, the designated maximizing motif is not bad by the preceding uniform bounds. If the common law has bad-motif probability b_k, the event that all d motifs are bad has probability b_k^d exactly by iid independence. On that event the designated maximizing motif is bad irrespective of how scales or ties are distributed, so the tuple is not good. Thus b_k^d≤Pr(not good)→0. It follows by a union bound that with probability 1−o(1) *no* motif is bad. There exist actual tuples which are good and have no bad motifs for every sufficiently large k along the sequence. Fix one such tuple at each k, choosing one maximum pack each time. Importantly this does not select one distinguishable largest law; all motifs must obey the same intrinsic small-guard count bound, even though their realized physical gap scales may be arbitrarily different.

For every axis j≠D, the number B_j of chosen windows that use a small guard in axis j is at most
  B_j ≤ u_D · (number of small guards of j) · L₂
       ≤ (α+o(1))k · (α+η)k · (k/2)^(d−2).
This follows by simultaneously fixing one actually occupied guard of D and one small guard of j, then applying the two-fixed slice bound. Upon division by P=(F+o(1))k^d, the upper ratio is at most 2(α+η)+o(1)<1 since F=α2^(−(d−1)). Therefore at least βP chosen windows use *big* guards a_(j,i)≥Aδ_j/2 in axis j, for some fixed β>0 and all sufficiently large k. As A→∞, for large k the occupied big-guard term of E satisfies
  a_(j,i)−δ_j ≥ Aδ_j/4,
and
  Σ_(i occupied big)(r_(j,i)−1) ≥ βP−m.
The subtraction counts at most all m guards, so βP−m=Θ(k^d) (d≥2). By (5)–(6) the contribution of this axis alone gives
  (Aδ_j/4)(βP−m) ≤ E = o(k^d δ_D).
Thus Aδ_j/δ_D=o(1) uniformly for every j≠D. In particular their aggregate physical diameter
  W=Σ_(j≠D)Σ_i a_(j,i) ≤ mAΣ_(j≠D)δ_j = o(k δ_D).   (7)

Finally, in any fixed guard slice of D with its guard width a≥δ_D, the full chosen intervals have widths at least a and lie in an interval of length a+W (regardless of positions and widths of the fixed or lower guards). Their disjoint interiors therefore restrict the slice cardinality to at most 1+W/a≤1+W/δ_D=o(k). There are at most m such slices, so the full pack has P=o(k²), contradicting P=(F+o(1))k^d and the strict positivity of F. This contradiction works also in d=2, where o(k²) is directly incompatible with a positive normalized coefficient. It proves (1a). Because equality with F was denied for *any* sequence of near-optimal iid laws, the strict bound applies to the superior envelope, rather than merely the nonattainment of a supremum at a fixed k.

The proof exhibits a genuine common-law obstruction: if the heterogeneous cap were asymptotically saturated, the largest scale would need a narrow fraction α<1/2, forcing every iid motif to have at most that intrinsic narrow fraction almost surely. This then forces the other scales to have diameters too small to support the required joint packing. The argument uses neither numerical optimization nor a limited ansatz for the motifs; arbitrary positive gap distributions, iid scale mixtures, internally irregular motifs and k-varying laws are covered.

### 4.1. An explicit (nonoptimized) strict gap

The compactness contradiction above can be quantified without any uniform assumptions on the common law. Put
  b₀=1−2α>0, K=d(2+C/C_*), H=1/C_*+4K/C,
  η=α b₀/16,
  τ=min{η/H, F b₀/32, b₀ F²/(128dK)} >0.
Then a uniform bound for all d≥2 and 0<C<C_* is
  Γ_d^+(C) ≤ F−2^(1−d)τ.                           (8)
The constant is intentionally weak; its point is a completely explicit, positive deficit throughout the interior.

For all sufficiently large k (depending only on d,C), U_k/k^d lies within τ of F, A≥4, A−1≥A/2, and m/k^d≤b₀ F/8. Define good as U_k−P≤τ k^d. On every good tuple, S≤Kτ k^d δ_D, P≥(F−2τ)k^d≥F(1−b₀/16)k^d, and
  u_D/k ≤ α+τ/C_*+2Kτ/C.
Hence the total count of small guards of D divided by k is at most α+Hτ≤α+η, so D cannot be intrinsically bad under the definition above. On the other hand, if *no* motif is bad, every other axis has small use fraction at most
  [(α+η)^2 2^(−(d−2))]/[F(1−b₀/16)]
    = (1−b₀)(1+b₀/16)^2/(1−b₀/16)
    ≤ 1−b₀/2.
For the last inequality use (1+x)^2/(1−x)≤1+4x for 0≤x≤1/16. For each nonlargest axis, the big-guard contribution then gives
  E ≥ (Aδ_j/4)[(b₀/2)P−m] ≥ (b₀ F/32) Aδ_j k^d,
using P≥F k^d/2 and m/k^d≤b₀ F/8. Combining with S gives
  W/(kδ_D) ≤ 32K(d−1)τ/(b₀ F) ≤ F/4.
But the largest-axis slice-length bound implies P≤k(1+W/δ_D)≤k+F k²/4, inconsistent for sufficiently large k with P≥F k^d/2. Thus neither the tuple where every motif is bad nor the tuple where every motif is nonbad can be good.

For any common iid law, let b be its intrinsic bad probability. The two monochromatic events are disjoint and have probabilities b^d and (1−b)^d. Their total is at least 2^(1−d) by convexity. They are contained in the event U_k−P>τ k^d. It follows that the expected deficit divided by k^d is at least 2^(1−d)τ. This holds uniformly over the common law at each sufficiently large k, so taking the supremum and superior limit proves (8). It also gives an alternative direct proof of (1a).

## 5. Consequences and open scope

The exact heterogeneous benchmark and the strict iid loss establish two distinct critical-aspect capacity curves. They agree at/above saturation and to first order as C→0, but the finite positive subcritical iid coefficient cannot equal the heterogeneous rational curve. This refutes the formerly proposed speculative equality of the two curves throughout the interior. The explicit separation bound is positive at each subcritical C, but neither supplies an exact formula for the iid interior nor a uniform positive gap as C approaches either endpoint.

All statements here concern the singleton interval kernel and actual physical open sum-window packings; no corresponding arbitrary-kernel formula or ellipse trace theorem follows. No external novelty claim.

## 6. Independent exact native controls

The standard-library verifier constructs actual rational site stocks for several subcritical rational C, d and k; computes the residue-constrained min/max increments, selects their exact total Nr, subdivides every last-axis gap into its actual p_j pieces, and checks each per-motif aspect. It verifies true sum-window starts and widths, all mixed radix and residue/cycle uniqueness conditions, and exact disjointness including allowed endpoint touching. Finite controls sample large packs only to keep replay bounded; the analytic construction proves all-k and full combinations.

A separate exact control enumerates all sum windows of small randomly generated actual rational gap stocks, computes their maximum disjoint pack by open-interval greedy and checks the width-debt identity (5), its nonnegative defect, one/two fixed slice bounds, intrinsic small-guard counting bound, big-gap contribution, and largest-axis diameter bound. These controls concern exact finite inequalities; the iid contradiction is the analytic argument, not an inference from random experiments.
