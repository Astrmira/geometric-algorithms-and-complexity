# 239. Robust radial-core profile: exact logarithmic regime in dimension >=4, square-root lower in dimension 3

## Definitions and theorems
For integers N>=k>=1, R=N/k, and 0<eta<1, let H_d^core(N,k,eta) be the maximum, over N distinct physical points in R^d, of the minimum number of their labels meeting every ordinary open ball B(c,r), r>0, for which the closed concentric ball of radius (1-eta)r contains at least k labels. These k core labels are strictly inside B. Using a closed original B instead gives the same bounds below. The upper-bound theorem 238 and the lower bounds proved here apply uniformly over all parameters with constants depending only on dimension.

The following are unconditional:
- d=1,2: H_d^core = Theta_d(R).
- d>=4 fixed: H_d^core = Theta_d(R min{k, 1+ln R, 1+ln(1/eta)}).
- d=3:
  c R min{k, 1+ln R, sqrt(1+ln(1/eta))}
       <= H_3^core
       <= C R min{k, 1+ln R, 1+ln(1/eta)}.

No matching square-root upper in dimension three is asserted. We exclude eta=1 for the distinct-stock lower: the zero-radius inner core cannot contain k>1 distinct points. For eta approaching but strictly below 1 the stated order still holds without a precision restriction.

## 1. Upper bounds and trivial lower
Packet 238 gives O_d(min{N,R[1+ln(1/eta)]}) for all dimensions simultaneously over radii. The ordinary bounded-VC strong epsilon-net bound for balls also gives O_d(min{N,R[1+ln R]}), because k-core-heavy balls are k-heavy actual balls. Their minimum is the claimed general upper. The classical linear strong-net theorem for planar disks (Matousek, Seidel, Welzl, How to Net a Lot with Little: Small epsilon-Nets for Disks and Halfspaces, SoCG 1990, pp. 16--22) gives the d=2 bound; intervals in d=1 admit an elementary sorted-label linear net. In all dimensions and for 0<eta<1, take floor(N/k) separated small k-point clusters, each entirely in the (1-eta) core of its own unit ball; choose cluster centers separated by more than four. Add leftover labels outside those balls. At least one point is needed from each cluster, giving the trivial Omega(R) lower. No coincidence is necessary even for eta extremely close to 1.

Primary planar theorem: https://people.inf.ethz.ch/emo/ProceedingsPubl.html (SoCG 1990 entry), original paper https://citeseerx.ist.psu.edu/document?doi=92ab17f32627bd2edcd48259316457f688f4c5c6&repid=rep1&type=pdf .

## 2. The existing 3D unit-ball bank has a uniform radial margin exp(-O(L²))
Use the explicit congruent same-tangent-line bank from main repository note49, notes/49_congruent_balls_tangent_to_a_line.md, section 3, with K=1 and binary depth L>=1. Its side length is Q=2^L. In its notation D=8^L, B=4096D², R_*=D B^L. For layer i=0,...,L, theta=B^i/16 and h=8^(-i). Before the whole bank is divided by R_*, every actual witness ball has radius R_*, and every matching block and grid cell obeys

 g = R_*²-|p-c|² > theta² h²/3.

This is the strict true Euclidean power margin in note49 formula (3), not a margin of an abstract rectangle comparison. After dividing by R_* all witness radii are exactly one. For any matching label the squared unit-ball power thus strictly exceeds

 theta² h²/(3R_*²) >= 1/(768 D^4 B^(2L)),

using theta>=1/16 and h>=1/D. The true relative inward radial clearance of that label in its unit ball is

 1-|p'-c'| = [1-|p'-c'|²]/[1+|p'-c'|] >= squared-power margin/2.

Therefore every positive label of every grid-cell witness ball has radial clearance strictly larger than

 gamma_L = 1/(1536 D^4 B^(2L)).

