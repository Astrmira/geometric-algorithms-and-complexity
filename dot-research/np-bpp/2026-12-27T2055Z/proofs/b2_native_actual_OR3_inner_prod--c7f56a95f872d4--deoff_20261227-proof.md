# Actual clause inner-product witness chart: corrected global uniform-fiber obstruction and nonzero-covector retargeting
2026-12-27 | B4 | Pure mathematics | Alternative exact semantic chart, uniform-law boundary, scoped nonuniform improvement

This is a distinct exact quadratic SAT chart from the odd-selector representation. Instead of three product conditions per clause it uses ONE bilinear inner-product witness equation with three free witness bits. This chart admits genuinely mixed common isotropic spaces and can increase the probability of hitting an INDIVIDUAL true target. However a precise expectation/multiplicity argument corrects that apparent gain: for ANY common isotropic S, the global uniform affine-fiber hit probability still cannot exceed uniform original truth-word guessing. The two charts reach this limit by different mechanisms. The new chart does admit a target-free NONUNIFORM local witness law excluding provably useless zero covectors, with an exact rank-one backdoor acquisition and a strict positive comparison in that scoped case. No generic source approximation or NP inclusion claim.

## 1. One actual inner-product equation per original clause

For a proper OR3 source on n actual truth variables x with m actual clauses, let \(\ell_r(x)\in\mathbb F_2^3\) be the vector of its three actual signed literal truths. Introduce three independent Boolean witness bits \(w_r\in\mathbb F_2^3\) for that clause and impose exactly
\[
 \ell_r(x)\cdot w_r=1\quad\text{over GF2}.
\]
This is one actual degree-at-most-two polynomial equation. It is satisfiable in w_r if and only if \(\ell_r(x)\ne0\), precisely the original physical clause truth condition. For every fixed satisfying x each clause gives a nonzero linear equation on its own independent three witness bits, so its witness affine space has dimension two and all m witness equations are independent (disjoint actual witness coordinate groups). Thus the full exact quadratic chart with ambient dimension \(n+3m\) projects to the original SAT predicate and has exactly \(2^{2m}\) witness extensions for every satisfying original truth word. No arbitrary source chart recognition is assumed; this is a direct exact representation.

