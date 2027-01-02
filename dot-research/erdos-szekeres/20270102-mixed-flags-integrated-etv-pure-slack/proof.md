# Integrated ETV handles mixed singleton/clone flags under two pure parent rank slacks

This extends the preceding all-clone integrated ETV theorem, and avoids the same-parent homogenization counterexample by keeping the actual flags.

Let a,b≥1,K≥a+b. Let P be any positive GP parent stock, and replace arbitrary parents by tiny negative strict-cap clusters of size m_i=e_i+1≥1, allowing singleton parents. Assume the **entire pure parent stock** has pure cup rank A≤a−1 and pure cap rank B≤b−1. This is a stronger condition than merely requiring each cloned parent to have outgoing slack; singleton parents with saturated pure A=a or B=b are not covered. Impose actual convex size≤K; actual Xcup≤a and rotated cup≤b follow from the pure rank slacks and the exact clone model. Whole Xcap may be imposed or not, as the upper does not use it.

**Theorem.** Under the same parent-substock ETV capacities as in sector-all-clone-integrated-etv-mixed-parents, the total actual count is at most

    C(a+b,a)+(K−a−b) C(a+b−2,a−1).                         (1)

This holds unconditionally for arbitrary mixed ordered binary low/high positive parent trees, for arbitrary positive parents if min(a,b)≤3, and for the prior Baek–Balko decomposable parent class. Conditional on general ETV it holds for arbitrary positive parents under the two pure rank slacks. The earlier all-clone low Pascal stock attains (1) with whole Xcap omitted, so this upper is sharp in that weaker architecture (the additional cap may lower the optimum). No all-clone replacement of a particular parent stock is claimed.

## Exact layer construction

Let S be the labels with e=0, C=P minus S the cloned parents. As before use the true fixed-endpoint parent convex sizes H_ij=U_ij+C_ij, not split polygons, and h_first=0, h_j=max_{i<j}H_ij otherwise. For j≠first define M_j={i<j:H_ij=h_j}, a nonempty set. For a cloned label j≠first define δ_j=1 if M_j⊆S, else zero. Set δ_first=0.

The exact physical clone pair formula gives, for every cloned j,

    m_j ≤ K−h_j+δ_j.                                     (2)

Indeed the bound on e_j is K−max_{i<j}(H_ij+1[i∈C]). If some max predecessor is cloned, this maximum is h_j+1. If all max predecessors are singleton, it is exactly h_j: every other H_ij is integer ≤h_j−1. The first clone's local size is≤K. Thus (2) is valid even for submaximal chosen multiplicities and regardless of extra original cap constraints.

For t=0,...,K−2 define a parent layer

    Q_t={j∈C:h_j≤t} union {j∈C:h_j=t+1 and δ_j=1}.

For t=K−1 put Q_(K−1)=P, including all singleton parents. Every cloned label occurs in exactly K−h_j+δ_j layers: because h_j≤(a−1)+(b−1)≤K−2, its ordinary layers run h_j,...,K−1 and its extra layer, if any, is h_j−1≥1. This latter inequality follows from h_j≥2 for j≠first. Every singleton occurs exactly once, in the final layer. These labels are counted once per layer, with no within-layer duplicate. Hence (2) and the singleton count give

    sum_i m_i ≤ sum_{t=0}^{K−1}|Q_t|.                     (3)

For each t<K−1 all labels of Q_t are cloned. Any nontrivial convex subset has right endpoint j∈Q_t. If h_j≤t its fixed-endpoint H is already ≤t by definition. Otherwise h_j=t+1 and δ_j=1; every earlier CLONED label i has H_ij≤h_j−1=t, since none is a max predecessor. In particular this holds for every earlier endpoint inside Q_t, independent of its own layer membership. Thus Q_t has true convex size≤t whenever t≥1. At t=0 it has at most the first parent (no h=1 event and δ_first=0). At t=1 it has at most one parent by the pair convex bound. The final layer P has convex size≤a+b−2≤K−2, so also satisfies its stated cap on true convex size.

Every layer, including the final singleton-containing one, inherits the pure parent cup/cap ranks p=a−1,q=b−1. This is exactly where the whole-parent slack assumption is necessary. By the proven mixed binary ETV capacity (or an applicable known/conditional general ETV instance), |Q_t|≤E(p,q,t) for t≥1, and |Q_0|≤1. The double hockey-stick sum from the previous theorem now yields (1). The result is a direct geometric layer accounting, not a fractional matching or a replacement of the actual flag vector.

If the parent stock has pure A=a or B=b, any nonfinal layer still consists solely of cloned parents, whose induced pure ranks have the required one slack (each cloned source can extend its positive outgoing cup and rotated cap by one). But the final layer includes saturated singleton sources and can fail those rank budgets. The theorem does not dispose of that case. In particular it does not close the general d1 sector or Erdős–Szekeres conjecture.

Prior attribution and parameter conversion for ETV: Baek, *On the Erdős–Tuza–Valtr conjecture*, Theorems 1.5,1.6, https://www.sciencedirect.com/science/article/abs/pii/S0195669824001707 ; Baek–Balko, *The Erdős–Szekeres Conjecture Revisited*, SoCG2025 Theorem 8, https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.13/LIPIcs.SoCG.2025.13.html . The forbidden pure cup/cap vertex counts at layer t are p+2,q+2 and forbidden convex count t+1, with irrelevant larger parameters truncated to t+1 as in the earlier theorem. Our exact layer construction is independent of the original ETV proofs.
