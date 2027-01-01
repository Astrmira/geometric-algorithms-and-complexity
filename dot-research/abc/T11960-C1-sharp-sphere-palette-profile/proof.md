# C1: exact leading radius-palette profile on a fixed center sphere, via stable three-dimensional conflict tetrahedra

This establishes a sharp quantitative extension of 178's order-only palette theorem and 208's new shared-start physical palette lower. The new upper is not a direct count of shallow traces using a global relative sample; instead an empty sample query lies wholly inside one cell of a stable convex conflict tetrahedralization in 3D query-parameter space. Every actual hit of that query belongs to the **same** conflict list, allowing the full leading Bernoulli exponent with no 1/3 loss. This applies to arbitrary families of affine inequalities in three query variables, not just the geometric sphere application.

## 1. Results and exact quantifiers

Let a fixed center sphere in R³ of radius \(\rho>0\) be given, and let U be any fixed nonempty relatively open patch of that sphere. Let J be any fixed nonempty open interval of positive actual ball radii; J may be below, above, or cross \(\rho\). For N distinct physical data points, threshold integer \(1≤k≤N\), \(R=N/k\), and integer palette budget \(M≥1\), define W(N,k,M) to be the supremum over these stocks and over choices of at most M positive radii in J of the minimum strong k-net for the genuine balls with centers in U and radii in the palette. Then as \(\min(R,M)\to\infty\), with **no other restriction** on relative growth,
\[
 \boxed{\quad W(N,k,M)
     =(1+o(1))\,N\left(1-\exp\left[-\frac{\min\{\ln R,\ln M\}}{k}\right]\right).\quad}   \tag{1}
\]
In particular this is sharp for M growing arbitrarily slowly, polynomially, or faster than R. At M=R^{α+o(1)}, fixed α>0, the coefficient inside the exponent is \(\min\{α,1\}\), and the same number is the high-threshold leading coefficient relative to \(R\ln R\). For M bounded, the previous Θ(R min{k,1+ln M}) order theorem remains; (1) is not a claim of leading coefficients when M is bounded.

This is a **finite-stock pointwise extremal** statement, not one fixed iid law or one same-stock all-threshold claim. Packet208's fixed-law palette exponent refinement and packets206–207's fixed-law conclusions remain separate. The lower proof of (1) works on **every** nonflat C² center patch and every open positive radius band, not merely spheres. The upper additionally uses the sphere's affine query equation. No arbitrary curved-surface upper is inferred.

Independent abstract upper theorem: take M families of ranges on the same N labels. In family j, label i belongs to the range at query parameter \(c∈\mathbb R^3\) exactly when a specified affine form \(A_{ji}(c)>0\) (or weak inequality, with the analogous perturbation), with any subset of allowed queries. Then for M→∞ and \(1≤k≤N\),
\[
         \tau \le (1+o(1))N\left(1-e^{-\ln M/k}\right),            \tag{2}
\]
uniformly in the affine banks, provided N→∞ (the degenerate small cases trivially use the entire stock). The proof gives an explicit choice of exponent \(b=\ln M+16\ln(2+\ln M)+O(1)\) and an additive expected repair bound. No bound by the unrestricted R³ ball profile is asserted for the general union model.

## 2. Finite strictification and affine conflict interpretation

Fix one family and choose one witness parameter for every distinct label trace that it induces (finitely many, at most 2^N). For open tests \(A_i(c)>0\), subtract a uniformly tiny constant from each form so every excluded label has strictly negative value at its selected witness and every included label retains positive value. For closed tests add such a constant instead. Perturb all coefficients further generically and sufficiently little to preserve **every** one of these strict witness signs. Thus the entire original trace family is contained in the virtual affine trace family. This is used only to upper-bound nets; selected labels are still original labels, and no virtual physical witness is claimed. Do this independently for each of the M families. The net samples the same underlying original labels across all families.

