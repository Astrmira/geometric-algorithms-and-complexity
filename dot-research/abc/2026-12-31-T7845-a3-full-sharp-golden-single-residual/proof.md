# A3: the full single-residual sharp constant is 2 sin(π/5), including arbitrary nearest ties

## Main theorem

Let a finite Euclidean planar stock be in strictly convex position. Keep all ordered demands, with strict distance progress. Let F be the complete union of the forced nearest-neighbor edges, including **all** nearest ties; W₀ is their total cost. If an unrestricted optimum has precisely one edge ab outside F, then

    C−W₀ ≤ γ(U−W₀),    γ=sqrt((5−sqrt(5))/2)=2 sin(π/5).

The same construction bounds C−W₀ by γ|ab| whenever F+ab is feasible, whether or not optimal. The supremum of the single-residual ratio is exactly γ by the independent genuine all-distances-distinct six-site family. No nearest uniqueness, tree property, or perturbation of ties is needed below. The entire multi-residual A3 problem is still open; the previously obtained different exact 2/√3 constant for two-sided witnesses is not contradicted.

## 1. Local witness and exact cheap-spoke budget

If F+ab is plane, stop. Otherwise choose a crossing forced chord vt such that v is a nearest neighbor of t. Normalize a=(−1,0), b=(1,0), v=(p,h), t=(q,−k) with p≥0,h,k>0 by similarity/reflection. Put Q=|q| and E=1−p²−h². The witness comparison is

    2hk+2(Q−pq) ≤ E.

The diameter-disk and witness-exchange lemma of main chapter 19-length implies |v|<1 and that v replaces ab at both sources on every row previously served by ab. Also an initial plane collection of one or two spokes, one mark bundle at each endpoint, can be shortened to an admissible plane collection with no greater total length. Indeed remove F temporarily; for a failed chord apply the chapter's visible failure transfer into the first current face. Since each marked source has only one helper, transfer that entire bundle to its one new witness spoke. Every transfer decreases a length from a finite list, never branches at a fixed source, and maintains noncrossing. At termination reinsert F, since a forced chord crosses no admissible chord. We will construct only such one- or two-spoke repairs; unneeded bundles are discarded.

Write B=γ²=(5−sqrt(5))/2 and p0=2−B=(sqrt(5)−1)/2. If |av|+|bv|≤2γ, use v. We henceforth have the strict opposite inequality. The ellipse with foci ±1 gives h²>H_B=(B−1)(1−p²/B), E<E_B=2−B−p²/B. The convex upper-roof test from the preceding packet says t is a universal endpoint replacement if 2hk/(1−p)+q²+k²≤1. If t in fact serves all original endpoint rows, use t: the elementary one-sided witness geometry lemma (the previous two-sided-witness sharp packet) ensures |at|+|bt|≤4/√3 whenever v costs more than 4/√3. Therefore assume some endpoint fails, so

    M_actual=2hk/(1−p)+q²+k²−1>0.

We reuse the exact rational 10,000-cell bound (reproved by the supplied verifier) at B_lo=69/50:

    .26<p<.64, h²<.37, k<.48,
    M_lo<.035, where M_lo=E_lo/(1−p)+E_lo²/(4H_lo)−1,
    0<M_actual≤M_lo−2Q+Q², Q<.018<.02.

For each rational interval [l,u] of p use E_lo(l) and H_lo(u) as upper/lower bounds. E_lo≤0 cells impossible; all surviving cells satisfy M_lo<.035, outside [.26,.64] M_lo≤0, possible cells satisfy k<.48, and evaluating M at h²=.37 proves h²<.37. The integer verifier uses strict rational inequalities on the entire cells. The last inequality follows from the witness, Q≤1/2, and 2(.018)−(.018)²>.035.

Define D=E−2hk−2(Q−pq)≥0, L=|vt|. Then

    L²=(1−Q)²+k²−D,
    D<(1−p)(M_lo+Q²−2Q)≤.74(.035+Q²−2Q)<.035,
    L²>.9254+k².

In particular |av|>|at|, |bv|<L, and |at|+|bv|<2.10<2γ. These follow for example from |at|²<1.2708, |bv|²<.9176, and |av|²>1.26². If t serves all original a-rows, choose at,bv, which do not cross, and finish. We are left with at least one actual geometric t-failed a-row.

