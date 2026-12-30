# Local ball pencil: only positive definite interior ellipses can contribute the full logarithm

**Results.** On arbitrary finite weighted planar stocks, let an axis-aligned quadratic range be the set where one diagonal quadratic polynomial, with arbitrary affine and constant terms, is negative. Then:

* The negative definite subfamily has sharp worst cost Theta(R(1+alpha(R))) (previous exterior-ellipse packet).
* Every *indefinite* subfamily together has a uniform O(R 2^{alpha(R)}(1+alpha(R))) strong net upper, with absolute constants up to the standard definition of alpha. This is o(R ln R). The convex-lobe subfamily alone has sharp order Theta(R(1+alpha(R))).
* The semidefinite and affine subfamilies have linear strong nets.

Hence for our fixed generic local nonumbilic ball trace pencil all branches **except** positive definite interior ellipses can be covered by o(R ln R), uniformly over a polynomial threshold window. This does not resolve the simultaneous threshold question for the positive definite branch or the global arbitrary free 3D problem.

## 1. An ordered forbidden-alternation epsilon-net lemma

Let a bounded-VC family on a finite ordered stock forbid exclusive two-label alternations of a fixed length t>=4: an alternating subsequence of positions in A\B and B\A is never that long. Put
\[
 S_t(R)=1+\max_{1\le u\le \lceil64R\rceil}\lambda_{t-2}(u)/u,
\]
where lambda_s is the standard order-s Davenport--Schinzel extremal word length (adjacent repeated letters suppressed). Then the strong 1/R-net cost is
\[
 O_{t,VC}(R S_t(R) \ln(2+S_t(R))).                    \tag{1}
\]
This deliberately does not need the specialized five-term endpoint repair of main. For t=6, S_6(R)=O(2^{alpha(R)}), by the standard sharp order-four DS bound (see S. Pettie, *Sharp Bounds on Davenport-Schinzel Sequences of Every Order*, JACM 62(5), 2015, https://doi.org/10.1145/2794075 or https://arxiv.org/abs/1204.1086). Thus (1) is uniformly sublogarithmic relative to R ln R.

Proof: use the integer reweighting principle of main `paper/geometric-transversals/chapters/05-bucket.tex`, Section `sec:guards`. Its parameters are A=32, H=16384, and threshold ratio cap R0=R. In any layer k<=|U_i|<2k of copies, give column i a VC net in its own full trace at relative threshold 1/(2D). It costs L=O_VC(D ln(2+D)), for an integer D to be fixed, hits the column itself, and in a separated family every pair has intersection <k/D (otherwise the two guards hit both opposite columns). The ordered property survives copies in consecutive order.

Suppose a separated family of m columns meets the prohibited load in the reweighting principle:
\[
 An\le mk\le2An,\qquad \sum_x d_x^2\le160 A^2 n .
\]
All rows of each column are marks. At least n/(64H) rows have 2<=d_x<=HA: singleton rows contribute at most n total incidences, rows of d_x>HA contribute at most 160An/H, and the remaining low-degree rows contribute at most HA each, whereas total incidence is >=An. At each such row designate a pair of incident columns. Independently keep each column with probability 1/2. The designated pair is exactly the surviving set at this row with probability >=2^{-HA}; choose a sample attaining at least 2^{-HA} n/(64H) such rows. On those rows choose one representative of every distinct surviving pair, order those representatives by the stock, and let b be their number.

A second independent half sample of the retained columns makes each adjacent distinct pair of representatives produce two different unique labels with probability >=1/16 (choose one private label of each pair, exclude the rest of their union). The compressed word of unique labels forbids t-term alternation, because a representative has no other surviving column at its row. It has length at most lambda_{t-2}(m). Each successful adjacency implies a distinct transition in the unique-label subsequence, so
\[
 b\le 16\lambda_{t-2}(m)+1\le (16 S_t(R)+1)m
\]
by expectation. Each surviving pair accounts for fewer than k/D original rows. Hence
\[
 2^{-HA}n/(64H)\le
 (16 S_t(R)+1) mk/D\le (16 S_t(R)+1)2An/D .
\]
Choosing D a sufficiently large integer constant times S_t(R) contradicts the load. The reweighting lemma quoted above now gives at most 8AL R sites including its two recursive calls, proving (1). Main's initial threshold multiple-of-128 convention is harmless by copying. Repeated identical range labels or ties in the stock order do not affect this argument. For real weights use normalized rational approximation with L1 error <1/(4R), reducing the threshold by at most a factor two; integer-copy nets project to original labels.

## 2. Indefinite form and sign conventions

Exchange axes if necessary, complete squares and divide by a positive constant. Every indefinite test is
\[
 a(x-h)^2-b(y-v)^2<c,\qquad a,b>0,\ c\in\mathbb R. \tag{2}
\]
Because the stock is finite, both strict and nonstrict original tests can be made strict by a suitable tiny threshold change. Subsequently make an arbitrarily small center perturbation, preserving the full old trace signs while making all x-h, y-v nonzero on stock. Label copies remain together. Negative constants may be kept negative; when c=0 choose a nearby nonzero constant preserving all old signs. No estimate of the small perturbation is needed, and the nets hit the original unchanged trace. We will analyze strictly negative and strictly positive c separately.

## 3. Convex lobes (c<0), sharp result

Write B=-c/b>0 and A=a/b. Each test is a union of the two convex lobes
\[
 y>v+\sqrt{A(x-h)^2+B},\qquad
 y<v-\sqrt{A(x-h)^2+B}.
\]
For a heavy union one of these subranges has at least half the mass; unite nets for the two orientations at the corresponding threshold. We prove O(R(1+alpha(R))) for all upper lobes; reflecting y handles lower.

Let f_i(x)=v_i+sqrt(A_i(x-h_i)^2+B_i). In a reweighted layer mark the at least half-populated side x>=h_i or x<=h_i, fixing one orientation for each column (use B_i as the *marked range* here, not the coefficient B_i inside the root). This is the full trace intersected with an interval J_i of the common x-ordered stock. There are two groups, one per side. For columns of the right group take E with smaller h_E; every exclusive marked position is at x>=h_E. If one mark is in the upper lobe of E only and another in F only, the signs of f_E-f_F at their abscissas are opposite. In particular opposite signs cannot tie at an abscissa. Five alternating exclusive marks would force four distinct crossings on x>=h_E.

Evaluate the full conic of F on E's upper graph (x,f_E(x)). Up to affine change of the x coordinate and nonzero scaling this has the form
\[
 P_2(u)+D\sqrt{1+u^2},\qquad u=(x-h_E)\sqrt{A_E/B_E}\ge0. \tag{3}
\]
Indeed expanding (f_E-v_F)^2 gives the quadratic A_E(x-h_E)^2+B_E+(v_E-v_F)^2 and the radical term 2(v_E-v_F)sqrt(A_E(x-h_E)^2+B_E). If D is nonzero, the third derivative of its radical term is a nonzero constant times -3u/(1+u^2)^{5/2}, strictly fixed sign for u>0. Four distinct roots, even allowing the first at 0, contradict Rolle. If D=0 it is quadratic. If that quadratic is identically zero, then v_E=v_F and the two squared radicals agree identically, so their upper graphs coincide; no strict exclusive alternation exists. An upper-graph crossing is a root of (3), regardless of whether other roots might come from the other branch of F. Thus the five-term alternation is impossible. Reflection of x proves the same for the left group.

Use exactly main `05-bucket.tex` Sections `sec:guards`, `sec:ends` for the sharper upper: a marked interval with >=k/2 occurrences, full demand C_i, two groups and one x-order (or reversed). The sum of row-group incidences is at most 2n, so choose A in the load lemma large enough (e.g. A>=64) for the two-group condition. The no-five exclusion in B_E\C_F,B_F\C_E proved above is exactly its premise. The endpoint repair supplies O(D) guards, and the repeated-pair count uses the order-three DS factor O(1+alpha(R)). This gives O(R(1+alpha(R))) with no extra log. All geometric tests have bounded VC by the five polynomial features. Consecutive copies cannot create a new exclusive alternation, and the same rational approximation extends to real weights.

**Matching lower.** Main `04-cubic.tex` supplies the hard strict cubic table h_i<C_j(t_i) with cost Omega(R(1+alpha(R))). We realize every such finite table by actual upper lobes arbitrarily close to y=sqrt(1+x^2). Work near the rational point x0=3/4, y0=5/4. The Taylor coefficients of f=sqrt(1+x^2) at x0 through cubic order are
\[
 f_0=5/4,\ f_1=3/5,\ f_2=32/125,\ f_3=-384/3125.
\]
Choose small rational eps>0 with u=sqrt(eps) rational. Set z=eps t_i and use rational stock
\[
 x_i=x_0+z,\quad
 y_i=f_0+f_1z+f_2z^2+f_3z^3-u\,eps^3 h_i.
\]
For cubic C with coefficients C_k, let c_k=-C_k and K=c_3/f_3, and define the affine-plus-square polynomial
\[
 H_\eps(x,y)=K(y-f_0-f_1z-f_2z^2)
      +eps\,c_2z^2+eps^2c_1z+eps^3c_0,
       \qquad z=x-x_0 .
\]
Use actual quadratic power F=x^2+1-y^2+2u f_0 H_eps(x,y). At the selected sites,
\[
 F(x_i,y_i)/(2u f_0 eps^3)
       = h_i-C(t_i)+o(1)
\]
uniformly over the finite table. More explicitly the base Taylor approximation has square-power error O(eps^4), divided by u eps^3 it costs O(eps/u)=O(sqrt(eps)); the height shift contributes h_i+o(1), and the normalized added polynomial is -C(t_i)+O(u). The coefficients of H in ordinary coordinates are bounded for fixed table. The completed power has positive x-square coefficient approaching 1, negative y-square coefficient -1, and positive remaining constant approaching 1. Its upper lobe contains exactly the F<0 sites, all near y0>0 and above the shifted vertical center. All table comparisons are strict for sufficiently small eps. This transfers the existing cubic lower (not an independent proof of that lower). Thus the lobe result is sharp.

## 4. Central hyperbolic bands (c>0), sublogarithmic result

Here (2) is a central band, and its left/right boundaries widen away from y=v. Decompose its true trace into four quadrants about (h,v). For a heavy original trace one quadrant contains at least a quarter of its mass. By reflecting x and/or y it is enough to treat x>h,y>v. Split that quadrant trace into:

* a **plateau** part h<x<h+sqrt(c/a), y>v, a three-sided open rectangle;
* a **curved suffix** part at x>=h+sqrt(c/a),
  \[
  y>v+\sqrt{(a/b)(x-h)^2-c/b}.                \tag{4}
  \]
These two parts partition the quadrant trace because y>v is strict and the square-root threshold is equivalent to the true quadratic inequality. We may have equality at the x boundary between the two parts, assigned to the suffix; no data at center x=h or y=v were retained after the sign-preserving perturb. If desired further perturb c (preserving signs) to remove all equalities at the boundary. At least one of the eight pieces of an original heavy trace has >=1/8 of its mass. Unite the piece-family nets at this factor-eight relative threshold.

Three-sided rectangles [l,r] x (v,infinity) have linear strong nets. For integer copies divide the x-ordered stock into blocks of floor(k/3) labels (k sufficiently large), select the top y in every block. A heavy rectangle can partially overlap at most two blocks, so contains at least one hit in a full x-block, whose top hits as well. The remainder of size <floor(k/3) can be treated as one more block. Ties, strict endpoints, and weighted extension are harmless.

For curved suffixes (4), let l_i=h_i+sqrt(c_i/a_i) be their domain start. Order by x. For two suffixes A,B with l_A<=l_B, before l_B only A can contain a point, so this initial portion gives at most one exclusive run. On their common x>=l_B suffix the sign of an exclusive mark is determined by the strict opposite sign of the difference of the two graph heights. (If one point lies exactly on a threshold, its being inside the other immediately forces strict graph inequality.) Evaluate F's full conic on E's graph as before, now obtaining
\[
 P_2(u)+D\sqrt{u^2-1},\qquad
  u=(x-h_E)\sqrt{a_E/c_E}\ge1.
\]
On u>1 the third derivative of sqrt(u^2-1) is 3u/(u^2-1)^{5/2}, of strictly fixed sign. Thus there are at most three distinct graph crossings on the common suffix, by Rolle, including a possible endpoint u=1. If D=0, the quadratic has at most two roots unless identically zero; in the latter case t centers agree and both squared radicals agree on the common domain, so the graphs coincide there and no exclusive marks are possible. It follows that the common suffix contributes at most four alternating runs; combined with the initial prefix there are at most five. Six-term exclusive alternation is forbidden.

Apply (1) with t=6 and absolute VC dimension (quadratic inequality plus fixed-coordinate halfplanes, Boolean combination of a bounded number of polynomial tests). This yields O(R 2^{alpha(R)}(1+alpha(R))) for curved suffixes, and hence for all central bands. The exact replay exhibits an actual ABABA word for two curved suffixes, so we do **not** claim the sharp five-term upper is automatic. Its two bands have (a,b,c,h,v)=(1,1,10000,-100,0) and (4,1,4,0,283/20), and explicit rational marks in results.json. This is a control on the piece subranges, not a lower bound of order R 2^alpha for full bands.

## 5. Scope for the local sphere pencil

For a positive spherical-power coefficient and fixed generic finite tangent shape at a nonumbilic point, our earlier exact local limit identifies all true ball trace signs with a diagonal quadratic pencil (after shrinking the shape sufficiently, stock-dependent). On each such fixed shape separate the allowed pencil tests by the signs of the two diagonal coefficients. Negative definite tests are exteriors (or trivial, or all but a single point) and their sharp sublog upper was proved independently. Every indefinite test is covered in Sections 2--4 regardless of relative magnitudes. For one zero coefficient, normalize the remaining single quadratic monomial to +1 or -1; a fixed lift (x,y,x^2) or (x,y,y^2) places the tests as affine halfspaces in 3D. There are just two possible monomial lifts, and the usual linear strong halfspace net theorem applies. Affine tests are even simpler. Thus removing the positive definite interior subfamily leaves a single net of cost O(R 2^{alpha(R)}(1+alpha(R))) for all the other branches at once.

This is a **reduction to ordinary axis-aligned interior ellipses**, not an all-scales construction or upper bound for that family, and not a claim that arbitrary finite 3D stock is a generic local tangent shape. Near any nonumbilic patch previously proved positive-definite universality remains valid. In a polynomial threshold window R grows polynomially in N, so the factor here divided by ln R tends to zero uniformly. Thus on a stock covered by the local pencil equality, any full-log minimum cost must be caused by positive definite ellipses (union a net for the other branches at negligible cost). No implication about a single common net across fresh thresholds or arbitrary shape-dependent shrink scales is asserted.

## 6. Controls

The companion exact reduced-rational replay checks six arbitrary physical stocks with 43,488 conic sign tests, 21,744 plateau/tail splits, 6,624 pair-exclusive words for same-side convex lobe marks, 6,624 pair-exclusive words for the four curved-tail orientations, a separate exact five-term example for two actual curved suffixes, and 2,160 strict comparisons of the cubic-to-upper-lobe construction across five banks. All use real conics with the prescribed signs of their completed quadratic coefficients; no arbitrary truth-pattern fitting is used. These small controls support the algebra and distinctions, not the asymptotic DS or cubic lower theorem.
