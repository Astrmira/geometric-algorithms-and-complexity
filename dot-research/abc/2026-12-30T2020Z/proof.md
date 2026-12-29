# C2 seven moving equations: bare first moment via virtual precision and three scalar refinements

## 1. Result and scope

In the notation of main chapter 11, let \(m=7\) normalized orthonormal moving quadratic restrictions on \(S^3\) have pointwise residual
\[
 \delta_i=\max_{1\le j\le 7}|F_j(x_i)|,\qquad h=\sqrt{\gamma}.
\]
All queries are the original affine spherical tests separated by the actual positive margin \(\gamma\), with their spatial normals normalized, on one finite labeled stock. There is no relation between \(\gamma\) and its population \(N\).

**Theorem.** If
\[
                 \frac1N\sum_i \delta_i\le C h^3 ,
\]
then, for every absolute threshold \(k\), there is an original strong net of size
\[
                    O_C(R[1+\alpha(\max(2,R))]),\qquad R=N/k.       \tag{1}
\]
The moving restrictions, their coefficient space, and the underlying actual spherical stock are unrestricted beyond the hypotheses of the main seven-equation theorem. In particular no fixed-anchor, fixed-limit, or nondegenerate-scaffold assumption remains. This proves the previously missing upper bound for the seven-equation bare first mean at its three-halves residual exponent, assuming the main monograph's established geometric/ordered-counting lemmas. It does **not** settle the ten-equation first mean, the other C2 precision questions, or the independent C1/C3 all-threshold problems.

The new ingredient is a virtual precision between the residual scale and the actual margin. It gives the following genuinely sublinear-in-error pointwise payment:
\[
 \delta_i\le E h^3,\quad E\ge1
 \quad\Longrightarrow\quad
 \tau_k\le O\!\left(E^{7/8}(n/k)
                  [1+\alpha(\max(2,n/k))]\right).                 \tag{2}
\]
Here and below a threshold exceeding its population needs no hit, and positive real thresholds use their integer ceiling. All constants in (2) are uniform in \(E,\gamma,n,k\).

## 2. Virtual precision: use the geometric cover, not the virtual-margin net

Set
\[
 H=E^{1/8}h,\qquad \Gamma=H^2=E^{1/4}\gamma,\qquad
 K=E^{5/8},\qquad \rho=K\Gamma=E^{7/8}\gamma .
                                                                    \tag{3}
\]
Then \(K\ge1\), \(\rho\ge\Gamma\ge\gamma\), and the same original pointwise residual upper bound is
\[
                  \delta=E h^3=K H^3=\rho H.                       \tag{4}
\]
If \(\rho\) is bounded below by a fixed positive constant, the entire unit sphere is contained in one width-\(O(\rho)\) affine slab, whose original-margin payment below immediately proves (2). This also covers \(\Gamma>1\). Otherwise use the first-order geometric cover argument in main 11-seven.tex at the virtual margin \(\Gamma\), with \(H\) as its square root and \(K\) as its residual multiplier.

We extract the **bounded geometric cover before any offset bins or threshold payments**. It consists of a uniformly bounded number of the following pieces, and their bounded-format subpieces. Overlaps are assigned to disjoint label sets.

* Width-\(O(\rho)\) affine spherical slabs.
* The variable slab pieces of main 11-scales.tex, \(\lambda=\rho\|Z_j\|/|h_j(t)|\), with that chapter's fixed jet and normal bounds.
* Two terminal true stereographic models. In a uniformly bounded chart with physical key \(t\), transverse \(Y\), lift \(L=t^2+\|Y\|^2\), and bounded coefficients, they are:
\[
\begin{split}
  &\|Y\|\le\epsilon_0 H,\quad |d|\ge c_0>0,\quad P(t)\not\equiv0,\\
  &|G'|\le\epsilon_0 H^2,\qquad |G'''|\le\epsilon_0,\\
  &|A_2(t)+dt^3+P(t)\cdot Y+G(t)|
                      \le C_0 \delta+\epsilon_0 H^2\|P(t)\|,       \tag{5}
\end{split}
\]
or
\[
\begin{split}
  &\|Y\|\le\epsilon_0 H,\qquad \|P(t)\|\ge c_P |t|,\quad P\not\equiv0,\\
  &|A_2(t)+dt^3+P(t)\cdot Y|
                      \le C_0 \delta+\epsilon_0 H^2\|P(t)\|.       \tag{6}
\end{split}
\]
Here \(A_2\) is quadratic, \(P\) is an affine two-vector, \(d\) is arbitrary bounded in (6), and \(G\) is bounded-format semialgebraic \(C^3\) on its open key interval in (5). The small fixed \(\epsilon_0\) and all other constants are independent of the scales.