Such failures have an upper target w=(r,H), r>0: t is in the unit disk and serves all lower X>0 targets. As |vt|≤|at|<|av| and |bt|<2, t improves the rows to v and b. Its bisector-improvement vertices form an interval in cyclic order after a. Thus an upper failed w must be on the arc a→v, before v. Its coordinates satisfy 0<r≤p and H≤W(1−r), W=h/(1−p), by the convex upper lines through a,v and v,b. Squaring its failed comparison gives

    2(1+q+kW)r ≤ M_actual<.035,     r<.018.

We now prove the **exact** affordable budget for any such failed target w:

    |aw|+|bv| < 2γ.                                      (1)

The old roof numerator at B is (p−B)² G(p) with

    G(p)=p³+(3−2B)p²+B(B−2)p+B(3B−4),
    G'(p)=3(p−B/3)(p−(B−2)).

Since B²−5B+5=0, G(p0)=0 and G strictly increases for p≥p0. M_actual>0 implies M_B>0 and hence p<p0. Put J(p)=(1−p)²[4B/(2−p)²−1]. Substituting h²=J in M = E/(1−p)+E²/(4h²)−1 gives, after multiplying positive denominators and writing u=2−p∈(B,2], the numerator

    4(4B−u²)(u²−4Bu+4B)+(2u²−4Bu+4B)²
      =16B[(1+B)u²−6Bu+5B].

Its roots in u are B and 5/(1+B)>2, so this numerator is nonpositive. M strictly decreases with h² when E≥0. (If J≥1−p², the bound h²<J is immediate.) Therefore

    h²<J(p), W²<4B/(2−p)²−1 <1.9, W<1.38.

At r=0 the mixed cost is (2−p)sqrt(1+W²)<2γ. For p≥.45, H_B_lo/(1−p)² is increasing and exceeds 1.05 at .45, so W²>1.05 and r<.018 gives (1+r)²+W²(1−r)²≤1+W². For .26<p<.45, use h²<.37 and c=1−p∈[.55,.74]; (1+c)²+.37(1+1/c)² is convex in c, and its endpoint values give unperturbed cost <2.312. Moving from (0,W) to (r,W(1−r)) costs at most r sqrt(1+W²)<.027; the total is <2.339<2γ. This proves (1).

For all upper targets (X,Y) with X>0, w itself improves the source a. Indeed Y is at least the appropriate side of the triangle a,w,b for 0<X<1; the linear comparison (1+r)X+HY>(r²+H²−1)/2 holds on each side (at the endpoints 0,r,1). At X=0 the strict margin follows from r<1, at r from direct improvement, and at 1 from |bw|<2, which follows from |bw|²≤1+W²<3. For X>1 it follows from Y≥0. The failed target height also obeys H>.8 by its comparison 2kH≥1−q²−k²+2(1+q)r and the bounds on k,Q. Moreover k>.30: M_actual>0 and W<1.38 exclude k≤.30. We will use these bounds and r<.018 below.

## 2. A cheap crossing on a strictly progressing F path, or a useful upper neighbor

Take w with minimum |aw| among **all** t-failed original a-targets. By (1) and the assumed expensive-v inequality, |aw|<|av|<2. Follow a strictly greedy path w→a in the feasible graph F+ab. It cannot visit b (whose distance to target a is 2), and therefore uses only F.

If the path crosses ab before reaching a, its first upper-to-lower edge is a forced crossing chord. One endpoint is nearest to the other, and the nearest endpoint is an admissibility witness for ab, hence a universal replacement. Both endpoints on this path have distance to a at most |aw|. Use the witness at a and v at b, of combined cost ≤|aw|+|bv|<2γ. They do not cross: a lower witness lies on the lower arc, and an upper witness is strictly before v on the upper arc. For the latter assertion, all upper vertices after v have distance to a at least |av|. For X∈[p,1] their height is at least that of line vb; the derivative of squared distance along that line starts positive because E>0 and is increasing. For X>1 the distance is ≥2. Strict convexity makes the line x=p meet the upper arc only at v. This certifies compatibility of initial spokes without assuming they are already admissible.

