# Constant-cylinder reduction and precision-free transverse local-dispersion count

This extends the preceding double-lacunary monomial-profile result. Its two remaining positive profiles are exactly reduced to a bounded physical transverse band, and then a new four-list contradiction counts every radial-chain row furnishing a locally dispersed transverse stock, including arbitrarily thin one-dimensional transverse strips. Outer angular/radial precision and the exact cylinder width do not enter. The remaining simultaneous radial and **physical transverse** lacunary case is still open.

## 1. Exact inversion and stock-mass-bounded positive transverse bands

Work in a fixed group with a common genuine physical anchor o (translate to zero), common angular slope a, and a transverse orientation fixed from the preceding group. Use actual physical sector coordinates \(t=x>0\); the other physical coordinates are \(t a+(Y,Z)\) in the transverse orthonormal two-dimensional coordinates of that group. Thus Y and Z are fixed actual linear functions of physical position, and the original cone sector gives \(t^2\le\|p\|^2\le3t^2\).

The double-lacunary monomial-rank theorem left growing subsequences with either \(s\le Y\le Cs\) or \(s t^2\le Y\le Cs t^2\), and \(|Z|\le C'Y\), for fixed C,C' but arbitrary positive row-specific s. The true physical t scales of these markers are lacunary. The former is already a bounded transverse band. For the latter use one common ordinary inversion about zero, \(p'=p/\|p\|^2\). The actual outside-positive sphere power is exactly multiplied by the positive \(\|p'\|^2\) to become
\[
 D\|p'\|^2-2c\cdot p'+1,\qquad D=\|c\|^2-r^2
\]
for the original real sphere. This identity compares actual signs on every original stock label except the excluded anchor, not approximated curve signs. In the preceding mass-band horizon setup o is missed, D≥0; for D>0 this is a true ordinary ball after division by D, and for D=0 it is a true halfspace. The same proof below would also tolerate D<0 (an exterior sphere, after a positive normalization); no such additional case is needed for the present application. Point-pair codegree is unchanged by invertibility.

Because t,Y,Z are actual linear coordinates, under inversion
\[
 t'=t/\|p\|^2,\quad Y'=Y/\|p\|^2,\quad Z'=Z/\|p\|^2 .
\]
The parabolic profile gives \(s/3\le Y'\le Cs\) and \(|Z'|\le C'Y'\). Also \(t'\asymp 1/t\), so the true physical radial order is reversed, with gap ratios preserved up to a fixed constant. All labels stay in the same dominant-coordinate sector and angular orientation. We therefore reduce each profile to one of two fixed physical charts (original or inverted) with positive bounded-factor transverse coordinates and actual lacunary t.

Choose a dyadic endpoint \(s_0\) comparable to the lower profile band endpoint (also adjusting the harmless factor 3 after inversion), so the chosen markers lie in the stock subset
\[
 s_0\le Y\le C_1 s_0,\qquad |Z|\le C_2 s_0 ,
 \tag{1}
\]
with fixed absolute C_1,C_2. Include the original sector restriction on this group stock. For each actual positive Y label the dyadic code s_0 has only O(log C_1) possibilities, irrespective of its size or numeric precision. Thus duplicating stock over all these two chart choices and all nonempty band codes costs only a constant factor in total original group stock sizes. We can henceforth consider one such fixed band stock of n labels. The sector and bounded fixed angular reference a imply \(Y\le C t\), hence every band label has \(t\ge c s_0\). Its transverse coordinates (Y,Z) have total span \(O(s_0)\).

## 2. A new four-list difference test in a transverse local chart

After translating the transverse coordinate origin to any point of the bounded transverse region and scaling its two coordinates by a positive length L≤C_3 s_0, write the chart \((t,U,V)\) with \(|U|,|V|\le1/2\) on the selected labels. The translated actual physical quadratic has form
\[
 Q(t,U,V)=t^2+\|a t+L(U,V)\|^2
\]
after aligning the transverse basis. Here a is the fixed bounded two-coordinate slope. This formula is exact for physical positions relative to the translated chart origin (a constant transverse translation changes only the affine part of an actual quadratic score). Because \(t\ge c s_0\) and L≤C_3s_0, it satisfies on all these actual selected labels
\[
 t^2\le Q(t,U,V)\le C_Q t^2
 \tag{2}
\]
with a fixed bound independent of d, L, t, and precision. The actual row scores in the chart, allowing balls, inverted halfspaces or inverted exterior spheres, have form
\[
 f_i=\gamma_i Q+a_i t+b_i U+c_i V+d_i
\]
with real \(\gamma_i\) (0 for a halfspace in a suitable positive score normalization). True membership is still strict negativity.

Fix common \(0<r_0\le u_0\), \(0<\theta\le\rho\le2\), \(h=c\theta\) for small fixed c depending on C_Q, and \(|\alpha|\le2\). Choose one coordinate U as the distinguished transverse coordinate (it can be either transverse axis; relabel the other V). Also fix a sign side \(\sigma\in\{-1,1\}\). Each row sharing the code selects four disjoint lists, each with at least two true hit labels:

1. \(t\le h r_0\) and \(|U-\alpha|\le\rho/1024\).
2. \(t\le h r_0\) and \(\sigma(U-\alpha)\ge\rho/4\).
3. \(r_0\le t\le u_0\).
4. \(t\ge u_0/h\).

All lists have bounded U,V as above and (2). Group the rows also by the sign of the actual V coefficient c_i. If it is nonzero, divide each score by its positive absolute V coefficient; otherwise leave the scores unscaled. For two rows in this group the difference is exactly
\[
 g=C+a t+b U+\lambda Q
\]
with the V term canceled. Suppose each list has a true exclusive marker of each of the two rows. Then g gives opposite strict signs within each corresponding list. Set
\[
 A=|a|,\quad B=|\lambda|u_0,\quad
 E=|C+b\alpha|/r_0,\quad H=|b|/r_0 .
\]
The first inner list's opposite signs imply
\[
 E\le hA+C_Q h^2 B+\rho H/1024 .
 \tag{3}
\]
On the second list the transverse offset term \(b(U-\alpha)\) has fixed sign and magnitude at least \(\rho |b|/4\); all remaining terms have total absolute value at most \(r_0(E+hA+C_Q h^2B)\). Its opposite signs therefore imply
\[
 \rho H/4\le E+hA+C_Q h^2 B .
 \tag{4}
\]
Combining (3)-(4) and absorbing the \(\rho H/1024\) term yields
\[
 H\le C_4(hA+h^2B)/\rho,\qquad
 E\le C_4(hA+h^2B).
\]
At middle witnesses, divide the difference by actual t∈[r_0,u_0]. The constant and transverse term in the shifted expression are bounded by \(r_0 E/t + r_0 H|U-\alpha|/t\le E+C_5 H\), while the quadratic term is ≤C_Q B in absolute value. The opposite signs imply
\[
 A\le C_Q B+E+C_5 H .
\]
As \(\rho\ge\theta\), choose h=cθ with c sufficiently small to absorb the resulting \(O(h/\rho)A\) term. Hence \(A\le C_6 B\), \(H\le C_7 h B/\rho\), \(E\le C_7 h B\). If B=0 all coefficients vanish, impossible by the strict signs. If B>0, each outer witness has, after division by t, quadratic magnitude \(|\lambda|Q/t\ge|\lambda|t\ge B/h\); all remaining terms total at most \(A+h(E+C_5H)\), bounded by a fixed multiple of B. With the same small c, the quadratic dominates and both outer signs equal the sign of λ. Contradiction.

This is a true difference-of-powers argument, independent of the missing angular query margins. It differs from the previous anisotropic direction test: here the first *two lists are both at inner physical radial scales* and distinguish two absolute transverse-coordinate values in the local square. It accommodates arbitrarily long nearly parallel rays and arbitrarily tiny translated transverse widths.

## 3. A fixed finite scalar code from local transverse dispersion

Suppose a row furnishes a sufficiently large fixed number K of actual radial-lacunary marks in a local transverse square of side d, where every coordinate square of side ≤d/F contains at most \(\beta K\) of these markers. We may take \(d=O(s_0)\) in the bounded band. F≥2 will be a small power of N, β a sufficiently small constant specified below. Neither transverse wide-angle spread nor positive two-dimensional hull interior is required; the stock can be almost collinear inside the transverse square.

Choose its containing shifted adjacent dyadic transverse cell C of side L∈(3d,6d], where \(L=O(s_0)\), and use its center as the translated transverse origin. On the whole band sector stock take the heavy-child descent to side at most d/F. Discard its at most βK actual row markers. Every retained actual label owns the transverse C-code through a whole-stock light edge within \(O(1+\log F)\) levels; it has only \(O((1+\log F)(1+\log N))\) candidate such cells, even if projection labels coincide and even at unlimited bit scales. This is exactly the earlier light-edge scale-ownership argument applied to the absolute transverse coordinates of the band. Keep at least \((1-\beta)K\) markers, all still in C.

In their ascending actual t-order relative to the fixed band origin, reserve the first approximately half as an **inner pool**, the last two as outer witnesses, and the intervening retained markers as middle pool. Take K large enough that both the inner and middle pools each have at least K/3 labels. Within the inner pool, put \(\theta=c_8/F\) for a sufficiently small absolute c_8 so a normalized transverse square of side 2θ maps back to a square of side at most d/F (L≤6d). If both scalar coordinate orders U,V of the normalized inner markers admitted some interval of radius θ containing ≥3/4 of the inner pool, their intersection would give a coordinate square of side 2θ containing ≥1/2 of the inner pool. This exceeds βK if β is small, a contradiction. Thus one fixed coordinate U has **every** radius-θ interval containing fewer than 3/4 of the inner markers.

Let \(\rho\in[\theta,2]\) be the first in a dyadic-doubling list of radii starting at θ (capped at 2), for which some scalar interval of radius ρ contains at least half the inner markers. A fixed bounded-coordinate grid of mesh \(\rho/4096\) covers that interval by a bounded absolute number of tiny bins. At one fixed grid value α, a positive fraction of the markers fall within \(\rho/1024\). If \(\rho>\theta\), by minimality every radius-ρ/2 interval misses at least half the inner markers (also when the last radius is capped); if \(\rho=\theta\), the just-proved nonconcentration misses at least one quarter. Outside the radius-ρ/2 interval at α, one sign side therefore contains at least one eighth of the inner markers with \(\sigma(U-\alpha)\ge\rho/4\). With K sufficiently large the two disjoint lists each have at least two original labels. The coordinate choice (two), sign side (two), radius and α mesh codes sum to \(O(\theta^{-1})\) possibilities by the geometric series of scalar grid sizes. All chosen marks remain genuine light-owner markers of the original tiny transverse cell C. The choice works on completely different radial scales inside the inner pool.

## 4. Fixed rank window and global row count

Use the radial rank interval construction of the preceding packet inside the fixed transverse cell membership, sorting its actual stock labels by t (not by an altered radial approximation). At rank branching factor B≥2 and depth plus one \(J=O(1+\log_B N)\), every buffered rank interval partitions into at most \(2J+1\) disjoint windows of contiguous complete-child blocks, each nonempty such window code having at most \(O(B^2J)\) possibilities given any one of its labels. The actual t-min/t-max inside the coded window are its fixed r_0,u_0. This prior rank lemma has already been proved using population partition, without assumptions on numerical gaps.

Choose the input physical t-lacunary gap ratio large enough to be at least 1/h, with h=cθ from §2. All field markers are in the correct actual order, so the middle pool is inside the central buffer interval \([t_{\rm inner,max}/h,\ h t_{\rm outer,min}]\). Rank-partition that interval, choose the window containing the largest number of middle pool markers. At least \(K/(3(2J+1))\) of them are there, so choose K large compared to J and it contains at least two. The coded r_0,u_0 give the common true inner and outer inequalities of §2 for all rows choosing that code. All four lists are actual hits and disjoint by rank ranges or by the separated scalar inner lists. Choose exactly two marks per list.

If the original family has point-pair codegree λ, thin using these eight selected markers so each row's chosen markers intersect any other actual full row in at most one label; constant-factor loss depending only on λ by the directed-marker graph argument already proved. This ensures both rows have an actual exclusive hit in each two-marker list. Record each row's chosen transverse owner cell C, radial window, scalar inner-list code and sign of its V coefficient. Then at most one surviving row per group by §2. Given one actual selected middle marker, the transverse cell code has only its polylogarithmic ownership possibilities, the fixed radial window has \(O(B^2J)\) possibilities, the scalar direction code O(θ^-1) choices, and coefficient sign three choices. Consequently in one band stock of n labels the number of these locally dispersed transverse rows is
\[
 O_\lambda\!\left(n(1+\log F)(1+\log N) B^2 J\,\theta^{-1}\right).
 \tag{6}
\]
This is a genuine precision-free count for the formerly residual constant-cylinder model, even for translated transverse strips that are arbitrarily one-dimensional. The final eight-marker stock means the exponent does not depend on K. Take any desired small positive power parameters first, then the small fixed β and large fixed K needed above. There is no circular dependence on an unspecified angular clustering depth.

Including both physical/angle common-anchor mass-band grouping stages gives total original stock duplication \(O(T_pJ_pT_aJ_a N)\), then only a constant-factor duplication for the two inversion choices and the fixed-factor transverse bands in (1). Take T_p,T_a,B,F (and θ^-1 comparable to F) as arbitrarily small positive powers of N, so all unbounded-scale costs in (6) give \(N^{1+\varepsilon}\) for any fixed prescribed ε with exponents small enough. The earlier chain extractions still supply growing sequences (although their length can grow slowly), and the fixed K of this theorem suffices. The present proof does not assume metric spread, stock/center precision, or a coordinate height bound. It covers the local-dispersed transverse subclass after the actual constant or parabolic profile reduction, rather than all radial-angular chains.

## 5. Remaining transverse lacunarity

Apply the earlier diameter-descent elementary dichotomy once more, now to the actual absolute physical transverse coordinates (Y,Z) of the constant-band marks. If the descent finds enough labels in a locally dispersed square, choose a fixed marker subset preserving its small-square occupancy bound by a constant-VC uniform approximation (use a slightly stricter dispersion fraction before sampling), and (6) counts it. Angular thinness from earlier stages is not an obstacle in this new chart.

If many actual labels have **exactly the same transverse coordinates**, they lie on one fixed physical affine line as t varies. Each ordinary ball's line trace is an interval; a halfspace's is an interval too; if the more general exterior case were used its intersection is at most two intervals. At least three such labels guarantee a consecutive pair in one true included interval, in the fixed line stock order. Charging to that actual pair and using codegree λ counts \(O(\lambda n)\) such rows over the disjoint fixed transverse-fiber groups. This is an exact equality case, not claimed for approximate equal transverse coordinates.

In the final remaining descent case, the chosen directions have a growing sequence of distinct transverse projections lacunary about a row-specific actual marked **physical transverse projection**. Their t-values are still a subset of an already true physical radial-lacunary chain, so by the elementary monotone subsequence theorem one can retain a growing list with both orders matching or reversed. This is a new physically-transverse double-lacunary residual, rather than the preceding arbitrary angle/radius coupling. A further translation at the transverse reference, and further linear/quadratic monomial classification, may cycle among different approximate profiles: there is not yet a termination theorem proving those remaining rows are near-linear. We explicitly do not assert that merely repeating the band and inversion transformations solves C2.

## 6. Independent exact physical controls

Three rational cylinder stocks have true translated transverse scales down to 2^(-200) and true physical t gaps up to 2^30. Their exact common sheared quadratic is uniformly comparable to t² on all actual markers despite that tiny scale. The controls verify actual sphere membership on the designated lists, true inner scalar separation, radial buffers, and the exact physical chart identities. They construct normalized score differences of two real spheres with opposite signs on *each of the two inner lists and the middle list*, but identical forced sign on the outer witnesses, directly testing the essential dominance step. Three separate large transverse grids at these tiny actual scales verify positional spread and an actual adaptive one-dimensional code with both inner lists.

Two additional exact actual spheres (D=0 and D>0, common real origin missed) are controlled on rational quadratic-offset lacunary chains at coefficients as tiny as 2^(-800). The replay verifies the exact real inversion power identity, ordinary inverse-ball equivalence for D>0, positive constant transverse-band bounds after inversion, and the preserved reversed radial gaps. The existing exhaustive common rank-window and light-edge ownership replays are reused as their prior analytic lemmas; the new replay checks the physical geometry, normalized difference and local scalar selection. Counts are in results.json.