The actual polars of the m equations are
\[
 B_r((x,w),(x',w'))=\pi_r(x)\cdot w_r'
      +\pi_r(x')\cdot w_r ,
\]
where \(\pi_r\) extracts the original truth tangent coordinates of that proper clause in its actual literal order. Signs affect the actual affine equation but not the polar. All m polynomial equations are independent in coefficient span (each actual clause's witness bits are distinct and each is paired with its distinct original truth variable).

## 2. Isotropic projection tradeoff, exact attainable dimensions

Let S be ANY common isotropic space of this actual bilinear system. Let T be its projection onto the original truth tangent, \(q=\dim T\), and \(K=S\cap\mathbb F_2^{3m}_{\rm witness}\) its pure witness kernel, \(k=\dim K\), so \(\dim S=q+k\). Put
\[
 H_r=\pi_r(T)\subseteq\mathbb F_2^3,\quad h_r=\dim H_r,\qquad
 K_T=\bigoplus_r H_r^\perp .
\]
These are actual mechanically computable spaces for the chosen T.

Every pure witness vector in K must be locally orthogonal to H_r for every r, by pairing it under the actual polar with arbitrary truth projections in T. Thus \(K\subseteq K_T\), and
\[
 \dim S\le q+3m-\sum_r h_r.
\]
Conversely for ANY T the direct sum \(S_0=T\oplus K_T\) is genuinely common isotropic, since the truth-truth and witness-witness polar terms vanish and the local cross pairing is zero by construction. It attains the upper bound. Hence for a fixed truth projection the stated dimension is exact.

In a proper exact5 source, \(\sum_r h_r\ge5q\). A self-contained entropy proof: take a uniform point of T; its actual binary truth entropy is q and its rth clause projection entropy equals rank h_r. Order all original coordinates. The chain rule expresses q as the sum of each coordinate entropy conditioned on all earlier coordinates. Within a clause, its own ordered projection entropy sums the entropies conditioned only on earlier coordinates of that clause, which are at least their globally conditioned values. Sum over clauses; every actual variable is counted five times. This proves the rank inequality (the argument is also the elementary linear case of Shearer's inequality). Consequently
\[
 \dim S\le3m-4q
\]
for exact5, with unique maximum 3m attained by the pure witness tangent q=0. But smaller mixed spaces are genuinely possible and have a less separable local symplectic geometry than the odd-selector wedge constraints. The probability result below applies to ALL these spaces, not just the maximum.

## 3. Exact individual truth-target hit probability

Fix an actual original satisfying word x*. Its affine witness extension family has tangent
\[
 K_x=\bigoplus_r\ell_r(x^*)^\perp,\qquad \dim K_x=2m.
\]
The uniform affine-fiber sampler chooses uniformly one of all \(2^{n+3m-q-k}\) distinct cosets of S in the full truth/witness ambient. The image of this fixed x*'s affine witness family in the S quotient has exactly \(2^{2m-\dim(K\cap K_x)}\) distinct cosets. Therefore the exact probability of hitting this PARTICULAR x* is
\[
 p_x=2^{-n+q-m+\rho_x},\qquad
 \rho_x=k-\dim(K\cap K_x)
       =\operatorname{rank}(\mathcal L_x|_K),
\]
where \(\mathcal L_x(w)=(\ell_r(x^*)\cdot w_r)_r\) is the genuine witness-linear map.

Because K⊂K_T, the rank \(\rho_x\) is at most \(\operatorname{rank}(\mathcal L_x|_{K_T})\). The latter has one independent nonzero output row for exactly those clauses where \(\ell_r(x^*)\notin H_r\), and zero otherwise (the direct witness blocks are independent). Define
\[
 k_x(T)=|\{r:\ell_r(x^*)\in H_r\}|.
\]
Then
\[
 p_x\le2^{-n+q-k_x(T)},
\]
with EQUALITY for the canonical direct-sum S_0=T⊕K_T.

Unlike the odd-selector chart, this bound may genuinely exceed \(2^{-n}\) for an individual target. For example a single proper positive OR3 clause on x1,x2,x3, take T=span of first two coordinate axes. For target (0,0,1) its literal vector is outside H, so q=2,k_x=0 and the canonical fiber hit probability is 1/2, rather than pure-witness 1/8. But there are several other satisfying truth words in the same fibers. This is why an individual-target calculation cannot be read as a global success increase.

One useful exact5 bound on individual hit is \(q-k_x(T)\le2n/3\): every resolved clause with \(\ell_r\notin H_r\) has h_r<=2, while every other has h_r<=3. Thus \(5q\le\sum h_r\le 2m+k_x\), giving \(q-k_x\le2m/5=2n/3\). In particular uniform hit probability of a fixed true word is at most \(2^{-n/3}\) on this source class regardless of S, though this is weaker than the global multiplicity bound next.

## 4. CORRECTED GLOBAL uniform hit: no improvement for ANY common isotropic S

The apparent per-target boost can be completely canceled by the multiplicity of true truth words in one feasible affine fiber. Here this gives a stronger global bound, not merely a sum over individual p_x.

Fix an actual truth coset C of T. The ambient quotient by S maps to the original truth quotient by T, and all truth cosets correspond to the same number \(2^{3m-k}\) of actual S-fibers. Thus uniform ambient fiber sampling first gives a uniform truth coset C, and conditional on C a uniform choice among those witness-phase fibers.

For every truth word x in C (valid or invalid), the linear evaluation \(\mathcal L_x|_K\) is IDENTICAL: its change is the rowwise pairing of \(\pi_r(x'-x)\in H_r\) with pure witness components of K, annihilated by the definition of K_T. Let its common rank be \(\rho_C\). For every actual satisfying truth word x in this coset, the preceding exact individual count, now conditional on C, gives
\[
 \Pr[\text{sampled fiber contains an extension of x}\mid C]
 =2^{-m+\rho_C}.
\]
Non-satisfying truth words have no extensions.

Let \(N_C=|\mathcal T\cap C|\), where \(\mathcal T\) is the genuine set of original satisfying truth words. For a sampled actual fiber, let Z count its DISTINCT satisfying truth-word projections (not the number of witness extensions or the number of linear equation solutions). By linearity of expectation and the exact individual hit formula,
\[
 \mathbb E[Z\mid C]=N_C\,2^{-m+\rho_C}.
\]
Here no independence of target events is assumed.

On the other hand the actual m quadratic equations restrict to an affine linear system on S by isotropy. If this affine system is consistent, write R for the rank of its actual linear part on S, so R<=m. Its solution set has tangent dimension \(q+k-R\); the part of its tangent in the pure witness kernel K has dimension \(k-\rho_C\), because the restriction of its linear part to K is exactly \(\mathcal L_x|_K\) for some (hence every) truth word of C. Therefore the projection of the solution affine space onto the original truth tangent has dimension
\[
 (q+k-R)-(k-\rho_C)=q-R+\rho_C
 \ge q-m+\rho_C.
\]
All these projected words are genuinely satisfying original words (by the exact clause-witness semantics), and if the fiber is feasible there is at least one. Consequently on Z>0,
\[
 Z\ge 2^{\max(0,q-m+\rho_C)} .
\]
Divide the expected true-word count by this minimum nonzero multiplicity:
\[
 \begin{split}
 \Pr[Z>0\mid C]
 &\le N_C\,2^{-m+\rho_C-\max(0,q-m+\rho_C)}\\
 &\le N_C/2^q .
 \end{split}
\]
The last inequality holds both when q>=m−rho and when q<m−rho. Thus averaging over the uniformly chosen \(2^{n-q}\) truth cosets,
\[
 \boxed{\ \Pr[\text{uniform actual affine fiber is consistent}]
        \le |\mathcal T|/2^n.\ }
\]
The pure witness tangent (T=0) attains equality because its cosets have single fixed truth words, with all witness choices, and are feasible precisely for original satisfying words.

This theorem applies to ANY common isotropic S of this actual representation (indeed no bounded-occurrence or signed-balance assumption is needed for this global bound). It includes exact consistency even on rank-deficient fibers and even if the inside-fiber solver is computationally perfect. No union addition of overlapping truth-hit events is used; their unavoidable affine truth multiplicity is the key. It corrects the misleading inference from the per-target boost example in Section 3.

### More general representation principle

The same counting proof works for any verified quadratic actual truth/witness chart with M equations, affine in the witness variables for every fixed truth word, whose linear witness coefficient matrix has full row rank M at every original valid truth word. The chart's actual P(x,w) may also include pure quadratic truth terms; it must have no nonlinear dependence on w after fixing truth. For an isotropic S, pure witness K annihilates the change of the linear witness matrix under truth projection T by polarization, so its restriction rank rho is constant on each truth coset. A valid fixed truth word has witness solution affine dimension \(\dim w-M\), giving conditional individual hit \(2^{-M+\rho}\). The affine system restricted to S has rank <=M, giving the same projection minimum multiplicity. Therefore the global uniform-fiber no-improvement bound holds for such full-row-rank witness charts. It is not asserted for all nonlinear representations with variable or deficient witness rank (the earlier odd-selector chart required a separate occurrence argument).

A nonuniform fiber law, targeted coset selection, a genuinely different semantic chart, or a direct solver is outside this uniform probability bound. No source complexity lower bound follows.

## 5. Actual nonuniform retargeting by deleting provably useless local covectors

The uniform argument does not forbid constructing a better fiber sampling law. There is a useful explicit target-free law on the canonical direct-sum \(S_0=T\oplus K_T\), distinctive from the odd-selector constraints.

Choose an actual truth coset \(C=x_0+T\) uniformly or by a supplied true policy. Local literal vectors on it range over \(\ell_r(x_0)+H_r\). For a clause where \(\ell_r(x_0)\notin H_r\), all those literal vectors are nonzero. Such a clause is already guaranteed satisfied throughout C; moreover \(\ell_r(x_0)\) has a nonzero pairing with some free witness direction in \(H_r^\perp\). Thus any fixed choice of witness quotient representative in that clause can be completed by its free K_T witness after the truth point is chosen. We can treat it as resolved, with no constraint on truth directions.

For a clause where \(\ell_r(x_0)\in H_r\), the free local witnesses \(H_r^\perp\) have zero dot product with every possible literal vector in C. If h_r=0, the literal vector is identically zero throughout C, so reject that whole truth coset (no original target there). Otherwise the witness quotient is the actual dual \(H_r^*\) through the dot product. The ZERO covector is provably useless for the requirement dot=1. Choose instead any NONZERO dual covector \(\lambda_r\), e.g. independently uniformly among its \(2^{h_r}-1\) choices. In this unresolved clause the remaining truth condition is exactly the actual affine linear equation
\[
 \lambda_r(\ell_r(x_0+t))=1
\]
on t∈T. Solve the total actual linear system by Gaussian. If feasible, every unresolved clause has a chosen nonzero truth literal vector, and every resolved clause already did; ordinary actual witness backfill is exact. The nonzero covectors have real lifts as actual witness bits (solve the pairing map), not an arbitrary extension-field assignment. No hidden target is used to classify resolved clauses or choose admissible covectors.

For a fixed actual satisfying word x, its truth coset is selected with probability \(2^{q-n}\) under the uniform truth-coset law. Its unresolved row set is exactly those r with \(\ell_r(x)\in H_r\), independent of which representative of C was chosen. For each such row \(\ell_r(x)\) is a nonzero vector in H_r, so exactly \(2^{h_r-1}\) of the nonzero dual covectors give value one. With independent nonzero covectors the exact probability that this particular x survives the acquired true linear equations is therefore
\[
 2^{q-n}\prod_{r:\ell_r(x)\in H_r}
       \frac{2^{h_r-1}}{2^{h_r}-1}.
\]
The actual solver may also succeed with other truth words in the same coset. This is a different nonuniform S-fiber law; the previous uniform multiplicity theorem is not used to claim this probability small or large in general.

Even here, for exact5 every h_r<=3, and rank-three rows are necessarily unresolved. Let k_3 count rank-three rows; the entropy rank sum gives \(5q\le 2m+k_3\). Each rank-three unresolved probability factor is 4/7, each other unresolved factor <=1. Therefore the per-target exponent is bounded by
\[
 -n+q-k_3\log_2(7/4)
 \le -n+2m/5+k_3(1/5-\log_2(7/4))\le -n/3.
\]
This is merely an upper bound on this one chosen independent-covector law's individual-target survival probability, not a bound on arbitrary target acquisition or on its global success when many solutions exist.

## 6. Exact rank-one local projection case and an honest strict nonuniform gain

If every actual local H_r has rank at most one, each unresolved nonzero dual is UNIQUE and every nonzero local literal vector satisfies it. Thus the constructed actual affine truth equations exactly characterize satisfiability on that chosen truth coset (after rejecting an unresolved zero-dimensional clause). No random witness guessing remains. This is a genuine simple sufficient chart-solving case.

However the maximum possible dimension q of any T with all local projections rank<=1 has a familiar exact characterization: it equals the independence number of the actual source co-row graph. To see the upper bound, choose q distinct original coordinate covectors restricting to a basis of T* (they span its dual since T is a subspace of the original truth coordinate space). If any two of these independent readouts co-occurred in a proper clause, that clause's local projection would have rank at least two. So their actual variable set is independent in the co-row graph. Conversely for any such independent set, its coordinate truth tangent span has at most one free coordinate on each actual clause, hence all local ranks <=1, and dimension equal to the set size. This is an exact description, not a new general algorithm for acquiring maximum independence. A bounded-occurrence co-row graph admits the elementary greedy independent-set bound n/(2d+1), but that only yields the familiar partial-truth backdoor search, not quasipolynomial. For this coordinate choice the resulting per-coset equations are exactly the usual unit constraints after fixing all other actual truth bits.

Strict GLOBAL gain for the nonuniform law is easy and genuine, unlike the uniform-law case: for a single actual positive OR3 clause, choose T the single first-coordinate direction. Every truth coset admits some satisfying choice of that bit; the nonzero-dual law solves it exactly, probability one, whereas uniform original truth guessing succeeds with probability 7/8 and uniform affine-fiber sampling can never exceed 7/8. This is an elementary actual source example, not a hardness case.

More generally in any satisfiable balanced exact5 proper OR3 source, every satisfying word has some row with exactly one true literal. Otherwise all rows would have at least two true positions and total true incidences >=2m=10n/3, but each original variable makes at most three of its five balanced-sign incidences true, giving at most 3n, contradiction. For the unique true variable v of such a row, flipping that one bit makes the row false. If T is its singleton coordinate line, every truth coset of T is a pair of words and local ranks are <=1, so the nonzero-dual law succeeds precisely on pairs containing at least one genuine satisfying truth word. Its success probability is at least uniform truth guessing, and is strictly larger for the v above because its pair has exactly one satisfying truth word. The algorithm need not be supplied which v: try actual singleton directions or choose uniformly among them, with a strictly improved average because no v worsens the probability and some improves it. Again this is the familiar effect of solving one free actual bit exactly, not a new universal source solver or meaningful generic inverse-polynomial bound.

The new semantic chart thus exposes a clear nonuniform retargeting direction while showing why simply changing to this quadratic representation and choosing any isotropic space under a uniform fiber law cannot supply a general improved SAT algorithm. Further meaningful progress needs actual acquisition of larger, correlated truth subspaces/cosets or a stronger nonlinear witness law. No generic low-rank parity witness system is asserted.

## Scope

The alternative inner-product clause witness chart is exact for every proper OR3 source, with precisely counted true witness affine spaces. Its uniform fiber success theorem is global over every common isotropic space and relies on the multiplicity of true projections, not a false union of individual target-hit events. The nonuniform witness law uses real resolved clauses and actual nonzero quotient covectors, with specified rank-one favorable case and elementary strict gain, not a claim of generic improvement at useful scale. It does not impose high girth or assume source expansion from native B2. No universal fixed-gap solver, NP inclusion or hardness lower bound is claimed.
