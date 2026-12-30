# Precision-free anisotropic angular dispersion count by inner-middle-outer dominance

This extends the four-list direction argument in the monograph, chapter 11 local-tests (the proof of its directional local-structure test), in two essential ways. First replace its radial metric bins/spread budget by a bounded-depth **stock radial-rank interval code**. Second the difference argument works under arbitrarily fine anisotropic angular magnification, because the common physical sphere quadratic stays uniformly comparable to squared distance on the actual marked cone, even if its global condition number is unbounded. Combined with the common-anchor mass-band grouping, this counts *all angular-locally-dispersed radial-chain rows*, not just angular-wide or robust-square-interior rows. The remaining case is now a simultaneous physical radial and angular lacunary chain, rather than an arbitrary thin angular line.

## 1. General four-list actual separation lemma

In any one fixed linear chart about a fixed geometric origin, suppose the actual outside-positive scores are
\[
 f_i(z)=Q(z)+a_i\cdot z+b_i
\]
where Q is a common positive definite homogeneous quadratic form, not necessarily spherical. Marked positions are actual physical hit labels in this chart. Assume on all designated markers we have
\[
 c_0\|z\|^2\le Q(z)\le C_0\|z\|^2
 \tag{1}
\]
with fixed positive absolute bounds. This is a hypothesis only on these actual marked points; we do not impose a condition number bound on Q in the whole space.

Fix \(0<\theta<1/10\), \(h=c\theta\) for a sufficiently small absolute c depending only on \(c_0,C_0\). Fix \(0<r_0\le u_0\), \(\rho\in[\theta,2]\), orthogonal unit vectors d,w, and \(n=d\times w\). Each row in a group has four disjoint lists of actual hit markers, each list with at least two labels:

1. Inner norms ≤h r_0.
2. Middle norms in [r_0,u_0], unit directions within chord distance \(\rho/1024\) of d.
3. Middle norms in [r_0,u_0], unit directions v with \(w\cdot v\ge\rho/8\).
4. Outer norms ≥u_0/h.

The actual linear coefficient along n, namely \(a_i\cdot n\), has the same sign category (positive, zero, or negative) for all rows in the group. This is the only query-coefficient code used.

If every marked list of each of two such rows has an actual label missed by the other row, they are incompatible: there cannot be two such rows. To prove this, when their common sign category is nonzero divide both scores by the positive magnitudes \(|a_i\cdot n|\), respectively. For sign zero use unscaled scores. Their difference is
\[
 g(z)=C+a\cdot z+\lambda Q(z),\qquad a\in\operatorname{span}(d,w).
\]
By exclusive actual hit/miss signs it is strictly negative at one marker of each list, strictly positive at another marker of the corresponding list. Set \(A=\|a\|,\ B=|\lambda|u_0,\ E=|C|/r_0\). The two inner signs give \(E\le hA+C_0h^2B\) because \(r_0\le u_0\). On the first middle list divide by the positive actual norm of a witness. The non-angular terms have absolute value at most \(E+C_0B\); the angular dot differs from \(a\cdot d\) by at most \(\rho A/1024\). The opposite signs therefore imply
\[
 |a\cdot d|\le\rho A/1024+E+C_0B.
\]
On the second middle list, the decomposed angular dot is \((a\cdot d)(d\cdot v)+(a\cdot w)(w\cdot v)\). If \(|a\cdot w|\rho/8>|a\cdot d|+E+C_0B\) all such signs would agree, so
\[
 |a\cdot w|\le 8(|a\cdot d|+E+C_0B)/\rho .
\]
As \(A\le |a\cdot d|+|a\cdot w|\), combining these two inequalities gives \(A\le C_1(E+B)/\rho\), with fixed C_1 depending at most on C_0 (the A coefficient from the small angular cap is at most 10/1024 since \(\rho\le2\)). Thus \(A\le C_1(E+B)/\theta\). Substitute the inner estimate and choose the absolute c in h sufficiently small: absorb the hA term to obtain \(A\le C_2 B/\theta\) and \(E\le B\).