For each family choose a fixed full-dimensional bounding tetrahedron D₀ whose interior contains all its chosen witnesses. We may and do perturb variable planes into general position relative to its four fixed boundary planes: any at most three boundary normals are independent, no four planes have a common point, no coinciding planes, and no zero intercept for the virtual variable affine forms. The conditions remove finitely many proper algebraic sets in the independently perturbable variable coefficients, since the fixed tetrahedron already has the corresponding property. Arbitrary redundant or formerly constant inequalities present no problem after strictification and a small generic perturbation of their coefficients. Every sample-only negative intersection
\[
              K_S=D₀\cap\bigcap_{i\in S}\{c:A_i(c)≤0\}
\]
is a bounded convex polytope, possibly empty. If nonempty it has full dimension: at any feasible point at most three active planes have independent normals, so there exists a direction strictly reducing all their affine inequalities, including bounds, and then a sufficiently small move also preserves all currently strict inequalities. Thus every nonempty \(K_S\) is simple (exactly three active independent planes incident to a vertex). Map each potential vertex to its incident three plane labels; fixed tetrahedron planes are always available and need not be sampled.

Every witness query whose range misses S is a point of \(K_S\). The label i belongs to the missed range iff its negative constraint is violated at that point. In particular this is a convex feasibility problem in **three query variables**, even if the original geometry of labels was higher-dimensional.

## 3. A stable canonical conflict tetrahedralization

Choose a linear functional \(\ell\) distinct on every pair of distinct possible vertices of the full finite plane arrangement inside D₀. Such a generic choice exists since the set is finite. For every nonempty \(K_S\) let \(v_0\) be its unique minimum-\(\ell\) vertex. On each polygonal facet F not containing \(v_0\), choose its unique minimum-\(\ell\) vertex \(v_F\), and triangulate F by the fan from \(v_F\): triangles are \((v_F,u,w)\) where uw is an edge of F not incident with \(v_F\). Cone each such triangle from \(v_0\) to obtain a true nondegenerate tetrahedron T. These tetrahedra cover \(K_S\) with disjoint interiors (standard convex radial coning from a vertex; facets through v₀ contribute only boundary faces). By the planar graph formula for a convex 3-polytope, its number of vertices and edges is linear in its number of facets, which is at most |S|+4. The sum of polygon vertices over facets is twice the edge count, so the number of produced tetrahedra is O(|S|+1). This includes the sample S empty, where the fixed tetrahedron itself gives one cell.

For any possible tetrahedron T appearing in such a decomposition for some subset S, keep its roles \(v_0,v_F,u,w\) (edge endpoints unordered), and define two label sets independent of S:
- \(D(T)\): union of the variable labels of all active planes at its four vertices in that appearing sample. General position makes these active planes exactly the unique three arrangement planes through each vertex, so this set is well-defined by the geometric tetrahedron and \(|D(T)|≤12\). Fixed outer planes are omitted.
- \(C(T)=\{i:\max_{c∈T} A_i(c)>0\}\). An affine form attains its maximum at one of the four vertices, so this is a finite, exact set and consists of every label that can be selected at some point of T.

The key **exact** appearance criterion is
\[
         T\text{ appears for }S
          \quad\Longleftrightarrow\quad
                 D(T)\subset S,\qquad C(T)\cap S=\varnothing .    \tag{3}
\]
Here the universe of potential T is the finite union of all decompositions over all S; it is not assumed to contain arbitrary tetrahedra. If T appears, all its vertices remain in \(K_S\), so all defining planes are present and no conflict constraint is present. Conversely suppose the right side holds, and write \(K=K_S\). Then every point of T is feasible, because all sample inequalities are nonpositive on its vertices. The four vertices have their original three independent incident planes present, hence are still vertices with their exact old incident sets.

