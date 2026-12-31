# C2: precision-free every-apex short logarithmic bands via light stock scales

This strengthens c2_every_apex_short_log_bands by removing its log-bit coordinate and polynomial-spread assumptions entirely. The actual weighted geometric conclusion is the same, and the exceptional mass exponent remains proportional to the allowed mark loss. We replace the bit-based enumeration of grid scale levels by a stock-mass argument on 27 nested shifted dyadic grids.

## 1. Statement

Let P be any N distinct sites in R^3, with arbitrary real coordinates. Let actual ordinary-ball traces all have k in [a ln N,b ln N] labels and law pi satisfying
\[
 \pi\{I:|I\cap A|\ge t\}\le N^{-1}(\ln N)^C e^{-\ell t}
        \quad(1\le t\le k,\ A\text{ an actual member}).         \tag{1}
\]
There are constants beta,gamma_*>0 depending only on the fixed tail and weighted sign-transfer constants, not on the geometry, such that for each fixed 0<xi<=1 there is a finite M(xi) with the following conclusion for all sufficiently large N:
outside pi-mass <=N^{-gamma_* xi}, simultaneously for every arbitrary real apex u and every radial band [l,h] with 0<l<=h and h/l<=N^{beta xi}, at most xi k band-hit labels lie outside the union of some at most M(xi) base-16 Euclidean radial bins about u.

All bin intervals are half-open [16^j,16^{j+1}) on positive distance. No coordinate precision, stock diameter, minimum separation, or bounded ratio of all occupied scales is assumed. We keep the short-band ratio premise. This is stronger than the previous log-bit version, but does not imply concentration over a single unrestricted entire radial spectrum.

## 2. Fixed dyadic families, all numerical levels, and light edges

For real line coordinate let the three dyadic grids be indexed by t=-1,0,1. At level j in Z, side s=2^j, use boundaries
\[
              s\big(m+t(-1)^j/3\big),\qquad m\in{\mathbb Z}.
\tag{2}
\]
Use half-open cells. The level-j+1 parent boundaries belong to level j: the shift difference in units of s is -t(-1)^j, an integer. Thus each child is in a unique parent. Take products of three such grids, obtaining 27 fixed nested cubical grids. For every band apex u and h>0, choose a power-of-two side s_top with 6h<s_top<=12h. The closed axis coordinate interval [u_i-h,u_i+h] has length 2h<s_top/3. At level s_top the three boundary lattices together are spaced s_top/3, so that interval meets at most one lattice's boundary. Choose a shift avoiding it in each coordinate. The resulting cube Q of side s_top contains the entire closed Euclidean u-ball of radius h, including every band mark.

For every nonempty stock cube, define its mass to be its number of actual labels from P. A child edge is **light** if it has positive mass at most half its parent's mass. Otherwise a nonempty child is heavy, and there is at most one heavy child. For any fixed physical label p and a fixed grid, along its entire infinite chain of nested cubes there are at most floor(log_2 N) light edges: mass is nonincreasing in the descending direction, every light edge halves it, and the masses remain positive integers bounded by N. This argument requires neither a global root containing the whole stock in that grid nor a bound on the number of empty or single-child scale levels. Geometric depth can be arbitrarily large.

## 3. One bottom heavy cube accounts for at most two original bins

For a candidate arbitrary radial band [l,h], choose additionally a bottom dyadic side
\[
                     l/32<s_{\rm low}\le l/16
\tag{3}
\]
and the top cube Q from §2. Descend from Q through its unique heavy child while that child exists, until the scale s_low. If there is no heavy child before reaching that scale, the chain stops. If the chain reaches s_low, its last cube Q_low has diameter <=sqrt(3)l/16<0.11l. The radii of its actual band-hit labels from u all lie in [l,h] and differ additively by at most 0.11l. Therefore their ratio is <1.11. This interval meets at most two base-16 bins about u. If there are no such band hits, no bins are needed.

In the case of a terminal Q_low, discard from the candidate band the labels in these at most two original radial bins (including any additional band marks in them, not just those inside Q_low). We count these bins as already covered in the eventual cover, not as lost mark mass. In a stopped heavy chain discard no such bins. Every remaining actual band mark p must encounter a light edge between Q's top level and the level s_low in the chosen grid. Indeed a point that never encounters a light edge would follow the unique heavy child at each descending step, and so either contradict a stopped chain or belong to Q_low and have been discarded. Let s_e denote the side of that light child. It satisfies
\[
                   l/32<s_e\le s_{\rm top}/2\le6h.             \tag{4}
\]
When the stock tree has huge numbers of single-child levels, this conclusion is unchanged.