If B=0 this forces A=E=0, contradicting the strict signs. Otherwise at each outer witness, after division by its norm R≥u_0/h, the quadratic term has magnitude at least \(c_0|\lambda|R\ge c_0B/h\). This dominates the sum of the remaining terms, at most \(C_2B/\theta+E r_0/R\le C_2 B/\theta+hB\), by the same choice of c. Hence both outer witnesses have the sign of λ, contradiction. The proof does not use upper norm bounds on outer witnesses, conditioning of the leading coefficients, or a margin beyond strict exclusive signs.

This is the chapter-11 four-list argument with comparability (1) in place of a globally Euclidean quadratic. In particular it remains valid for a linearly distorted chart with unbounded global distortion, provided the actual marked support satisfies (1).

## 2. A direction code from lack of one antipodal concentration

Fix a middle marker list of m actual labels with unit directions, and a fixed fraction \(0<\beta_0\le1/2\). Suppose no antipodal double cap of chord width θ contains at least \((1-\beta_0)m\) of them. There is a sufficiently large constant \(m_0=m_0(\beta_0)\) such that for m≥m_0 we can find lists 2 and 3 of §1 with at least two labels each and just O(θ^-2) possible global codes (ρ,d,w).

Here is the precise construction, including angular quantization. Take the first width in the sequence θ,2θ,4θ,..., capped at 2, for which some antipodal double cap contains at least m/2 directions, and call it ρ. One oriented cap of that width contains at least m/4. For each of these predetermined widths fix a maximal \(\rho/4096\)-separated spherical net, with chord covering radius \(\rho/4096\). A cap of width ρ contains, within \(\rho/4096\) of its closure, only a bounded absolute number of these net centers, by the elementary spherical-cap area packing (this remains true for ρ at the largest widths). Assign those m/4 directions to nearby centers; one fixed net direction d therefore has a small cap of width \(\rho/4096\) with a fixed positive fraction of the m labels. This gives list 2 and is stronger than its required \(\rho/1024\).

If \(\rho>\theta\), minimality gives at least m/2 directions outside every double cap of width \(\rho/2\) (if the final width is capped at 2, the previous tested width is at least \(\rho/2\)). If \(\rho=\theta\), the hypothesis gives at least \(\beta_0m\) outside every width-\(\theta\) double cap, hence also outside the half width. For the chosen d, each such outside direction v has
\[
 \|\operatorname{proj}_{d^\perp}v\|\ge \rho/(2\sqrt2).
\]
Indeed if its smaller chord distance to d or −d is ≥ρ/2 then \(1-|v\cdot d|\ge \rho^2/8\). Fix six evenly spaced unit vectors in d-perpendicular for every net center d; one has dot product with each such projected direction ≥ρ/8, so one of the six does so for at least \(\beta_0m/6\) of them. This supplies w and list 3. These labels are disjoint from list 2. Take m_0 large enough that both fractions supply at least two actual labels, irrespective of coincident directions. Sum the O(ρ^-2) net sizes geometrically over the widths; there are O(θ^-2) direction codes, including w. The sign code of §1 costs only three additional choices.

For later use, the proof needs no strict line-dispersion condition: it suffices that no narrow double cap contains a large fraction of the directions.

## 3. Precision-free radial-rank interval codes, including arbitrary spread

Fix one known chart stock of n≤N physical labels, with a fixed actual radial order in that chart (ties fixed arbitrarily). A central radius window with inclusive endpoints is a contiguous rank interval I, containing whole endpoint ties. Choose an integer B_r≥2 and partition the rank order by a balanced B_r-ary interval tree: at each node make at most B_r consecutive nearly equal children; singleton leaves stop. The depth plus one is \(J_r=O(1+\log_{B_r}N)\). A window code W consists of a node and a consecutive union of one or more of its complete children. Singleton windows may also be used. For every fixed stock label, there are at most \(O(B_r^2J_r)\) such codes containing it (its node is an ancestor on its rank path, with at most B_r² choices of child interval).

Any interval I of ranks is partitioned into at most \(2J_r+1\) disjoint such windows. At a partially covered node take the consecutive union of the fully contained children, if nonempty, and recurse into its at most two partial boundary children. Once the two boundary paths diverge, each remains a one-sided partial path, so each depth has at most two partial nodes. Fully included nodes are single complete-child-union windows, or singleton leaves. This proves the count and exact coverage, including narrow intervals and arbitrary tie ranks. It does not enumerate physical metric bins.