If the path never crosses ab before reaching a, its final edge is au∈F with u upper, |au|≤|aw|. We now show when this **old** upper neighbor covers every failure of t. Suppose all upper vertices u have relative directions

    u−a=(d_x,d_y), d_y>0, d_x ≥ −.12 d_y.                (cone)

For every failed target w'=(r',H'), r'<.018 and .8<H'<1.38. Thus the ratio H'/(1+r') exceeds .78 and is less than 1.38. If d_x≥0, the dot with w'−a is at least min(1+r',H')||u−a||, which exceeds |aw'| ||u−a||/2 by the aspect bounds. If d_x<0, putting σ=−d_x/d_y≤.12, the dot divided by ||u−a|| is

    (H'−σ(1+r'))/sqrt(1+σ²)
      ≥ (H'−.12(1+r'))/sqrt(1+.12²) > |aw'|/2.

The last follows from 4(z−.12)²>(1+.12²)(1+z²) for z≥.78: the polynomial is positive at .78 and increasing. Because |au|≤|aw|≤|aw'|, u strictly improves every failed a-row. They are already paid by F. Choose t at a for all remaining rows and v at b, costing <2.10.

The cone holds in either of two geometric situations. For any lower stock vertex z with relative direction z−a=(c,−l), l>0, convexity of the cyclic triple u,a,z gives d_x l+d_y c>0 for every upper u. If some lower vertex has x<−1, then c<0, so upper directions are entirely forward (d_x>0). More generally any one lower vertex with c/l≤.12 proves the cone. In either situation the w→a path lemma finishes the problem. This argument survives arbitrary forced ties and does not require any forest.

## 3. If a→t is already paid, use the upper target itself

We may therefore assume **no lower stock vertex has x<−1**. Suppose a→t is already served by F; this always holds if q≤0 because ab cannot strictly improve that row. Let u∈F be a neighbor of a that improves t. Set A=1+q, and write lower coordinates as (X,−Y), Y≥0.

Every original a-lower target with X>0 except possibly t has X>q. Indeed if 0<X≤q (only possible for q>0), convex lower-roof depth is ≤k/(1−q), so the distance to t is far smaller than L, violating t's nearest-distance property. If u is lower, its relative coordinates are (c,−l) with c,l≥0 by the no-lower-left assumption. Improving t gives ||u−a||²<2(Ac+kl). Therefore u improves every lower target with X>q,Y≥k.

If u is upper with relative coordinates (c,d), d>0, progress to t gives ||u−a||²<2(Ac−kd), implying c>kd/A. For every lower target X>q, lower convexity after t gives Y≤k(1+X)/A, hence

    c(1+X)−dY ≥(c−kd/A)(1+X) > Ac−kd.

So this u already improves all such lower targets. In both cases t itself is already paid by hypothesis.

For every remaining shallow lower target x=(X,−Y), 0≤Y≤k, X>0, x≠t, the nearest-distance constraint at t gives (X−q)²≥L²−k²>.9254, so X>.94. The failed upper target w nevertheless improves x, since

    Hk+(r²+H²−1)/2
      ≤ r²/2+Wk+(W²−1)/2
      ≤ r²/2+p(1+W²)/2
      < .90.

Here Wk≤E/[2(1−p)] by the crossing witness inequality, and p<p0<.62, 1+W²<4/B with B>1.38; r<.018. The expression (1+r)X−HY exceeds the required threshold. Thus w serves all upper a-targets and all remaining shallow lower ones; old F serves the other lower rows. Use aw,bv, whose noncrossing and cost were proved in section 1. This closes the q≤0 regime and the paid a→t regime for every nearest tie pattern.

## 4. The remaining genuinely tied regime

Finally q>0, no lower vertex has x<−1, and a→t is not paid by F. The ordered demand t→a is already served by F (t is not an endpoint of ab). Since |av|>|at|, there is some F-neighbor z≠v of t with |az|<|at|. It cannot be a (would pay a→t), nor b. If z is upper, the forced chord tz crosses ab. If z chooses t, then t is already a universal replacement. If t chooses z, then z is a universal replacement, with |az|<|at|<|av|; it lies before v on the upper arc. Either directly gives the cheap compatible at/bv or az/bv repair.