All other label signs are strict as in note49 (section 3). Since D=2^(3L), B=2^(12+6L), one has gamma_L>2^(-[12L²+36L+11]). Fix a uniform admissible core parameter

 eta_L = 2^(-20(L+2)²),

which is smaller than gamma_L/2 for every L>=1. This extra factor leaves ample room for distinct cloning below. The underlying physical data and witness centers are rational with O(L²)-bit coordinates and all radii are exactly one; no assumption that the combinatorial entries are physical is needed beyond the explicitly cited realized table.

Restrict the bank to the even-parity block labels as in main note45, notes/45_joint_sample_threshold_bounds.md, section 2. Its stock size is exactly M=(L+3)Q/4 and the path partition lower (equation (4) with Q=2^L) says that hitting all grid traces with at least s labels requires at least M-(s-1)Q/2 labels. Put

 k0 = floor((L+3)/4)>=1.

Then (k0-1)Q/2<=M/2, so at least M/2 labels are needed. Every such true witness has at least k0 labels in its concentric closed (1-eta_L) core, since all positive labels have uniformly higher radial clearance. We have k0>= (L+3)/8 and M/k0<=2Q.

## 3. Replication to arbitrary N,k
The following argument is used for both the 3D and 4D bank. Suppose a fixed finite physical unit-ball bank has M labels, every positive label in every used query has radial clearance at least 2 eta (strict slack can be substituted), every negative sign is strict, the k0-heavy query family requires at least c0 M labels, and M/k0<=C0 Q for fixed C0. Assume k0<=k and Q<=R/(4C0). Replace each bank label by t=ceil(k/k0) distinct labels inside a sufficiently small mutual-isolation neighborhood of that label. All queries and radii stay unchanged. Choose the neighborhood radius smaller than eta, smaller than the least strict exterior distance gap, and smaller than a fixed fraction of the least pairwise seed separation. Such positive minima exist because the bank is finite. Thus every positive clone remains in the actual (1-eta) concentric core, every original negative remains outside, and all clones are distinct. Each used k0-heavy ball is now k-core-heavy since tk0>=k. Projecting any hitting set of clones onto their seed labels cannot increase its size and yields a seed hitting set, so a single expanded bank needs at least c0 M labels.

Since k>=k0, t<=2k/k0 and its stock size tM<=2 C0 k Q<=N/2. Take J=floor(N/(tM))>=N/(2tM) distinct translated copies of the entire expanded bank, including each copy's own query balls. The translation spacing can exceed twice the full combined coordinate diameter of this finite bank of labels and centers plus four, so copies of unit balls contain no labels from any other copy. Place leftover labels far outside every one of these finitely many balls, keeping all distinct. The stock now has exactly N labels. Any strong net for all k-core-heavy balls must in particular hit each independent translated bank's used query list. Its size is at least

 J c0 M >= c0 N/(2t) >= (c0/4) R k0.

This construction allows arbitrary N,k, not only exact ratios or special powers of two. If desired when eta<=1/2 and when the bank's strict physical gaps are at least 2^(-G) and coordinates have O(G) bits, clones can be placed at uniformly rational dyadic spacings with O(G+log N+log(1/eta)) bits; for our specific eta<=eta_L one may preserve the larger bank margin eta_L itself and take O(G+log N), regardless of how much smaller the target eta is.

## 4. Applying the replication in dimension three
Take L maximal subject to integers L>=1, L<=k, 2^L<=R/8, and eta<=eta_L=2^(-20(L+2)²). If such L exists, k0<=k, C0=2 and c0=1/2 above apply, so the lower bound is Omega(R L). The core margin gamma_L is more than 2 eta_L, hence more than 2 eta. Maximality says at least one condition fails at L+1. Therefore

 min{k,1+ln R,sqrt(1+ln(1/eta))} <= C(L+1)

