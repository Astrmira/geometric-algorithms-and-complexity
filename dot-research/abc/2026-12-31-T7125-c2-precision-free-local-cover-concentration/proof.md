# C2: precision-free local concentration under exponential overlap tail

This removes the coordinate-bit hypothesis from the first, local-cover assertion of main paper/geometric-transversals/chapters/11-concentration.tex (Theorem "Concentration with a freely chosen origin"). We use the genuine light stock scales from c2_precision_free_short_log_bands_light_scales and the probability-cut weighted sign-transfer theorem from c2_weighted_overlap_tail_balanced_radial_groups and c2_weighted_tail_linear_group_code. The geometry of inversion and shallow triple projection is included explicitly to separate the precision-free changes from the existing main argument.

## 1. Statement

Take any N distinct real sites in R^3, with arbitrary precision and spread. Let a family of actual ordinary-ball traces all have k labels, with a ln N<=k<=b ln N for fixed a,b>0. Suppose a law pi on these traces has
\[
 \pi\{I:|I\cap A|\ge t\}\le
       N^{-1}(\ln N)^C e^{-\ell t}
                         \quad(1\le t\le k) ,                   \tag{1}
\]
for all its actual members A, for fixed ell>0,C>=0. Then for every fixed epsilon>0 there are M<infinity,delta>0 such that, outside pi-mass <=N^{-delta}, every I simultaneously satisfies
\[
 \text{in every real ball of radius r>0, all but epsilon k local
 hits can be covered by M balls of radius }rN^{-\delta}.       \tag{2}
\]
No predetermined patch, numerical scale list or coordinate-bit bound is used. The assertion concerns the local cover, not the separate all-apex angular condition in the source theorem. The latter currently uses its own long radial scale-pair direction test.

## 2. Extracting marked local stock and its precision-free cube code

It suffices to treat 0<epsilon<=1. We will choose a sufficiently large fixed integer j after the entropy error and mark count, set delta=1/j, and take M=j+1 (j^2 would work as well). Put
\[
 F=2^{\lceil(\log_2 N)/j\rceil},\quad N^{1/j}\le F<2N^{1/j}.
\tag{3}
\]
If a row violates (2), choose one offending patch ball of radius r per such row, after seeing the row. Greedily remove small balls of radius rN^{-1/j} each containing at least k/j remaining local actual hits, until no such ball exists. There are at most j removals, since each removes at least k/j distinct actual labels from a trace of size k. By the failure of (2), any additional one such small ball may be removed while still leaving more than epsilon k original local hits.

Use the 27 nested shifted dyadic grids of c2_precision_free_short_log_bands_light_scales, with levels 2^d, shifts t(-1)^d/3 for t=-1,0,1 in each normalized coordinate. Choose a top cube Q enclosing the entire offending patch, side s_top in (6r,12r], by the strict one-third boundary argument. Choose a dyadic lower side in (r/(32F),r/(16F)]. Descend from Q through unique children of stock mass strictly more than half their parent's stock mass, stopping if none exists. If this heavy chain reaches the lower side, its last cube has diameter <.11 r/F<rN^{-1/j}, hence is contained in one more allowed small ball. Remove all remaining local hits in that cube (use the actual covering ball if desired). If the chain stops earlier, no such removal is needed. In both cases we have more than epsilon k remaining actual marked labels, and no ball of radius rN^{-1/j} contains as many as k/j of them.

Every remaining mark has some light edge (positive child stock mass at most half parent mass) on the original stock grid path from Q down to the lower side. Otherwise it would follow the unique heavy path all the way or contradict its stop, just as in the short-band theorem. If s_e is the light child side, then
\[
                  r/(32F)<s_e\le s_{\rm top}/2,
                    \qquad 1<s_{\rm top}/s_e<384F .            \tag{4}
\]
For each fixed actual label, every one of the 27 grids has at most floor(log_2 N) light edges along the entire infinite numerical chain, by stock-mass halving. Hence the possible top dyadic scales in (4) number O((1+ln N)(1+ln F)) per physical label, the top cube being determined by that label and the fixed grid. The total candidate top-cube membership per marked label is subpolynomial, independently of coordinate precision. The sum of all such candidate stock-cube memberships is at most N log^{O(1)} N, and in particular the number of possible nonempty top cubes is at most that. We need not list any cube with no accessible marked label. We do not encode the actual arbitrary patch center or radius.