For clarity, the geometric cover is exactly the main compactness proof before its real partition by normal-offset bins, with the already established direct terminal replacement from `c2_seven_dominant_multiplier_no_ruled_projection/proof.md`. The following checks identify every earlier exit and the terminal substitution at the scales (3).

In main 11-scales.tex, a small affine evaluation relative to \(\rho\) gives an \(O(\rho)\) slab. The escaping point instead has separated bounded frame on \(1,t\) and its three smaller slots of scales \(u,v,w\), with \(s^2\gg\rho\ge H^2\) and \(s\gg H\). In main 11-ranks.tex, the twelve-monomial regular triple occurs if \(u\gtrsim H\), at normalized residual
\[
                         O(\delta/(uw))=O(\rho/w).
\]
The inverse estimate and its graph lemma are therefore at width-\(\rho\), not width-\(\delta/\gamma\) or any further enlarged scale. After \(u\ll H\), main 11-seven.tex's eleven-monomial alternative \(uv\gtrsim Hw\), together with \(sw\gg Hw\), similarly has normalized residual
\[
                     O(\delta/\min(sw,uv))=O(\rho/w).
\]
Its regular triple yields the same variable slab first-order piece. These are all regular-graph exits before the transverse terminal; they use exactly the parameter \(\rho\) in (3).

In the remaining transverse terminal the main argument gives \(t\asymp s\), \(y=O(u)\), \(z=O(v)\), \(u\ll H\ll s\), \(u|z|,|z|^2\ll Hs^2\), and the true unit-row residual
\[
                  F=A_2(t)+dtL+P(t)\cdot Y,\quad |F|=O(\delta).
\]
For infinitesimal \(d\) the established coefficient separation gives \(\|P(t)\|\gtrsim s\asymp |t|\), and \(|dt|\|Y\|^2\ll H^2\|P(t)\|\); this is (6). For noninfinitesimal \(d\), the same argument gives \(s^3\lesssim\|P(t)\|u\). If \(su^2=O(\delta)\), or if \(\|P(t)\|\ge K_*su^2/H^2\) with sufficiently large fixed \(K_*\), we get (5) with \(G=0\). Otherwise the original small-root correction applies, with \(G=dt f^2\) and
\[
 f=\frac{-2(A_2+dt^3)}
       {p+\operatorname{sign}(p)\sqrt{p^2-4dt(A_2+dt^3)}} ,
 \qquad P=(p,q)
\]
in the designated transverse coordinates. Indeed \(|qz|\ll s^3u/H\ll s^3\), \(|p|u\gtrsim s^3\), \(f=O(u)\), and \(f^{(j)}=O(u/s^j)\) for \(j\le3\), just as in the original main proof. Thus \(|G'|=O(u^2)\ll H^2\), \(|G'''|=O(u^2/s^2)\ll1\), and the original remainder estimate gives (5). This replacement avoids the projected ruled-line branch altogether. The terminal model inequalities and the variable-slab predicate are first order with bounded format in the main compactness argument, so the same escaping-point contradiction gives a **bounded**, scale-uniform real geometric cover with (5) and (6) among its allowed pieces.

Crucially, (3) is not claiming that the original \(\gamma\)-separated traces become \(\Gamma\)-separated. The virtual parameter is used only to extract this cover. Every net below sees the original labels and true margin.

## 3. Earlier exits: only one width factor, at the actual margin