with an absolute constant C. Since L>=1, the asserted three-dimensional profile lower follows. If no such L exists, either R<16 or eta>2^(-180) (k>=1 always); the same minimum factor is bounded by an absolute constant, and the trivial lower in section 1 suffices. When the bank branch applies the physical stock and all used unit witnesses can be chosen with O(L²+log N) coordinate bit height: use the rational bank of note49 and its explicit margin, dyadic clones of sufficiently small size, and integer translations whose bit height grows only logarithmically with the number of copies and the bank coordinate bound. Strict exterior distance gaps and distinct point separations also have at least 2^(-O(L²)) lower bounds, from the finite-bit rationals and bounded coordinate magnitude. For the trivial branch and eta<=1/2, similarly O(log N) bits suffice; for eta extremely close to 1 no such short-bit promise is made.

This improves the interpretation of the square-log-bit known bank by explicitly locating its entire real physical radial-core profile. It neither proves that this bank's net lower persists at much larger eta, nor excludes a different 3D bank achieving full logarithmic eta dependence.

## 5. The existing 4D short-bit unit-ball bank gives the matching logarithmic lower
Use main repository note93 notes/93_fixed_sequence_unit_balls.md, heading conclusion and 让精度跟上位数, whose explicit four-dimensional fixed rational point sequence and actual strict unit-ball witnesses give a universal lower c min{M,Q(1+ln Q)} at every prefix stock size M and threshold M/Q. The note states that the first M points and their witnessing unit-ball centers have O(log(2M)) rational coordinate bits, and the construction preserves all finite test signs strictly. It is this strict and short-bit finite witness property, not the measure version or a conjectural transfer from dimension five, that is used here.

For binary L>=1 take Q=2^L, M=LQ and k0=L. This stock's required hitting size is at least c' M, since the stated lower is Omega(M) at that threshold. Every used witness ball has radius exactly 1. Every strictly positive squared distance gap is a nonzero positive rational of denominator at most 2^(C L), since each coordinate numerator/denominator has O(log(2M))=O(L) bits and a fixed dimension sum of squared rational differences uses products of only a constant number of denominators. Thus all positive labels in those finite used query balls have true inward radial clearance at least 2^(-C' L). The same reasoning gives strict exterior gap and the note's witness construction is strict. Choose a fixed constant C4 sufficiently large that all positive margins are at least 2 eta_L^(4), where

 eta_L^(4)=2^(-C4(L+1)).

Here M/k0=Q. Apply section 3 with L maximal under L>=1,L<=k,Q<=R/8,eta<=eta_L^(4). The lower becomes Omega(R L); maximality and the trivial branch give Omega(R min{k,1+ln R,1+ln(1/eta)}), exactly matching section 1. Embedding this true 4D stock and unit-ball centers by zero extra coordinates preserves all distances in any fixed dimension d>=4. When in the nontrivial bank branch the entire stock and query centers use only O(L+log N)=O(log N) rational coordinate bits; all test balls are still exactly unit balls. For eta<=1/2 the trivial branch also admits short bits.

## 6. Meaning
The genuinely new theorem here is the dimension-dependent radial-clearance profile transfer using the existing exact finite banks. It shows that the logarithmic dependence on inverse relative clearance in 238 is unavoidable in dimension four and higher, even for true unit balls with short-bit coordinates (after replication) and thresholds throughout the profile. In dimension three the proved lower is the square root of the clearance logarithm while the generic upper is its first power. The separate conjecture note proposes a three-dimensional transition; it is not a proof or a reinterpretation of unrestricted C2 as closed. This theorem uses a stock allowed to depend on N,k,eta; it does not solve the same-stock polynomial-window C1/C3 requirements.

The independent replay rebuilds actual rational congruent 3D banks from note49, verifies all physical signs and uniform radial-core margin bounds, small exact and larger randomized parity hitting-bank cases, cloning/isolated-copy physical signs, and the integer replication bookkeeping. The 4D lower uses the already established strict short-bit witness theorem of note93, not a new full reproduction of the infinite sequence.
