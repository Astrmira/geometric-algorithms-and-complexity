# C2: every-apex short logarithmic bands and the absence of singular continuous radial mass

This is a new quantitative consequence of the improved linear group-code overlap-tail theorem. The geometric feature sign-transfer is the actual-ball radial projection in c2_radial_block_convex_sign_transfer_entropy. The key additional step is that we can allow *arbitrary real apices selected after a trace*, not only an initially prescribed library, when examining a logarithmic band with span proportional to its required mass allowance.

## 1. Statement

Let P_N consist of N distinct sites in R^3 whose rational coordinate bit lengths are O(log N), with a fixed constant in this bound. Write d_N for the positive minimum intersite distance and D_N for the diameter. Thus d_N,1/d_N,D_N,1/D_N are polynomially bounded, and D_N/d_N is polynomially bounded. Let the actual ordinary ball trace family contain only traces of size k in [a ln N,b ln N], with law pi satisfying
\[
 \pi\{I:|I\cap A|\ge t\}\le N^{-1}(\ln N)^C e^{-\ell t}
     \quad (A\text{ a fixed member},\ 1\le t\le k).              \tag{1}
\]
Take the base-16 radial bins about an arbitrary real apex u to mean [16^j,16^{j+1}) for the actual Euclidean distance to u. The apex itself, if in the stock, can be counted as an exceptional hit.

There are constants beta,gamma_*>0 depending only on the fixed tail and sign-transfer constants (not on xi or the stock bit-length constant) with the following property. For every fixed 0<xi<=1, there is a finite M=M(xi) such that, for all sufficiently large N, except for pi-mass <=N^{-gamma_* xi}, every row I satisfies simultaneously:
\[
 \begin{gathered}
 \text{For every real apex }u\text{ and every }0<l\le h
                    \text{ with }h/l\le N^{\beta\xi},\\
 \text{all but at most }\xi k\text{ of the actual hits in }
       \{p:l\le\|p-u\|\le h\}\text{ are covered by at most M
            base-16 radial bins about }u.                      \tag{2}
 \end{gathered}
\]
Allowing l=0 but excluding the apex itself is unnecessary; the claim concerns finite-ratio bands. There is no preselected apex list and no union bound over real apices or all bands. The geometric parameters l,h and u are allowed to be chosen after seeing I. The bit-length assumption is used only to bound the number of occupied logarithmic levels and grid scales; the proof needs polynomial stock spread plus a polynomial nonzero distance bound for the snapped rational apex stock (the latter follows from the stated rational bit lengths). The conclusion is not a full bound for the entire ratio-N^B radial spectrum at a loss independent of B.

## 2. Trimming extreme distances and snapping an offending apex

Assume a row I violates (2) for some apex u and band [l,h]. If every actual band hit is farther than D_N from u, the distances to u of any two band hits differ additively by at most D_N. Therefore all actual band hit radii have ratio less than two and meet at most two base-16 bins. This cannot be a violation when M>=2. Otherwise there is a band hit at distance <=D_N and every band hit then has radius <=2D_N.

At most one stock label lies at distance <d_N/4 from u, by the strict triangle inequality against the definition of d_N. Discard that possible label. We may restrict to
\[
 l_0=\max(l,d_N/4),\quad h_0=\min(h,2D_N),\qquad
                           h_0/l_0\le N^{\beta\xi}.
\tag{3}
\]
If the restricted band is empty or reversed there is nothing to prove. For large N the lost one label is less than xi k/4 since k>=a ln N.

Choose the dyadic mesh
\[
 \sigma=2^{\lfloor\log_2(l_0/100)\rfloor},
                   \qquad l_0/200<\sigma\le l_0/100 .
\tag{4}
\]
Round u to the nearest vertex u' of the axis-parallel grid sigma Z^3 with deterministic ties. We have ||u-u'||<=sqrt(3) sigma/2<l_0/100. Each retained mark p therefore has
\[
 0.99\|p-u\|\le\|p-u'\|\le1.01\|p-u\|.                          \tag{5}
\]
Assign p a dominant signed coordinate chart relative to u', so its positive x coordinate is max of the absolute three coordinate differences and |y|,|z|<=x. Tie choices are deterministic. Then
\[
       0.99\|p-u\|/\sqrt3 \le x\le1.01\|p-u\|.                \tag{6}
\]
A bin 16^j<=x<16^{j+1} in any such chart can correspond to at most three base-16 Euclidean bins about u: by (6) the original radius lies in
\[
          [16^j/1.01, \sqrt3\,16^{j+1}/0.99),
\]
of multiplicative width less than 32, so it meets at most three consecutive half-open base-16 bins. Endpoints and the floor convention do not affect this upper bound.

We additionally distinguish the parity of j. If all twelve such chart/parity subclasses in the trimmed band could be covered except at most xi k/24 apiece by M' x-bins, the original radii could be covered except at most xi k/2+1<xi k by at most 36M' original bins. Thus taking M=36M'+2, a violation of (2) forces some one chart/parity subclass with more than xi k/24 hits remaining outside *any* M' x-bins. Choose one such witness and subclass for each violating actual row; arbitrary selections are allowed because the original bank is finite.