We justify the canonical root and adjacency, rather than merely existence of these vertices. At the original \(v_0\), the three active inequalities define its local cone. If the intersection of just those three halfspaces and fixed constraints contained another point \(x\) with \(\ell(x)≤\ell(v_0)\), a sufficiently short nonzero segment from \(v_0\) toward x would be feasible in the original polytope: all active inequalities are preserved along the segment while every inactive one was originally strict. This contradicts uniqueness of the original minimum over the original polytope. Thus the original active halfspaces alone already certify the unique \(\ell\)-minimum at v₀. Since these constraints remain and v₀ is feasible in K, it is still the same canonical root. The identical argument with the old facet plane included as an equality shows that the active constraints at \(v_F\) already certify its unique minimum on that plane among the new feasible points, so \(v_F\) is still the canonical minimum on the new facet F. This plane remains an actual facet: it contains the nondegenerate triangle \((v_F,u,w)\), with K full-dimensional and on its negative side. It still excludes v₀ by the old strict sign.

The edge uw of the old facet lies on two shared active planes (the facet and its adjacent facet). Both planes remain. The whole segment [u,w] is feasible in K. Their common line meets each endpoint's third independent active halfspace in an exact terminating endpoint; those two retained halfspaces prohibit extension beyond u and w along that line. Thus the intersection of K with that line is exactly [u,w], still an edge of F. It is not incident to \(v_F\) (vertices are fixed and distinct). Hence the same fan triangle, and the same cone tetrahedron T, necessarily occur in the canonical decomposition of K. This proves (3). The role choice is unambiguous: v₀ is the minimum among tetra vertices, \(v_F\) the minimum among the three remaining, and the nondegenerate base triangle determines its unique supporting plane. No assumption about how the polytope changes on other facets was used.

Note that a missing original **heavy range** at a query c lies in one of the actual tetrahedra covering \(K_S\); every label selected there violates its constraint at c and is thus in that one cell's C(T). There is no need to distribute the heavy range across several facets or cones. Boundary cases are included because T is closed and affine violation in the original virtual witness is strict. If the polytope is empty there are no such missed ranges.

## 4. Linear repair on one conflict list and exact sharp sampling exponent

An arbitrary affine bank in three query coordinates has a linear-size strong net on any subset of its labels: write \(A_i(c)=a_i\cdot c-b_i\). By our generic strictification \(b_i\ne0\). For positive b_i, label membership is \(c\cdot(a_i/b_i)>1\); for negative b_i it is \(c\cdot(a_i/b_i)<1\). Separate these two fixed label subsets. Both are halfspace trace families on transformed points in R³, for which the standard linear strong ε-net theorem (Matoušek–Seidel–Welzl, cited in main paper/geometric-transversals/chapters/03-shallow.tex, blob 843d7f9d5ab8a52668954e599736934823988bd0c821180d5667ae79f6029eb9) gives size O(number of labels / threshold), also for repeated transformed points by a finite strict-witness perturbation. Any k-heavy range on C has at least \(\lceil k/2\rceil\) labels in one of the two subsets. Taking these two linear nets at that threshold thus repairs C at total cost at most \(C_1|C|/k\), with an absolute constant for |C|≥k. This division is only in the **repair cost constant**, not in the probability exponent.

Now sample each of the N labels independently at probability p, shared across all M families. For each realized potential T in any family with |C(T)|≥k, add one repaired net of C(T) as above. Every originally missed k-heavy range is repaired, because its chosen witness had a strict virtual trace in some family and all its labels lie in one conflict list. The output contains only actual original labels.