In the following, normalize each chosen Q by translation and scaling to [-1/2,1/2)^3. This sends the true row query to an ordinary ball of center C0 and radius R (here R is the physical normalized ball radius, unrelated to the short-band ratio notation). Since s_top<=12r, a normalized ball of radius 1/(24F) has original radius <=r/(2F)<=rN^{-1/j}. Thus fewer than k/j of the retained marks can be in any such normalized ball. This property persists under taking subsets.

## 3. Count the deep marks by bounded actual score records

Write the positive-inside normalized power
\[
       g(x)=\frac{R^2-\|x-C_0\|^2}{1+\|C_0\|_\infty}.
\tag{5}
\]
Its coefficients on (1,x_1,x_2,x_3,||x||²) are bounded except possibly the constant term b0. Clip b0 to [-8,8]. On the normalized cube the absolute linear contribution is <=3 and the absolute quadratic contribution is <=3/4. Thus clipping preserves the sign classification on all these positions and preserves the implication g>=F^{-6} => clipped g>=F^{-6}, for F large; if b0>8 every clipped value is >4, and if b0<-8 no value is positive. Record all five clipped coefficients at mesh F^{-8}, using a fixed rounding convention. Each record has O(F^{40}) possibilities. The difference between two clipped scores with the same record is O(F^{-8}) uniformly on the normalized cube. Consequently every label with true g>=F^{-6} for one query is an actual hit of every other query of the same cube/record.

Call a violating row deep if at least epsilon k/2 of its retained marks have g>=F^{-6}. For each nonempty deep class of common cube/record, choose one actual member as reference. Its indicated deep labels belong to the actual traces of the whole class. By (1) the class law mass is at most
\[
               N^{-1}(\ln N)^C e^{-\ell\epsilon k/2+O(1)} .
\]
The total number of cube/records carrying these rows is <=N log^{O(1)} N times O(F^{40}), using (4) and at least one accessible marked label for each cube. Hence their total mass is at most
\[
                   N^{40/j-\ell a\epsilon/2+o(1)} .            \tag{6}
\]
For sufficiently large fixed j this is bounded by N^{-\ell a epsilon/4}. On each remaining violating row, retain only actual shallow hits
\[
                     0<g(x)<F^{-6},
\tag{7}
\]
of which more than epsilon k/2 remain. We use a fixed aggregate mark-density constant c=epsilon/4, leaving slack for all sampling constants. Closed-boundary ball traces can instead allow g=0 on a hit, with the same proof since all pair-exclusive differences are strict; the actual theorem in main uses open balls as written.

## 4. Actual inversion and a quantitative shallow triple bound

Choose the pole p0 among the six signed coordinate vectors of length four minimizing p0 dot C0, and let
\[
                D=\|p_0-C_0\|^2-R^2.
\]
At any shallow normalized mark x, expansion of (5) gives
\[
 D=16-2p_0\cdot C_0+2C_0\cdot x-\|x\|^2
                           -(1+\|C_0\|_\infty)g(x).
\]
Here -2p0 dot C0=8||C0||_infty, 2C0 dot x>=-3||C0||_infty and ||x||²<=3/4. It follows that D>=1+||C0||_infty for large F, in particular the pole is outside the true query ball.