So z is lower. We first exclude the possibility that z chooses t. More generally no lower z can satisfy |tz|≤|az|<|at|, since every z has |tz|≥L. Write z=(X,−Y), A=1+q, R²=A²+k². If X≥q, then Y<k and X−q<R−A<.118, giving |tz|²<.014+k²<L². If X<q, write s=q−X>0. Convex lower-roof depth gives Y≤k(1+s/(1−q)). Squaring |tz|≤|az| yields

    2As≤A²−k²+2kY≤R²+2k²s/(1−q),
    s≤R²/[2(A−k²/(1−q))]<.86.

Thus |Y−k|≤k, and |tz|²<.86²+k²<L². This contradiction proves that z does **not** choose t. The only way to have the forced edge tz is that t chooses z in a genuine outgoing nearest tie. Hence |tz|=L and |az|<L. In particular X<q (the first part of the same geometric calculation did not use |tz|≤|az|). Write z−a=(c,−l), 0≤c<A, l>0.

If l≤k (a shallow tied neighbor), put delta=R²−L²=4q+D. The circle identity gives

    delta=2Ac−c²+2kl−l²≥Ac+kl≥k(c+l).

Thus c<.118, and |az|≤c+l<.115/.30<.384. In particular z has X<0, so the ordered demand a→z must already be paid by F. Let u be a F-neighbor of a improving z. If u is lower, its relative coordinates are nonnegative as above, and the inequalities c<A,l≤k give that improving z also improves t. This contradicts the remaining-regime assumption. Therefore u is upper. Its relative horizontal coordinate is positive, since its dot with (c,−l) is >||u−a||²/2>0. Moreover |au|<2|az|<.768. Every t-failed upper target has relative coordinates (1+r',H') with H'>.8. Their dot with u−a is ≥.8|au|>|au|²/2. Thus u already pays all such failures; use at,bv.

If l>k (a deep tied neighbor), set s=A−c=q−X>0. Its convex lower-roof depth gives l−k≤ks/(1−q), so

    s²[1+k²/(1−q)²]≥L²=(1−q)²+k²−D,
    c≤2q+D/(1−q)
      < 2q+(.74/.98)(.035+q²−2q) < .036.

For the last bound the displayed rational increasing quadratic on [0,.018] is <.036 at .018; the use of .98 in the denominator is legitimate on the actual region where its numerator is nonnegative. Since l>k>.30, c/l<.12. Convexity at a therefore gives the cone of section 2 for all upper vertices. The w→a strict-path lemma finishes this last case.

These cases exhaust all possible choices of the additional forced neighbor, including multiple nearest ties. No deletion of tied forced edges or limiting perturbation has occurred. All initial repairs are one or two noncrossing marked spokes of the stated length; visible shortening and reinsertion of F give the genuine plane optimum bound. Combined with the independent six-site golden family, the single-residual supremum is now exact in the full original nearest-tie convention.

## Exact and independent controls

The scalar bounds and the golden numerator use the same independently replayed polynomial identities over Q(sqrt(5)) and 10,000 exact rational interval cells as the unique-nearest packet. The additional cone, shallow/deep inequalities are also checked with exact rational arithmetic. The physical tie control uses rational circle parameterization with common integer scaling: t-circle vertices are *exactly* equidistant by integer squared distances. It includes 11,631 real convex tied stocks where v is expensive, 10,299 actual t-failed a-target cases, 3,216 actual improving lower tied-neighbor instances, 540 deep and 2,676 shallow such cases, 12,705 upper cone comparisons and 15,701 shallow lower target checks. The tie controls explicitly verify t's true nearest-circle property, rather than merely rounded numerical equality. The all-demand stress controls inspect 48,818 integer convex stocks, 3,977 with actual nearest ties, 103 actual crossing one-residual feasible cases including 41 with ties; all 103 have a true noncrossing marked-spoke repair at the sharp bound by exact radical comparison. The proofs, not occurrence frequencies in these fixed banks, establish the entire theorem. The shallow branch's hypothetical extra failed-helper case is carried by the algebra; this particular random circle bank did not encounter it.

Source: latest main 160e9e21e5d748dd3898a0c8015647361bda38b2ee707284deeaeb0e7b5abe60; main chapter 19-length and preceding A3 proofs. The unrestricted number-of-residual-edges coefficient 41.64 question is not settled here.