## 3. A stock library implicit in the snap, with linear code cost

For the key (sigma,u') define an available stock
\[
    S_{\sigma,u'}=\{p\in P_N:\|p-u'\|\le
                             202 N^{\beta\xi}\sigma\}.
\tag{7}
\]
Every retained band hit indeed meets this inequality: by (3)–(5) its distance is <=N^{beta xi}l_0+l_0/100
 <200(N^{beta xi}+0.01) sigma <=202 N^{beta xi}sigma. This gives (7) also when the allowed factor is near one.

For a fixed marked physical label p, the number of possible mesh levels sigma is O(log N) by the cutoffs in (3)–(4). At each fixed mesh, a grid vertex within radius 202 N^{beta xi} sigma of p has each coordinate within 202 N^{beta xi}+1 mesh units of p/sigma. There are O(N^{3 beta xi}) such vertices, uniformly even though u is unconstrained. Consequently
\[
 \#\{(\sigma,u'): p\in S_{\sigma,u'}\}\le N^{3\beta\xi+o(1)},
      \qquad \sum_{\sigma,u'} |S_{\sigma,u'}|
                              \le N^{1+3\beta\xi+o(1)}.         \tag{8}
\]
Only nonempty available stocks need be listed. The number of coordinate grid scales is finite; each nonempty stock restricts u' to a bounded union of finite sets of grid vertices. Also u' has rational bit length O(log N): sigma's exponent has that size and u' is close to some stock point by the preceding polynomial bounds. In particular the number of nonempty x-bins about any such u' and chart on its stock is O(log N), excluding x=0. This follows from the polynomial upper bound on coordinates and lower bound on any nonzero rational coordinate difference. The latter bound may depend on the fixed original bit-length constant, which does not enter the exponent 3 beta xi.

Unlike an arbitrary row-selected actual point apex, this implicit grid library is accessible to each label with a controlled polynomial exponent, proportional to the log-span of the observed band. We did not encode the original arbitrary apex, band endpoints, or the chosen row's mark subsets.

## 4. Equal-mass radial colors and actual ball scores

In the chosen chart/parity subclass discard all occupied x-bins with at least omega k hits, where omega>0 will be a sufficiently small fixed number. At most 1/omega such bins occur. Set M'>=ceil(1/omega). The residual has more than xi k/24 hits, and each bin now carries fewer than omega k.

Use the improved weighted entropy theorem with aggregate density c=xi/200. First fix xi and c, then choose its sufficiently small comparison accuracy eta and a sufficiently large fixed color count m_c. Choose omega<=xi/(200 m_c) afterward, decreasing it if needed. The residual occupied bins can be divided greedily in order into m_c disjoint contiguous color intervals, each with at least floor(xi k/(100 m_c)) residual labels: in passing that target at most omega k extra labels are used. The total consumption of m_c intervals is less than xi k/24 for all large N. Each pool contains at least xi k/(200 m_c) marks, so the average of uniform pool distributions has atom bound 200/(xi k)=1/(ck). In particular the aggregate additive stratified sampling argument applies simultaneously to every actual ball comparison row; no per-color overlap assumption is made.

Encode J by the snapped stock key, chart/parity, the angular normalization flag, and the 2m_c color interval endpoints in its ordered occupied radial-bin list. The number of endpoints' codes per stock is at most (O(log N)+1)^{2m_c}, since m_c is fixed before N. The group's possible multiplicity per marked label is therefore at most N^{3 beta xi+o(1)} by (8); this remains valid under conditioning on any subfamily.

For clarity, in chart coordinates relative to u', write a true ball power F_p=2 c_x x+2 c_y y+2 c_z z-(x²+y²+z²)-C_0, where c is the true translated signed-coordinate center and C_0=||c||²-r². Dividing by x>0 gives the exact sign-equivalent score
\[
 F_p/x =
 2c_x+2c_yY+2c_zZ - T-C_0 U,\quad
 T=x(1+Y²+Z²),\quad U=1/x,\quad (Y,Z)=(y/x,z/x).                \tag{9}
\]
All x-bins of a single parity are separated by factor at least 16 between adjacent occupied bands. In the projection (T,U) this gives the exact convex-sign ordering proved in c2_radial_block_convex_sign_transfer_entropy: any affine test has at most five exceptional color intervals (ones with a zero or with both strict signs), and a common robust centerpoint survives the prescribed deletions. This uses only |Y|,|Z|<=1 and the radial-bin separation; no angles are assumed concentrated.

If at least one angular coefficient in (9) is nonzero, divide by its positive absolute value and record its coordinate and sign as a finite flag. Two same-flag row scores have strict pair-exclusive separation in the common feature triple (T,U,H) where H is the remaining angular coordinate: the normalized chosen angular term cancels in their difference. Thus we have exactly the premises of the weighted comparison theorem, with c=xi/200, group exponent theta=3 beta xi and arbitrarily small fixed eta.

Take beta>0 sufficiently small that 3 beta xi is at most kappa c/4, with kappa the fixed constant from c2_weighted_tail_linear_group_code, including its §7 linear exceptional-mass refinement. The allowed failure mass exponent gamma can be taken kappa c/4. The nonzero-angular violating rows therefore have original law mass less than N^{-kappa xi/800}.

For rows with both angular coefficients zero, (9) defines a halfplane trace in (T,U) on the available stock's chart/parity, of size <=k and containing at least xi k/24 actual labels before removing crowded bins. The number of possible shallow halfplane traces of size <=k on any n-label planar stock is O(n(1+k)^2), including duplicate projected coordinates treated as identical geometric labels with multiplicity; the bound follows from the usual shallow pair sampling argument (as used in the radial packet). One may fix any actual member of each identical chart-stock trace class, and all members of that class share at least xi k/24 actual full-bank hit labels. Thus (1) bounds class mass by N^{-1+o(1)} exp(-ell xi k/24+O(1)). Summing over (8) and the fixed chart flags gives total at most
\[
                 N^{3\beta\xi-\ell a\,\xi/24+o(1)} .
\tag{10}
\]
Decrease beta so 3 beta<ell a/48. Combining the two cases and decreasing a universal gamma_*>0 proves (2) with exceptional mass <=N^{-gamma_* xi}. Parameters beta,gamma_* depend only on the fixed tail and sign-transfer constants. M may be extremely large as xi varies, and the required N depends also on the bit-length constant. Since we assigned only one witness for each originally violating row, the conclusion is simultaneous over all real apices and finite-ratio bands, with no union bound over them.

## 5. Consequence for normalized log-radius spectra

Let N_j->infinity and choose rows I_j that, for every fixed rational 0<xi<=1, eventually satisfy (2) with its corresponding fixed M(xi). Such simultaneous sequences exist under the law by taking finite lists of rational xi and a diagonal restriction: each finite list has exceptional probability tending to zero. More generally this consequence applies to any sequence of rows with that property.

Choose arbitrary real apices u_j after the rows, with distance at most D_{N_j} from at least one stock site. Consider empirical probability measures
\[
 \mu_j = \frac{1}{k_j}\sum_{p\in I_j}
        \delta_{\ln(\max(\|p-u_j\|,d_{N_j}/4)/D_{N_j})/
                                                        \ln N_j}.
\tag{11}
\]
The lower clipping changes at most one label and is immaterial asymptotically. The measures have uniformly bounded support because of the polynomial stock-spread bound and the apex-distance upper bound. (For far apices with every stock label farther than D_N, all actual radii have factor <2 between them; after subtracting any common reference log distance they form a single limiting atom anyway.)

Every subsequential weak limit mu of (11) has the following property: its non-atomic part mu_na is absolutely continuous with Lebesgue density bounded by 1/beta. In particular it has no singular continuous component. Indeed take a bounded open interval J=(s,t) with width w=t-s<beta, and rational xi>w/beta. Enlarge J slightly so its width is still < beta xi and translate that interval back to the physical radial band [D_N N^{s'},D_N N^{t'}]. The unclipped J labels are covered except xi k by at most M(xi) original base-16 bins by (2), with at most one clipping discrepancy. The normalized bin intervals have length ln16/ln N->0. Restrict the captured submeasure nu_j to the enlarged interval, extracting a further subsequence of its at most M bin locations; its weak limit nu is supported on at most M points and satisfies 0<=nu<=mu. The residual measures mu_j-nu_j have mass at most xi+o(1) on the original J, so by the open-set Portmanteau inequality
\[
         \mu_{na}(J)\le(\mu-\nu)(J)\le\xi .
\]
Take rational xi down to w/beta. For intervals wider than beta the same upper bound is automatic since total mass is one. Hence mu_na(J)<=|J|/beta for every bounded open interval. Covering Lebesgue-null sets by intervals and outer regularity imply domination by beta^{-1} Lebesgue measure, equivalently the announced density bound.

The conclusion permits a mixture of atoms and a diffuse, bounded-density log-radius law. It specifically rules out a singular continuous radial spectrum as an expensive overlap-tail support mechanism, even at row-selected apices, but does not rule out all atomistic or absolutely continuous mechanisms. A uniform log-radius comb can satisfy the density bound, so it does not resolve the original C2 strong-net question. The logarithmic spread of the entire stock can be a large fixed multiple of ln N; inequality (2) cannot simply be concatenated over such a spread without accumulating a constant proportional to that multiple.


The exact companion controls use six dyadic snap meshes and 72 arbitrary rational apices, with 3,815 actual point/band memberships, 7,630 squared radial/chart inequalities, 11,445 grid-coordinate bounds, 15,260 true positive/negative sphere-power identities, 1,502 occupied chart-bin groups mapped to physical bins and 72 exact cover transfers. The tests include labels immediately on either side of base-16 boundaries, and both actual hits and misses. The separate discrete pool interface test uses 195 positive-size color pools, 114,872 selected-label count mass. These are controls of the snap and sampling interfaces, not a finite construction of an expensive law.