For an ordinary physical slab of width \(O(\rho)\), round its signed normal coordinate into \(O(1+\rho/\gamma)=O(\rho/\gamma)\) bins of width below \(\gamma/2\). Orthogonally project each bin to its corresponding parallel affine three-flat. The original affine test signs are preserved, so the established linear strong nets for affine halfspaces in three dimensions apply, with the projected labels tracked back to their originals. Dividing the threshold by the bin count, or allocating it proportionally to bin occupancy, costs
\[
                        O((\rho/\gamma)n/k)
                            =O(E^{7/8} n/k).                       \tag{7}
\]
The two exits of the regular triple described above lead to the main variable slab estimate, for the same \(\rho\). Its proof first determines the definite runs and uncertain components of each normalized score from \(\lambda=\rho\|Z_j\|/|h_j|\); there are boundedly many such components. The normalized fourth-jet construction uses \(dr/\lambda^{1/4}\) in the log-key variable and places every tile in a physical slab of width \(O(\rho)\). Neither that tiling, the definite signs, nor the bound on uncertain tiles uses the eventual query margin. Pay the original stride on definite positive runs, and on each occupied uncertain tile pay the slab operation just proved, at a fixed fraction of the absolute threshold. Summing by tile populations gives exactly (7), since a still-missed query can meet only boundedly many uncertain tiles. There is no dependence on the number of tiles. The virtual margin has not been paid separately; equivalently even if one notionally split into \(K\) virtual bins and then refined them, their combined count is \(K\Gamma/\gamma=\rho/\gamma\), not another factor of \(K\) or \(H/h\).

## 4. Terminal refinement: three scalar data cuts

We may now work on one terminal model at the true margin \(\gamma=h^2\). Let \(\eta>0\) be a sufficiently small fixed constant, chosen relative to the bounded physical chart and the literal separated-score coefficient bound. We perform three data-dependent partitions. Each contributes only \(O(1+H^2/\gamma)\) groups. They are not query-dependent.

### 4.1 Preserve the true physical test scores by rounding the omitted lift scalar

The numerator of any original affine physical query has the form
\[
                    a+b t+c L+v\cdot Y .
\]
The physical chart gives bounded coefficients and a literal numerator margin bounded below by a fixed multiple of \(\gamma\) when the query spatial normal is normalized. Nontrivial tests have the bounded constant coefficient required in the main proof. Partition the scalar
\[
                       L-t^2=\|Y\|^2\in[0,\epsilon_0^2 H^2]
\]
into intervals of width \(\eta\gamma\), with representative \(r\). On one group the score
\[
                    S=(a+cr)+bt+ct^2+v\cdot Y                        \tag{8}
\]
has exactly the original signs at all labels and a signed margin at least \(c_1 h^2\), for a fixed \(c_1>0\). The omitted numerator error is at most \(C\eta\gamma\). This is a scalar score change, not projection or relocation of the actual sphere points. There are \(O(1+H^2/\gamma)\) bins. The bounded score coefficients remain uniform because \(H^2\le1\) in the nontrivial cover case.

### 4.2 Restore a margin-scale residual without dividing by a near-zero norm

Write \(F=A_2+dt^3+P(t)\cdot Y+G(t)\), with \(G=0\) in (6). On constant-many key intervals choose one dominant affine component \(p(t)\) of \(P=(p_1,p_2)\), so \(|p(t)|\ge\|P(t)\|/\sqrt2\), with a fixed choice of index and nonzero sign. The two equalities \(p_1=\pm p_2\) and their component zeros give only a bounded number of interval endpoints. The exceptional point where \(P=0\), if any, has a single key; its actual physical diameter is \(O(H)\), handled by the diameter estimate below.

For any label in an interval with \(p\ne0\), define
\[
 b_i=\operatorname{clip}\left(F_i/p(t_i),[-C_2 H^2,C_2 H^2]\right)
\]
where a sufficiently large fixed \(C_2\) is chosen to dominate \(\sqrt2\epsilon_0\). The sign of \(p\) does not matter. By (5) or (6) we have the **exact clipping estimate**
\[
                      |F_i-b_i p(t_i)|\le C_0\delta .              \tag{9}
\]
In fact, the left side is \(\max(0,|F_i|-C_2H^2|p(t_i)|)\). Binning these clipped values \(b_i\), with width \(\eta\gamma\) and representative \(b_*\), gives
\[
       |F_i-b_*p(t_i)|\le C_0\delta+\eta h^2\|P(t_i)\|.             \tag{10}
\]
Subtract the affine polynomial \(b_*p(t)\) from \(A_2\). This is why the dominant affine component, rather than \(\|P(t)\|\), is the proper denominator: the correction is a genuine affine polynomial, not a function with singular derivatives near \(P=0\). The leading cubic \(d\), multiplier \(P\), and \(G\) are unchanged. The entire interval \([-C_2 H^2,C_2H^2]\) needs \(O(1+H^2/\gamma)\) bins even if un-clipped ratios are unbounded.