Now a row with two inner and two outer actual witnesses buffers a central interval of its group stock: put I equal to the radius window \([\rho_{\rm inner,max}/h,\ h\rho_{\rm outer,min}]\). Whenever some middle markers are between those two radial buffers, they are in I. For any chosen W⊂I containing middle markers, define r_0 and u_0 as the actual minimum and maximum radial magnitudes of *all* labels in W. These are the same for all rows assigned that W. Their two designated inner and outer witnesses then satisfy precisely §1, with respect to these common r_0,u_0. Thus one may group by such W and by §2's direction code and §1's sign code. If the two middle lists lie in W, select exactly two labels from each of the four lists. Codegree λ allows directed-marker thinning with these eight markers, losing at most a constant depending on λ by the prior packet: each chosen marker set meets any other actual full trace in at most one label after thinning. Consequently each of the four lists then has its required actual exclusive label on both sides, so §1 shows **at most one remaining row per group code**. Charging a group to one of its actual middle markers, its W code is among \(O(B_r^2 J_r)\) possibilities. In a fixed chart the resulting count is
\[
 O_\lambda(n B_r^2J_r\theta^{-2}).
 \tag{2}
\]
No physical spread enters. The original chapter-11 directional test used common metric bins; here they have been eliminated by common rank windows whose membership is physically buffered.

In particular for a long ordinary radial-lacunary sequence about one known anchor, choose its first two and last two marks as inner and outer witnesses. A gap ≥1/h puts all middle marks in I. At least a \(1/(2J_r+1)\) share are in one fixed coded W. Outside the counted bad-direction cases, each such window with enough middle marks contains at least a \((1-\beta_0)\) fraction in one θ-antipodal cap. Different windows may have different caps; we assert a long concentrated subsequence, not one common cap for the whole original chain.

## 4. Angular local magnification: exact true sphere quadratic with uniform support comparability

Fix one common actual anchor o and one dominant-coordinate sector, translate o to zero, and orient the physical coordinates so \(x>0\) and \(|y|,|z|\le x\). Write (u,v)=(y/x,z/x). Suppose the row furnishes K_1 fixed distinct actual markers in an ordinary angular square of side d>0, and every square of side at most d/F_a contains at most \(\beta K_1\) of them, where \(F_a\ge2\) and β is a small fixed constant. No wide-angle or non-collinearity assumption is needed; markers may lie along a razor-thin line in this angular square.

Choose a containing cell C in one of the nine fixed adjacent angular dyadic grids, with side \(L\in(3d,6d]\) and center (a,b). In the entire original labeled angular sector stock, descend its fixed heavy-child path until its side ≤d/F_a. This takes \(O(1+\log F_a)\) levels. Discard the at most \(\beta K_1\) row marks in that fine terminal cell. Every retained actual label has a light edge on its angular cell path within those levels below C. Light edges halve the whole original labeled stock population, so given one retained marker C has only \(O((1+\log F_a)(1+\log N))\) possible codes, by the earlier light-edge ownership theorem in dimension two. Labels sharing angular coordinates still count by labels in this halving argument.

For all labels in this angular cell make the **linear physical chart**
\[
 z'=(x,\ (y-a x)/L,\ (z-b x)/L).
 \tag{3}
\]
It is an invertible actual linear shear and anisotropic rescaling, not a mapping of angular directions to fictitious physical hit positions. The original actual sphere powers in this chart have a common quadratic
\[
 Q'(z')=(z'_1)^2+(a z'_1+L z'_2)^2+(b z'_1+L z'_3)^2
\]
and their true affine terms. Every physical label of this sector/cell satisfies
\[
 x>0,\quad |z'_2/x|,|z'_3/x|\le1/2,\quad
 Q'(z')=x^2(1+u^2+v^2)\in[x^2,3x^2],\quad
 \|z'\|^2\in[x^2,\tfrac32x^2].
\]
Thus (1) holds with fixed constants, even for completely arbitrary L>0, without any conditioning of the ambient quadratic or of its coefficient differences. Normalizing a very small angular cell is permitted because the exact physical quadratic, not an altered isotropic one, is retained.

