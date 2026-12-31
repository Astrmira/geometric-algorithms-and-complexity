# Discovery conjecture: the dimension of invisible sphere-power jets budgets the full logarithm

**Unproved conjecture.** This is an unrestricted fixed-law principle, not a restatement of a previous local gap. It allows both first-principles proof attempts and counterexamples; no empirical validation threshold is imposed.

For a compactly supported area-AC probability μ on a regular smooth m-dimensional embedded manifold M⊂R^d, write
\[
 I_p^\infty=\{(a,b,e): F(X(t))=0\text{ and all positive-order chart jets vanish at }t,\ 
                          F(Z)=a|Z|^2-2b\cdot Z+e\}.
\]
Here p=X(t), and the space is linear: no sign restriction on a is imposed in defining its dimension s(p). It includes power limits of planes, and is independent of chart coordinates. Set \(b_j=\max\{0,\lfloor j/2\rfloor-1\}\) for nonnegative integers j. For unrestricted actual Euclidean balls in R^d, conjecture
\[
        h_d(\mu)\le \int b_{s(p)}\,d\mu(p),\qquad
        h_{d,\mathrm{iid}}(\mu)\le \int b_{s(p)}\,d\mu(p)\quad\text{a.s.}   \tag{C}
\]
Here h_d is the limsup of the minimum support-net size at mass threshold 1/R divided by R ln(2+R); h_d,iid is the directed limit D→∞ of limsup over N of the maximum over k with N/k≥D of the actual-label net size divided by (N/k)ln(2+N/k). These are the same fixed-law definitions as in C1, with no artificial optimization over changing laws. For dimensions d≤2 the result is automatic from linear planar disk/interval nets; the interesting ambient d≥3 case allows unrestricted centers/radii and sample-selected queries.

Why this would be a natural unification:
- It proposes that the logarithmic hardness comes from **independent invisible power degrees of freedom** at a positive amount of the law, not merely the manifold dimension, ambient dimension, derivative flatness of one direction, or the number of geometric components of one trace. The general sharp free-ball coefficient in ambient d is \(b_{d+1}\) from the main threshold profile, while the conjectured area-law bound knows the local contact rank rather than that ambient number.
- The rigorous second-jet inequality \(\dim I_p^\infty\le d-m\) makes codimension ≤3 predict zero leading logarithm on **every** smooth area law. In particular every fixed smooth surface area law in R³ (including positive-area non-open umbilic or ridge loci), and every fixed smooth arc-length-AC curve law in R³, would have zero coefficient. This is stronger than the earlier two-soft-directions conjecture in low codimension, and is not known even for some nonanalytic cases.
- The new genuine all-order common derivative-flat family theorem shows that if every allowed query is jet-flat to positive order at μ-a.e. points, its coefficient span plus constant has dimension≤s(p)+1, hence its exact halfspace feature dimension is ≤s(p). The restricted-family upper \(b_{s}\) is then rigorous. This does not imply (C) for unrelated moving contacts or generic families. Rather it identifies the exact algebraic constant that (C) would extend to them.
- The true hidden-sphere-graph construction attains \(b_c\) in every codimension c≥4 with a fixed bounded-area-density law, \(s(p)=c\) everywhere on its support, and real derivative-flat ball witnesses. Therefore if (C) is true the coefficient is sharp already for constant s; its upper for unrestricted balls would match that lower. The examples can be smoothly and arbitrarily slightly perturbed sphere graphs in fixed finite-order norms, so mere smooth closeness to a benign carrier is insufficient.
- Conditional focal-atomicity (127), the Gevrey non-atomic results (128–129), and the earlier full local dimension, entropy and product phenomena all constrain different ways to concentrate physical contact power. This conjecture attempts to connect them via the limiting space of directions that remain invisible to every finite jet, while still allowing finite-order curvature to produce lesser-order complexity, and fixed-law rates arbitrarily close to the full logarithm with vanishing coefficient.

A deeply informative falsification would be a single fixed area-AC law with positive h on a smooth codimension-one/two/three carrier, or on any analytic manifold with no nontrivial infinitely flat sphere power yet a full logarithm. Such a construction would show that many *distinct finite-order* contact mechanisms can collectively simulate the logarithmic hardness of independent invisible directions. Another falsification would have positive h exceeding \(b_s\) even when s is constant and high on the entire law, exposing an interaction between visible geometry and the hidden degrees. These are not excluded by the restricted theorem, and either example would force a different organizing principle. No assertion is made that positive s alone is sufficient (sphere/plane carriers immediately caution against that).

The conjecture intentionally concerns the leading normalized coefficient and fixed laws only. It does not claim an O(R) universal rate, a uniform-in-law modulus, or any free finite-stock improvement. Even nonumbilic analytic patches can carry separate finite critical banks; this is compatible with the conjecture.