### 4.3 Flatten \(G'\) on connected key intervals, not merely at labels

For (5), partition the derivative values \(G'(t)\in[-\epsilon_0 H^2,\epsilon_0 H^2]\) into intervals of width \(\eta\gamma\). The map \(G'\) has uniformly bounded semialgebraic format: its derivative graph follows by fixed-format quantifier elimination from the bounded-format \(C^3\) graph of \(G\), and in the original small-root model the formulas are fixed rational/algebraic expressions. For each scalar bin its inverse image on the original key interval is a union of a uniformly bounded number of intervals and points, by one-dimensional semialgebraic component bounds. This bound is uniform in the bin endpoints and all coefficients. Separate the connected intervals individually; include endpoint keys by consistent half-open conventions (or singleton pieces), and use the \(C^3\) continuity on the original interval. On each connected interval choose the bin representative \(g_*\) and set
\[
                  \widetilde G(t)=G(t)-g_*t,\qquad
                  \widetilde A_2(t)=A_2(t)-b_*p(t)+g_*t .
\]
Then
\[
 |\widetilde G'|\le\eta h^2,\qquad
 |\widetilde G'''|=|G'''|\le\epsilon_0                              \tag{11}
\]
on the **entire** interval, including the span of any five labels or guard replacements within it. The value-bin partition alone would not suffice without the connected-interval separation: two keys in the same derivative bin can surround a key violating that bin. The replay includes this exact nonmonotone control. In (6) this third partition is simply omitted and \(\widetilde G=0\).

Intersect the three above partitions and assign endpoints disjointly. No marked alternation, test color, guard or repair will be used across different final groups. There are
\[
                           O((1+H^2/\gamma)^3)=O(E^{3/4})           \tag{12}
\]
groups, plus only boundedly many special-key cases. On each ordinary final group, the literal original sign scores have the form (8), with margin \(c_1 h^2\), and the corrected row is
\[
 |\widetilde A_2+dt^3+P\cdot Y+\widetilde G|
                       \le C_0 E h^3+\eta h^2\|P\|.               \tag{13}
\]
The key derivative bounds (11) are at the actual margin; the cubic coefficient \(d\) and multiplier condition in (6) have not changed. The only surviving relaxed parameter is \(\|Y\|\le\epsilon_0 H\).

## 5. Original-margin ordered counting on each refined terminal group