Also the normalized chart unit direction is
\[
 { (1,(u-a)/L,(v-b)/L ) \over
 \sqrt{1+((u-a)/L)^2+((v-b)/L)^2}} .
\]
Its first coordinate is ≥\(\sqrt{2/3}\), hence for θ small an antipodal double cap of width θ can meet this cone on only one of its two oriented sides: points in the cone cannot be within θ of opposite directions. Any two directions in the same oriented cap differ by ≤2θ. The two ratios of their transverse coordinates to the first then differ by at most C_3 θ by the explicit quotient inequality and uniform positive lower bound on the denominator. Their original angular projections lie in a square of side \(C_3L\theta\). Choose \(\theta\le c_3/F_a\) for a sufficiently small absolute c_3, so this side is at most d/F_a (since L≤6d). Thus in the original angular locally dispersed marker stock, *every* normalized double cap of width θ contains at most \(\beta K_1\) labels. This uses the true angular local dispersion at scale d, not wide or full-dimensional spread.

## 5. All angular locally dispersed radial-chain rows are now countable

Suppose the original markers of §4 are also extracted from a physical radial-lacunary chain about the common anchor o of §4, with large consecutive norm ratio Q_0. Within the chosen sector, \(x\le\|p-o\|\le\sqrt3 x\), and by (3), \(x\le\|z'\|\le\sqrt{3/2}x\). The physical ordered subsequence thus stays ordered in this chart and has consecutive norm ratio at least a constant multiple of Q_0. Choose Q_0≥C/h with the h from §1. This also works for the slightly shifted common-anchor chains of the mass-band theorem, whose gaps were already preserved up to an absolute factor.

Among the retained owner markers of §4 choose the first two and last two in this actual ordered chart radius as inner and outer witnesses. All intervening retained markers lie in the physically buffered radial interval I of §3. Apply the rank tree **inside the angular C sector membership**, now sorting its actual stock labels by their exact chart norms; all these orders are fixed by the chart, not the row. Choose one of the \(2J_r+1\) coded windows of its central partition containing the largest number of intervening retained markers. This number m is at least
\[
 ((1-\beta) K_1-4)/(2J_r+1).
\]
Take β so small compared with \(1/(2J_r+1)\), and K_1 sufficiently large, that \(\beta K_1<m/2\) and m≥m_0 of §2 with \(\beta_0=1/2\). The cap-preimage argument of §4 shows that no width-θ double cap can contain even m/2 of these marked middle labels. Hence §2 gives the two separated middle lists on the actual chart stock. Choose two markers per each four lists, all of which still carry angular cell ownership. Their radial gaps and actual inner/outer bounds hold precisely because W⊂I. Their common physical Q' satisfies (1) exactly.

Choose one witnessing context (sector, angular cell, W code, direction code and n-sign category) per qualifying actual row and the eight marker labels. Greedily or by the directed-marker independent-set bound thin the rows using point-pair codegree λ, losing only a fixed factor depending on λ. Every shared code now has at most one row by §1. Charge a row to one owner middle marker inside W. Given this actual label, its angular cell code has only the polylogarithmic number of possibilities of §4; for that cell the radius window code W has at most \(O(B_r^2J_r)\) possibilities; and the finite direction and sign codes cost \(O(\theta^{-2})\). Over one common-anchor group stock of size n this proves
\[
 O_\lambda\!\left(n\, (1+\log F_a)(1+\log N)\,B_r^2 J_r\,\theta^{-2}\right)
 \tag{4}
\]
qualifying rows. There is no entropy exponent depending on K_1 here: the eventual witness count is the fixed eight. The proof therefore allows choosing the small positive power parameters first, then β≪1/J_r (a small constant when \(B_r=N^\delta\)), then a sufficiently large constant K_1. The constants in this order are not circular. Full true row size can be arbitrary.

Finally use the common-actual-anchor mass-band grouping of the earlier frozen theorem; the total fixed group stock sizes are at most \(27TNJ\) with \(J=1+\lceil\log_T N\rceil\). The code argument holds within any one of these groups and each of the six sectors. Summing (4) gives the global near-linear count for all original row-dependent-anchor sequences supplying this angularly locally dispersed subclass. For example choose T, B_r, F_a and θ^{-1} all comparable (up to fixed constants) to \(N^\delta\), gaps Q_0≥C/θ, with δ sufficiently small for a given target ε>0, and J,J_r fixed in δ. Then the resulting bound is \(O_{\lambda,\varepsilon}(N^{1+\varepsilon})\), since the explicit polynomial factors use at most \(N^{5\delta}\) and the remaining factors are polylogarithmic. It is independent of the physical spread, angular square width, and true sphere parameters. All markers and actual exclusive signs are preserved.

## 6. What is now really left

The ordinary physical diameter descent gives either the previously counted dispersed-local-cube class or an actual radial-lacunary chain of growing length (for k~log N, the guaranteed length is Ω(log k), not Ω(log N)). Mass-band grouping retains a constant-in-ε fraction of that length, with a common actual anchor and a six-sector choice. Consequently there are still arbitrarily many fixed-number markers available asymptotically.

Apply the same elementary diameter-descent dichotomy to the *angular coordinates* of these real markers, using parameters β,K_1,F_a chosen in §5. If it produces a local angular square with ≥K_1 marks and required dispersion, select a sufficiently large fixed marker subset preserving the small-cube occupancy bound (the ordinary finite VC uniform approximation, or start from the larger stock and use fixed-size sampling). Section 5 excludes this class, **including arbitrarily thin angular-line stocks**. If the angular descent reaches diameter zero with many distinct physical labels, they lie on the same exact physical ray from the common anchor. This case is also easy globally: within each group's fixed ray order an actual ball's hits form an interval, and any row containing at least two such labels occupies at least one consecutive label pair in that ray's stock order. Charge one such pair to the row, use actual point-pair codegree λ, and sum ray stock lengths, obtaining \(O(\lambda n)\) per common-anchor group. This counting uses exact ray equality, not approximate angular identities.

Otherwise the diameter descent on angular labels, while cardinality remains large, extracts an angularly lacunary sequence around an actual marked angular projection, of growing length and extremely separated angular distances. This is the same elementary diameter proof as for the original physical chain: each shrink with subset retaining at least β of the cardinals supplies an outer mark a fixed fraction of the old diameter away from a final actual angular anchor; consecutive scales shrink by at least F_a, and if the process reaches a sub-threshold size there were Ω(log(mark count)) shrinks. If projection duplicates occur without diameter zero, the diameter argument still selects different angular projections for its successive discarded marks. All these markers were already a physically radial-lacunary set around the fixed real anchor, so their actual physical radial distances remain separated independent of their new angular order. By the elementary increasing/decreasing subsequence theorem applied to the permutation of radial ranks, a growing monotone subsequence may be extracted (length at least square root of the number), whose actual angular and physical radial scales are both lacunary, in matching or reverse order. The previous true-center horizon theorem can be simultaneously retained. This is the genuinely remaining direction-conditioned double-lacunary case. We do not claim that these rows have yet been counted or that the unrestricted precision-free C2 conjecture is closed.

## 7. Independent exact controls

Three actual rational tangent-sphere stocks use angular widths \(L=2^{-12},2^{-80},2^{-200}\) with nonzero rational cone centers and physical radial ratios reaching \(2^{30}\). The replay verifies the exact linear shear inverse, true physical common quadratic comparability on all designated marks, actual inner/outer radial buffers and actual cap/transverse direction inequalities. It constructs genuine opposite-sign tangent balls hitting the required four lists and same-sign nested balls whose actual full overlaps prevent the required exclusive witnesses. It also independently creates normalized differences of two real sphere powers with **opposite signs on the first three lists** but forced identical signs on the outer list; the arbitrary small angular scale is retained in the transformed true quadratic. This specifically tests the crucial last step rather than relying only on a zero or trivially nonseparating difference. A separate 81-direction angular grid in every bank checks actual tiny-square spread under large physical radial scales and the same true quadratic chart.

The fixed radial rank code is independently exhaustively replayed over all 7,356 rank intervals of three different finite balanced block trees: exact disjoint partitions, bounded numbers of windows, existence of every window code and the per-label membership count. This part is purely combinatorial and uses no metric precision assumption. Exact replay counts are in results.json. The new near-linear count follows from the analytic grouped dominance contradiction, not from the number of finite sample rows.