## 4. Finite per-label snap-level library without precision

Use the dyadic snap mesh
\[
                 \sigma=2^{\lfloor\log_2(l/100)\rfloor},
                          \qquad l/200<\sigma\le l/100 .
\tag{5}
\]
Put R=N^{beta xi}. By (4)–(5) and h/l<=R, each surviving mark has some stock-chain light side in one of the 27 grids with
\[
                               1<s_e/\sigma<1200R
\tag{6}
\]
(the weak bound <=1200R can also be used). Define the accessible mesh levels of a physical label p to be all dyadic sigma for which (6) holds with weak upper bound for at least one of p's light edges in one of the 27 fixed grids. Each edge can contribute at most 1+ceil(log_2(1200R)) such dyadic levels. By §2 each label has
\[
               O\big((1+\ln N)(1+\ln R)\big)
                       =O((1+\ln N)^2)
\tag{7}
\]
accessible levels. This upper bound is uniform over all possible band witnesses chosen by all actual rows. The constant does not use the numerical exponents themselves or any rationality.

Snap u to its nearest vertex u' of sigma Z^3, with fixed tie choices. The error is at most sqrt(3)sigma/2<l/100. Define one available stock for each potential key (sigma,u') as follows:
\[
 S_{\sigma,u'}=\{p\in P:\ \sigma\text{ accessible to }p,\quad
                     99\sigma\le\|p-u'\|\le202R\sigma\}.         \tag{8}
\]
Every surviving band mark belongs to S: its original radius is at least l (so after snapping at least .99 l>=99 sigma), and at most h<=Rl (so after snapping <202R sigma). The light-scale accessibility was already proved. We do not need to encode the original arbitrary apex, the original numerical band endpoints, the chosen heavy path, or even the shift grid used by an individual row.

For each label p and fixed accessible sigma, the number of possible grid vertices u' in (8) is O(R^3), counting their integer coordinates in a radius-202R mesh box. Consequently
\[
   \#\{(\sigma,u'):p\in S_{\sigma,u'}\}
          \le N^{3\beta\xi+o(1)},\qquad
   \sum_{\sigma,u'} |S_{\sigma,u'}|
          \le N^{1+3\beta\xi+o(1)} .                           \tag{9}
\]
The union of all nonempty available stocks is a finite library despite arbitrary real stock and unrestricted numerical precision: each label has finitely many accessible levels and finitely many grid vertices per level. For any dominant signed-coordinate chart about u', every label of that chart in S has positive x between 99sigma/sqrt(3)>50sigma and 202R sigma. Thus the number of occupied x-bins **of this available stock** is O(1+ln R)=O(1+ln N), regardless of the spread of the entire original P. This lower-radius cutoff in (8) is needed; using all labels inside the upper grid-radius bound could leave arbitrarily many tiny bins.

## 5. Finish by the actual weighted radial comparison

Assign each remaining band label a dominant signed coordinate relative to u', with positive x=max absolute coordinate and |y|,|z|<=x. As in the previous log-bit theorem,
\[
 .99\|p-u\|/\sqrt3\le x\le1.01\|p-u\| .
\]
Each x-bin maps to at most three original base-16 bins about u, by the width-<32 multiplicative bound. Split into six charts and two parities of the x-bin index. If every one of these twelve subclasses could be covered except at most xi k/24 apiece by M' x-bins, the original band admits a cover by at most 36M'+2 original bins, including the at most two heavy-bottom exceptions from §3, with at most xi k/2 uncovered marks. Hence for M=36M'+2 any violating actual row has one chart/parity subclass leaving more than xi k/24 marks outside every M' x-bins. Choose one offending band and subclass per violating row. This is a finite selection over the actual trace family, not a union bound over real apices or precision levels.

In the chosen subclass remove all radial bins with at least omega k marks, at most 1/omega such bins, and choose M'>=ceil(1/omega). Residual mass exceeds xi k/24, individual bin mass <omega k. With the weighted aggregate density c=xi/200, first choose the sufficiently small comparison accuracy eta from the linear group-code theorem and then the sufficiently large fixed color count m_c. Take omega<=xi/(200m_c) and greedily form m_c disjoint ordered contiguous color intervals, each pool size at least floor(xi k/(100m_c))>=xi k/(200m_c) for large N. This succeeds since their combined consumption with one-bin overshoots is less than xi k/24. Their uniform-color selection law has actual hit atom bound 1/(ck). None of these choices depends on numerical coordinate precision.

Encode the group by its available-stock key (sigma,u'), chart/parity, finite angular normalization flag, and the color interval endpoints in the O(1+ln N) occupied x-bin list of the available stock. The last part has subpolynomial multiplicity for fixed m_c. By (9) the initial group entropy allowance per marked label is at most 3 beta xi ln N+o(ln N). The physical divided ball score, robust projection and strict sign-transfer argument are unchanged:
\[
 F/x=2c_x+2c_yY+2c_zZ-T-C_0U,\quad
 (T,U)=(x(1+Y^2+Z^2),1/x),\quad (Y,Z)=(y/x,z/x).
\]
One parity ensures successive occupied x-bins are separated by factor at least 16, so the convex radial sign-transfer test gives at most five exceptional color intervals and a common robust projection point. Normalizing one nonzero angular coefficient to a fixed sign gives actual pair-exclusive affine separation in the common (T,U,remaining angle) feature triple. The precise weighted theorem allows group exponent theta plus exceptional exponent gamma <=kappa c with universal kappa depending only on the fixed tail and comparison constants. Take beta sufficiently small that 3 beta xi<=kappa c/4. Then the nonzero-angular violating subclass has original law mass less than N^{-kappa c/4}.

When both angular coefficients vanish, actual chart-stock restrictions are planar halfplane traces in (T,U), of size <=k and containing >xi k/24 real chart-subclass labels. There are O(|S|(1+k)^2) distinct possible shallow traces on each available stock (counting physical duplicates if the feature coordinates coincide). Every identical such trace class has at least xi k/24 common real hit labels, hence law mass bounded by N^{-1}log^{O(1)} N times exp(-ell xi k/24+O(1)), using one actual reference member of the class. Summing over (9) and the fixed finite chart flags gives exponent 3 beta xi-ell a xi/24+o(1), negative proportional to xi for sufficiently small fixed beta. Combining the two branches and decreasing gamma_*>0 gives the announced all-apex all-short-band conclusion. The constants M(xi), beta and gamma_* do not depend on the spread or the precision.

## 6. Precision-free log-spectrum corollary

For arbitrary real stock sequences with N->infinity, choose rows satisfying the theorem eventually for each fixed rational xi>0 (by the same finite-list diagonal probability argument as the log-bit version). Let u_N be arbitrary selected real apices and s_N>0 arbitrary reference scales. Form the finite probability submeasures of normalized actual positive log radii
\[
              \mu_N=\frac1k\sum_{\substack{p\in I\\p\ne u_N}}
                        \delta_{\ln(\|p-u_N\|/s_N)/\ln N}.
\tag{10}
\]
Their mass tends to one, since at most one label can equal the apex. Whenever a subsequence has a weak probability limit on R, its non-atomic part is dominated by beta^{-1} Lebesgue measure, exactly as in the earlier short-band proof: for any bounded open interval of length w<beta, choose rational xi>w/beta and a slightly enlarged interval of length <beta xi. Its physical radius ratio satisfies the short-band premise. All but xi of its mass lies in a fixed number of normalized bins of length ln16/ln N->0. Taking an atomic captured-submeasure subsequential limit and the open-set Portmanteau inequality gives non-atomic limit mass <=xi on the original interval. Let xi decrease to w/beta and use interval covers. No bounded-spread assumption is required for this consequence; tightness or existence of the stated weak probability limit is an explicit premise. If radial mass escapes to widely separated superpolynomial scales, it need not yield such a limit.

The precision-free theorem still does not eliminate atomic radial profiles, absolutely continuous bounded-density logarithmic profiles, or mass spread over superpolynomial radial ratios. It is not a full strong-net solution. The new stock-tree observation shows specifically that lack of numerical precision is not needed in the short-band theorem; the real obstacle to using it globally is the band ratio and mass allocation, not grid-level bit complexity.


The companion exact BigInt replay has five actual integer stock banks of 177–189 labels, fixed unit-scale distinctions and arbitrary dyadic spread, checking respectively 237, 429, 1,197, 2,221 and 3,245 occupied or single-child numerical levels. All 1,333,852 nested grid/stock-mass edge checks pass, with at most six light edges per label. Explicit two-bin heavy-bottom banks straddle exact radial bin boundaries; two other banks stop because there is no heavy child. All 459 retained actual band marks see a light edge in the required scale window, access their exact snap level, and satisfy both lower and upper available-stock cutoffs and the bounded x-bin range. Actual ball traces are evaluated on the physical integer stocks; the controls verify precision-independent geometry, not an expensive-law existence claim.