Use the coarsened key tiles of length \(\ell=K_g E h\) with sufficiently large fixed \(K_g\), half-open and split into the two parities. Distinct tiles on one parity have key separation at least \(\ell\). Since \(H\le Eh\) and the physical chart is uniformly Lipschitz, each occupied coarse tile has true physical chord diameter \(O(Eh)\). The main paired-projection diameter-net estimate consequently gives original-margin local payment
\[
                            O((1+\ln E)n_T/k')                     \tag{14}
\]
at every local threshold \(k'\), on actual labels or copies. Special single-key groups of diameter \(O(H)\) have the same payment. If \(\ell\) covers the whole key interval, the diameter estimate proves the terminal payment immediately.

We recall why the coarsened corrected-cubic and dominant-multiplier proofs apply even though \(\|Y\|\) here need not be \(O(h)\). Their earlier small-\(Y\) hypotheses had only two uses: dropping \(\|Y\|^2\) in original score signs, and bounding actual tile diameters. Sections 4.1 and (14) have respectively recovered these two properties. The row residual (13) and derivative (11) are exactly at the required scales.

For completeness take the main ordered coloring and marked intervals on this one final group. Perturb finite score witnesses by arbitrarily small coefficient perturbations so an alleged pair has nonparallel transverse test vectors; true finite signed margins survive. Use the two determinant-sign colors and guard trims of main 11-seven.tex, separately on each parity. For an alleged five-private-mark sequence on distinct tiles, with any endpoint guard substitutions from that proof, express
\[
 P=R_i v_i+R_jv_j,\quad M=|R_i|+|R_j|,\quad
 V=-R_i S_i-R_jS_j,\quad
 D=\widetilde A_2+dt^3-\sum_{l=i,j}R_l(a_l+b_lt+c_lt^2).
\]
The \(R_l\) are affine, the last \(a_l\) include their lift-bin constants, and \(D\) is a true cubic. The original determinant-color and guard argument gives alternating signs of \(V\), with \(|V|\ge c_1 h^2 M\), \(M>0\), on nodes separated by at least \(\ell\). By (13),
\[
                     |D+\widetilde G-V|
                            \le C_0 E h^3+C_3\eta h^2 M.           \tag{15}
\]

For (5) put \(U=|R_i'|+|R_j'|\). If \(U<\theta\), a fixed sufficiently small threshold, the bounded coefficient estimate implies \(|[t^3]D-d|\le c_0/4\). With small \(\epsilon_0\), the signed third derivative of \(D+\widetilde G\) has fixed positive magnitude. Of the two consecutive four-node windows choose the one whose third divided-difference weight signs, multiplied by \(\operatorname{sign}(d)\), oppose the alternating \(V\)-signs. Absorb the \(\eta h^2M\) error in (15) into these signed terms. The surviving positive third difference is at most \(4 C_0 E h^3/\ell^3\), smaller than its fixed lower bound for large fixed \(K_g\). Contradiction.

For \(U\ge\theta\), project a root of an affine \(R_l\) of slope magnitude at least \(\theta/2\) onto the closed key span, obtaining \(t_0\). By (11), valid on that entire span,
\[
 |\widetilde G(t)-\widetilde G(t_0)|
                     \le (2\eta/\theta)h^2|R_l(t)|.
\]
Replace \(\widetilde G\) by this constant and absorb the extra error in (15). The fourth divided difference of the resulting true cubic is zero. With absolute fourth-difference weights \(w_j\), sum \(W=\sum w_j\), aligned alternating signs and (15) imply \(\sum w_j M(t_j)\le C_4 E h W\). At every node except a minimizer \(t_*\) of \(M\), affinity gives \(2M(t_j)\ge U|t_j-t_*|\ge U\ell\). Each individual weight is at most \(W/2\) since the signed weights sum to zero. Therefore \(\sum w_jM(t_j)\ge U\ell W/4\), contradicting the upper bound for large fixed \(K_g\).

For (6), first split off keys \(|t|\le K_0 Eh\): their true physical diameter \(O(Eh)\) gives (14) for this stock. In the remaining actual stock every label, including guards, has \(\|P(t)\|\ge c_P K_0 Eh\), so \(M\ge c_2 K_0 Eh\) by bounded transverse test vectors. Here \(\widetilde G=0\); (15) and the fourth divided difference directly give \(\sum w_j M\le C_4 Eh W\), contradicting this pointwise lower bound for sufficiently large fixed \(K_0\). There is no lower bound on the cubic coefficient in this branch and no need for a slope split.

The original ordered counting lemma (main 11-seven.tex, with guards/ends in 05-bucket.tex) thus applies. With local tile-net cost multiplier \(B=O(1+\ln E)\) as in (14), the established cost variant gives
\[
                    O((1+\ln E)(n_j/k_j)
                                      [1+\alpha(\max(2,n_j/k_j))]).
                                                                    \tag{16}
\]
The proof of this variant is in `c2_seven_corrected_cubic_coarse_tiles_mean1/proof.md`: all tile payments increase by \(B\), but the post-payment per-tile thresholds, pair-count contradictions, guard strides, separated-intersection conditions, and outer and inner recursion ratios are unchanged. The repair recurrence is thus multiplied by only the common \(B\). Here independently applying the original counting lemma to each refined group avoids any mixing across its derivative interval, lift bin, or residual bin.

## 6. Uniform pointwise cost and bare first moment

Across the \(P=O(E^{3/4})\) final groups of one terminal piece, let \(n_j\) denote each group's population, and allocate thresholds \(k_j=k n_j/n\). Each nonempty group now has exactly the same fractional inverse threshold \(n_j/k_j=n/k\), rather than \(P n/k\); if \(k_j<1\), taking all labels is still bounded by (16). Any original trace of size at least \(k\) must meet at least one of these local thresholds. Summing (16) gives
\[
                  O(E^{3/4}(1+\ln E) (n/k)[1+\alpha(\max(2,n/k))]).
\]
Since \(E^{3/4}(1+\ln E)=O(E^{7/8})\) for \(E\ge1\), this and (7), on the uniformly bounded cover (again allocating thresholds by population), prove (2). There is no double paying the virtual margin, no extra inverse-Ackermann factor from the number of data bins, and no loss due to overlaps because the label groups are disjoint.

For variable errors, put \(e_i=\max(1,\delta_i/h^3)\). The hypothesis gives \(N^{-1}\sum e_i\le C+1\). Partition the stock into dyadic error layers with upper errors \(E_j=2^j\) (with the constant-error layer first), masses \(p_j=n_j/N\), so \(\sum_j p_j E_j=O(C+1)\). Set
\[
 B_j=E_j^{7/8},\quad S=\sum_j\sqrt{p_j B_j},\qquad
                  k_j=k\,\sqrt{p_j B_j}/S .
\]
Empty layers are skipped. Weighted Cauchy--Schwarz yields
\[
            S^2\le\left(\sum_j p_jE_j\right)
                         \left(\sum_j E_j^{-1/8}\right)=O(C+1).
\]
The local inverse fractions \(n_j/k_j=R S\sqrt{p_j/B_j}\) are \(O_C(R)\), and the sum of the local payment factors \(B_j n_j/k_j=R S^2\). Therefore (2) on each layer, with no payment for a layer whose threshold exceeds its population, proves (1) and hits every original heavy trace. This is the essential improvement over the former linear \(E\) pointwise budget and its harmonic allocation loss.

**Optional stronger range of moments.** The same proof with \(H=E^a h\), any fixed \(0<a<1/3\), gives \(B(E)=O(E^{1-a}+E^{6a}(1+\ln E))\) (ordinary slab width \(E^{1-a}\gamma\), three terminal bins each \(E^{2a}\)). For any fixed \(q>6/7\) choose \(a\) with \(\max(0,1-q)<a<\min(1/3,q/6)\). Then \(\sum_j B(E_j)/E_j^q<\infty\), and the same allocation proves (1) from a bounded \(q\)-mean of \(e_i\). No endpoint \(q\le6/7\) is claimed here.

## 7. Independent exact controls

The replay uses actual rational unit-sphere sites via stereographic coordinates, not arbitrary lifted points. At \(E=2^{96},2^{128}\) it checks the exact identities (3)-(4), four terminal banks (both the dominant-multiplier and nonzero-cubic/corrected-derivative models), and two independent variable-slab banks with actual graph \(y=t^3,z=t^4,L=t^2+t^6+t^8\).

The terminal control checks the literal row clipping identity, restored original-margin-size residual, derivative flattening over each final connected interval's full key span, original score margin and signs before and after the \(L-t^2\) bin, actual tile diameter, and cases where the virtual lift/correction is much larger than the true margin. It also verifies that merely binning two equal endpoint derivatives of a nonmonotone derivative function is not enough: the midpoint leaves that bin, necessitating the connected-interval split. These are geometric model controls, not claims that every synthetic stock comes from seven orthonormal quadrics; the general reduction is the analytic main compactness argument in §2.

The variable slab control computes the true inverse fourth-jet row of \((1,t,t^2+t^6+t^8,t^3,t^4)\) in rational arithmetic, verifies the first four exact vanishing log jets and fourth normalization, tests the actual \(\rho\)-slab width on perturbed physical points, rounds its real physical affine normal offsets at the original \(\gamma\), and checks exact projected-flat equalities and preservation of original true separated score signs. Finally, 24 exact dyadic error layers give an independent finite Cauchy allocation control.

Dependencies: main `paper/geometric-transversals/chapters/11-uniform.tex`, `11-scales.tex`, `11-ranks.tex`, `11-seven.tex` (in particular its bounded cover, ordered counting lemma, twelve/eleven monomial exits and transverse correction), `05-bucket.tex` guards/ends; previously frozen `c2_seven_corrected_cubic_coarse_tiles_mean1` and `c2_seven_dominant_multiplier_no_ruled_projection`. The present theorem is a genuinely new combination: using a virtual margin \(\Gamma\) only at the extraction stage, independently restoring the actual signs/row/derivative at the terminal through three scalar data cuts, and aggregating the sublinear-in-error cost.