Compare this sampling distribution with probability \(p'=p/(b+1)\), where \(p=1-e^{-b/k}\) and b≥4. A potential cell of defining count d_T≤12 and conflict count c_T satisfies exactly by (3) and independence
\[
 \frac{\Pr_p(T)}{\Pr_{p'}(T)}
    = \left(\frac{p}{p'}\right)^{d_T}
        \left(\frac{1-p}{1-p'}\right)^{c_T}
    \le (b+1)^{12} \exp(-(b-2)c_T/k).                             \tag{4}
\]
For the second inequality, \(kp≤b\), hence \(kp'≤1\), \(p'≤1/2\), and
\(-k\ln(1-p')≤2kp'≤2\); whereas \(k\ln(1-p)=-b\). Probabilities are positive for every potential cell (defining and conflict disjoint). If \(c_T/k≥1\), multiplying the right side by \(c_T/k\) is at most \((b+1)^{12}e^{-(b-2)}\), since \(x e^{-(b-2)x}\) is decreasing for x≥1. Summing \(\Pr_{p'}(T)\) over all potential T gives exactly the expected number of canonical cells at sample p', at most \(C_2(p'N+1)\), by the linear complexity above. Consequently expected total repair over M families is bounded by
\[
        C_3 M(b+1)^{12} e^{-b}(p'N+1).                            \tag{5}
\]
The number of originally sampled labels has mean pN. Choose
\[
                 b=\ln M+16\ln(2+\ln M)+C_4
\]
with a fixed absolute C₄ making b≥4. (The coefficient 16 corresponds to the 12-label tetrahedron definition. No smaller additive log-log coefficient is needed.) Then (5) is O((p'N+1)/(2+\ln M)^4), hence o(pN) as M,N→∞, because \(pN≥N(1-e^{-b/N})→∞\) when k≤N and b→∞. More explicitly \(pN≥\min(N,b)/2\) for large N,b. There is a sample-and-repair outcome of size at most its expected size, so
\[
 \tau\le(1+o(1))N(1-e^{-b/k})
       =(1+o(1))N(1-e^{-\ln M/k}),
\]
uniformly: \(b/\ln M→1\), and the ratio of \(1-e^{-a x}\) to \(1-e^{-x}\) lies between 1 and a for a≥1, x>0, by concavity. This proves (2). For bounded M the same argument with b sufficiently large fixed gives \(\tau=O(N/k)\) (also take all N), consistently with the older result, but no sharp fixed-M constants.

## 5. Apply to actual balls on one center sphere

Translate the center sphere to the origin. For its center c with |c|²=ρ² and radius r, the true strict condition at actual p_i is
\[
                    2c\cdot p_i > |p_i|²+\rho²-r² .
\]
For each fixed r this is exactly one of the affine families just treated, irrespective of sign of the constant right hand side, so every palette of at most M radii is covered by (2), including r≥ρ and equality or zero intercept cases (strictification handles these). If fewer radii are used, add repeated families to reach budget M; this changes no traces or net size. Main Chapter9 thm:profile (blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f) gives the sharp unrestricted actual ball upper \(N(1-e^{-\ln R/k})(1+o(1))\) as R→∞. Taking the smaller of these two upper bounds yields the upper in (1), uniformly along arbitrary sequences with min(R,M)→∞.

## 6. Matching lower for every asymptotic regime on any nonflat patch

Let \(L=\min\{\ln R,\ln M\}\to\infty\). Use 208 §3's exact center-chart radius-inversion and shared n-start palette, with arbitrary many isolated angular groups. All physical points may be contracted arbitrarily, all radii belong to J, actual signs strict, copies use identical palette with n actual values. Any remaining filler points can be placed outside every finite witness as in 208. We need show existence of lower \(N(1-e^{-L/k})(1-o(1))\) uniformly. It suffices to do so along sequences on which k/L tends to 0, some finite positive c, or infinity: every sequence has a further subsequence in one of these cases, so failure of uniform asymptotic would give a fixed relative gap on some such subsequence. The parameter choices below always take a fixed source-lemma radix as N grows first; arbitrary small errors are obtained by choosing the fixed radix/tangent before taking the limit, or diagonalization. In every case choose n=m^d with d=floor(L/ln m), so n≤min(R,M) and ln n=L−O(ln m) with d→∞.

**Critical regime k/L→c∈(0,∞).** Fix any tangent \(s>e^{-1/c}\) arbitrarily close to that value. Then \(v(s)=1/\ln(1/s)>c\). Pick a sufficiently small fixed sparse estimate error ξ so \(v(s)-2ξ/s>c\), and a sufficiently large fixed radix m permitted by main lem:switch (sparse). For all sufficiently large d the source provides a full n-label table and a retained set P of size \(n'=(1+o(1))\rho_m n\), \(\rho_m=(\ln m)^3/m>0\), such that any selected set omitting at least fraction s of P admits a missed query of at least \((v(s)-2ξ/s)\ln n\) retained labels (207 §2, deterministic consequence). As \(k/\ln n\to c\), this is strictly heavier than k for sufficiently large d. Thus every actual k-net on the retained table needs >(1−s)n' sites. Take \(q=\lfloor N/n'\rfloor\) angular copies with shared palette n, no replicas. They contain qn' sites, with qn'/N→1 since n'≤n≤R and k→∞. Disjoint physical query traces force total net ≥(1−s)qn'. Letting fixed s decrease to \(e^{-1/c}\) proves the sharp lower in this regime.

**Low regime k/L→0.** Take any fixed s>0 as small as desired and ξ sufficiently small that \(v(s)-2ξ/s>0\). Choose m sufficiently large to make both the sparse lemma work and \(\rho_m\) as small as desired. The same missed gain \((v(s)-2ξ/s)\ln n\) eventually exceeds k. Again q copies use ≤M true radii and force >(1−s)qn' labels. Here k might remain bounded, but \(n'/N≤(1+o(1))\rho_m n/(kR)≤(1+o(1))\rho_m\). So \(qn'/N≥1-(1+o(1))\rho_m\). By taking fixed s and \(\rho_m\) arbitrarily small we obtain W/N→1, exactly the lower as \(L/k\to\infty\). No assumption k grows, and all filler costs are excluded by construction.

**High regime k/L→∞.** Use the dense part of the same main lem:switch. Fix a very large integer K, \(m=K\lceil(\ln K)^2\rceil\), \(\beta=\ln K/K\), and small fixed ξ>0. For all sufficiently large d it provides a full n-label table so any selection of at most βn labels leaves a missed trace of at least \((1-\xi)dK\) labels; this is the source's dense leading-term inference for one table. Set \(k_0=\lfloor(1-2\xi)dK\rfloor\), positive for large d. Here \(k_0=\Theta_K(L)\), \(k_0/k→0\). Replace each actual site by \(\ell=\lceil k/k_0\rceil\) distinct microscopic replicas preserving all finite strict traces. Then a missed k₀-heavy label query is actual k-heavy, requiring >βn picked sites per group as before. Use \(q=\lfloor N/(\ell n)\rfloor\) angular groups sharing n true radii. Since n≤R,
\[
     \frac{\ell n}{N}\le\frac1{k_0}+\frac1k\longrightarrow0,
     \quad q\ell n/N\to1,\qquad
     \ell=(1+o(1))k/k_0.
\]
Thus \(\tau>q\beta n=(1-o(1))R\beta k_0\), and
\[
       \liminf\frac{\tau}{R L}
             \ge (1-2\xi)\frac{\ln K}{\ln m}.
\]
This approaches 1 by choosing fixed ξ small and then fixed K large. Since \(N(1-e^{-L/k})\sim R L\) in the high regime, this is the sharp lower. This does not require the more delicate fixed-law recursion; it exploits only independent strict physical copies with a common actual radius palette and same finite-stock heavy threshold.

Combining three regimes proves (1). In particular a subpolynomial growing palette with \(\ln M=o(\ln R)\) can attain its own full sharp leading \(\ln M\) coefficient, even though relative to the full unrestricted \(\ln R\) coefficient it vanishes. This distinguishes the true quantitative palette phase from the previous Θ-order statement and avoids assuming identical actual radii are merely approximate.

The independent controls check canonical tetra cell occurrence (3), exact all-subset polyhedral geometry, conflict list inclusion, and the probability ratio algebra on finite labeled plane banks. They do not establish switch lower bounds experimentally. The true shared-radius geometric signs were independently checked in 208.