Invert each retained mark by y=(x-p0)/||x-p0||². The true ball becomes an ordinary ball of center (C0-p0)/D and radius R/D, since D>0. Its squared slack at y is exactly
\[
  \frac{(1+\|C_0\|_\infty)g(x)}{D\|x-p_0\|^2},
\tag{8}
\]
nonnegative on hits and <=F^{-6} by (7), since pole distances within the cube are >1. Its center norm is at most four, and all inverted marks have norm <1. Inversion is uniformly bi-Lipschitz on the cube in this exact sense:
\[
       \|y(x)-y(x')\|=\frac{\|x-x'\|}
                                {\|x-p_0\|\|x'-p_0\|}.
\]
Choose a fixed small constant c_1>0 so that any normalized x-pair separated by at least 1/(24F) is separated among its inverted y values by at least q=c_1/F. For three independent uniform retained shallow marks, the probability that some pair fails this y-separation is O(1/(epsilon j)): the preimage x-ball around any mark of radius 1/(24F) contains fewer than k/j original retained marks, while the shallow subset has at least epsilon k/2.

Every separated inverted triple has doubled area at least c_2 q³ with fixed c_2>0. To see this let AB be a longest side, length L>=q, and let C have altitude h to its line. If h>=q/2 the area is >=q²/2>=q³/2. Otherwise the foot W lies on AB (by maximality of AB), and its distances from both endpoints exceed q/2 because C is at distance >=q from each. Squared slack at W equals the linear interpolation of the two endpoint slacks plus |AW||WB|>=q²/4. Slack at C is <=F^{-6} by (8), and on the unit ball the Lipschitz constant of the squared distance to the transformed true center is <=10. Thus for large F, h>=q²/80, giving doubled area Lh>=q³/80. This uses actual shallow ball margins; a thin arbitrary triangle could not supply the same bound.

## 5. A common projected color-box format, no height bits

For each shallow row choose one projection
\[
                  X=(y_1-sy_3,y_2-ty_3),\qquad H=y_3,
                      \quad s,t\in\{0,1/F,\ldots,(F-1)/F\}.
\tag{9}
\]
If the cross product of a separated triple is n, its projected doubled area is |n_3+s n_1+t n_2|. Since ||n||>=constant F^{-3}, if either n_1 or n_2 has magnitude >=||n||/10, fixing the other projection parameter gives at most one mesh choice for which this determinant has magnitude <=128F^{-12}, for F large. The mesh step changes it by >=constant F^{-4}. If neither does, n_3 dominates both terms and no such small determinant occurs. Averaging over random s,t and the independent triple including the nonseparated triples, the probability of projected doubled area <=128F^{-12} is <=O(1/(epsilon j)+1/F). Thus there is a projection for which this holds for the random triple.

The projected points have bounded coordinates. Three points in any strip of distance at most 2F^{-12} from a line have doubled area <=128F^{-12}, by bounding their diameters and orthogonal deviations. Therefore under the uniform distribution of shallow marks the mass of any such strip is at most O((1/(epsilon j)+1/F)^{1/3}). The same bound works for strip lines chosen after seeing the row and projection.

Set the comparison-accuracy parameter eta>0 sufficiently small using the fixed density c and the weighted group theorem; choose a fixed mark count m_c sufficiently large depending on eta and the constant range VC dimensions. These are chosen *before j*, independently of N. Take j so large that the above strip mass is <=eta/4 for large N. Independently sample one actual shallow mark for each of the m_c ordered colors from the uniform shallow distribution, allowing repetition, and fix a deterministic sample for each row with both:
- against every other actual original ball trace A, its marked overlap fraction is at most |I intersect A|/(ck)+eta;
- every projected strip of radius 2F^{-12} contains at most eta/2 of its marks (as a fraction).
Existence follows from constant-error VC sampling, or the earlier paired double-sample argument applied to actual ball and affine strip restrictions with fixed error <=eta/4. The projection has already been fixed for that row before sampling, and actual comparison balls, not just selected supports, are tested. Repeated choices are different marked indices, exactly as in the weighted theorem. The uniform aggregate mark law has physical-label atom <=2/(epsilon k)<1/(ck).

Record the top cube, chosen pole, projection parameters, and projected coordinates of each ordered mark rounded down into boxes of side F^{-20}. The projected coordinates are uniformly bounded, so the group-key count for a fixed marked actual label is at most
\[
      \log^{O(1)}N\cdot 6F^2 \cdot O(F^{40m_c})
                              =N^{(40m_c+2)/j+o(1)} .           \tag{10}
\]
Choosing j sufficiently large can make this exponent below any fixed positive multiple of c. This is where the light-scale code removes the prior bit assumption: a top cube is identified by a marked label and one of only polylogarithmically many possible top scales (and constant grid index), even though its numerical coordinate or scale exponents may be arbitrarily large. No code of the actual transformed ball coefficients or robust heights is needed.

Within one group, every nonzero affine test on X has a strict constant sign throughout any color box that does not meet its zero line. A color box meeting the line lies within a strip of radius 2F^{-12} at the representative mark position, for F sufficiently large. Hence at most eta m_c colors are exceptional, by the representative strip bound just fixed. This gives exact sign transfer across all actual marks of each other color, not metric closeness of slack values.

Choose a planar centerpoint o of the projected sample of any representative row of the group. Every closed halfplane through o contains at least m_c/3 marks; the strip bound makes the open halfplanes contain at least m_c/3-eta m_c, and transferring by boxes to any other group row loses at most eta m_c further. With eta sufficiently small this is >m_c/4. Deleting any up to 2 floor(m_c/8) marked indices thus still leaves a point strictly on either side of every line through o, proving the requisite robust projected hull interior property. This centerpoint is chosen in the real feature plane; its bit size is immaterial.

Finally within a group the chosen inversion pole and projection (9) coincide. Each transformed true query is an ordinary ball by (8). Subtracting their actual powers cancels the square term, giving an affine separator in the common real triple (X,H) with strict signs on their true pair-exclusive hits. This supplies the remaining weighted geometric premise. In particular no independently rounded or approximate ball is substituted for an actual comparison.

## 6. Finish with a probability-depth weighted tree

The linear group-code theorem c2_weighted_tail_linear_group_code gives a fixed kappa>0 (depending only on the fixed tail and comparison constants) such that under the geometric premises just established, group exponent theta plus exceptional-mass exponent gamma <=kappa c forces the subclass's original pi-mass <N^{-gamma}. The conditional law and group-height median tree there use global probability to bound depth and ties, not numerical height coordinate size.

Choose the ordering of constants as follows. Fix epsilon and c=epsilon/4. Fix kappa and a sufficiently small positive gamma<=kappa c/4. Choose eta for the weighted theorem at this density, then m_c for its sample and robust geometry, as in §5. Finally choose a fixed integer j sufficiently large that:
- all shallow strip and rounding margin estimates above hold for large N;
- (40m_c+2)/j<kappa c/4 (the subpolynomial code can be absorbed in the slack);
- 40/j<ell a epsilon/4;
- 1/j is strictly less than both gamma and ell a epsilon/4.
These choices are possible without numerical precision restrictions. The residual shallow violating rows have mass <N^{-gamma}, and by (6) the deep rows have mass <=N^{-ell a epsilon/4} for all sufficiently large N (enlarge j for strict slack if needed). Their combined mass is <=N^{-1/j} at large N. This proves (2) with delta=1/j, M=j+1. Every construction used only one offending local patch per violating real row, so the conclusion holds simultaneously for all arbitrary patches without union-bounding over them.

This extends the original local-cover theorem to all real finite stocks. It does not automatically extend the separate angular concentration statement of main: that proof uses two potentially far-apart radial scale bins in its private-apex direction test, and the light-scale lemma only codes nearby scales without further structure. Nor does local-cover concentration itself imply an o(N) strong net under arbitrary precision: a hard stock may have mass in many tiny separated clusters or at extreme superpolynomial scales. Those are genuine remaining problems.


The companion exact rational/homogeneous-integer replay has 12 actual spherical banks (normalized centers with radius bit lengths 1, 5, 11 and 128; F=64,128,256), 504 physical power and outside-pole inversion sign identities, 432 strict shallow hits and 72 actual misses, 7560 exact inversion distance identities, 85340 separated true shallow triple area and exact projection-step checks (including 2640 near-line controls) and 184 complete fixed-other-coordinate mesh enumerations. The separate deep part checks 36 actual normalized score records, 4,320 clipping signs and 4,590 same-record deep-hit transfers. The precision-free cube/light-stock interface is independently exercised in c2_precision_free_short_log_bands_light_scales on five physical stock banks through 3,245 numerical levels; in the local theorem its radius ratio is F and the same heavy bottom is contained in an allowed small covering ball. Replays validate geometric interfaces, not the existence of an expensive law.
