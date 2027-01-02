# A complete minimum-layer deletion subcase and exact projection-shell gain

Use the unit additive three-stage model with pairwise distinct scores. Fix ordinary role0 increasing (a,c), and let A=MinOrd_0(S) be all its minimal roots sorted by increasing a, hence decreasing c. Put B=S minus A and m=last A root. Use the exact output-preserving critical matching trim of the companion packet: every old B arc e=(u,v) has a unique S counterpart f=(u',v), u'<=u, the only new arc is loop (m,m), and all half-open shrink intervals (u',u] are pairwise disjoint and lie strictly between consecutive A inputs. Let K denote the new loop's partner degree body of roles1,2; L the disjoint union of all old-arc lost degree cells K_B(e) minus K_S(f); G the number of gains summed over matching old arcs. We have L⊂K and exact V(S)-V(B)=|K|-|L|+G. The first q=1 row is free of losses by the preceding zero-loss-axis theorem.

## 1. The full desired deletion inequality when A is an ordinary role2 chain

Additional assumption: A itself is one ordinary role2 chain, i.e. with A sorted increasingly in a, its d values are strictly increasing. Then

    V(S)-V(B) >= |A|.

This is a genuine exact subcase of the still-open whole-minimum-layer deletion inequality. It also yields V(S)>=n if iterative min-layer deletions in some fixed role all satisfy this assumption, or whenever the remaining substock B is already known to satisfy V(B)>=|B|. No assertion that arbitrary stocks have such a layer.

Proof: use only the p=1 column of the new loop partner degree body, with q the role2 degree. Its length is exactly the maximum role2 chain length among S roots with output a<=a_m, denoted F(a_m). Indeed each role2 critical arc whose output <=a_m forms a compatible adjacent pair with the loop and extends to some role1 arc; conversely every slot needs that output restriction. The axis degree-count identity then gives the stated length (the degree set is initial segment).

For an arbitrary positive q in the full pair body (no loop restriction), its canonical pair-degree cut min a for degrees (p=1,q) is exactly the minimum output score at which the full role2 chain prefix rank attains q. One direction is immediate from L2>=q. Conversely select a length-q role2 chain with last output equal to that minimal score, use cut a=last root's a,d=first root's d,c=-a-d; the entire role2 chain is eligible, and its first root's c is >=c (since its a<=last a) with exactly the cut d, giving positive role1 rank. Thus p=1 imposes no additional min-a delay. In unit weights this minimal output is an actual root score, unique by stage distinctness.

If (1,q) is a lost cell, its canonical min a IN THE FULL STOCK S lies in the same nonempty shrink interval as its old arc's B canonical witness. To check this: monotonicity of pair threshold sets gives S canonical a<=B canonical a<=u_e and S canonical c>=B canonical c>=v. If its a<=u'_e the new wedge would realize the cell, contrary to loss. Thus its a lies in (u'_e,u_e], which is in one consecutive A input gap. Denote the corresponding unique S role2 output root by y. It is a B root in that gap, because A input scores do not lie in any shrink interval. With A consecutively m_j,m_(j+1), a_(m_j)<a_y<a_(m_(j+1)). The last A root before y, namely m_j, is an ordinary predecessor of y by the minimum-layer property. Hence c_y>c_(m_j) and d_y<d_(m_j). Under our additional hypothesis d_(m_j)<d_(m_(j+1)). Therefore ANY role2 chain ending at y can append m_(j+1).

Let l_j be the number of lost p=1 cells with their S canonical a in gap j, and M_j=sum_{i<j} l_i. We inductively construct an actual S role2 chain ending at m_j of length >=j+M_j, for j=1,...,|A|. The first root alone suffices. If l_j=0, append m_(j+1) to the chain ending at m_j since the A chain is ordinary2. If l_j>0, every lost q in gap j is a distinct integer q greater than the full output prefix rank F(a_(m_j)), because its minimal output is strictly later. The largest lost q in that gap is therefore >=F(a_(m_j))+l_j>=j+M_j+l_j. By the exact min-output characterization choose a length-q actual role2 chain ending at its output root y in the gap (it must end there, or q would be achieved at a smaller output). Append the next A root as above. This proves the induction.

At m the column length F(a_m) is consequently >=|A|+sum_j l_j. All lost p=1 cells belong to one of these gaps. The number of NONLOST cells in this single column is >=|A|; all other columns have nonnegative nonlost counts, and G>=0. The exact residual proves the theorem.

The argument relies on the entire A d-sequence being increasing. It does not extend by simply selecting a longest increasing subsequence of A: intermediate A roots may have d larger than the next chosen root, preventing the appended-loss chain step. A general per-column budget based on that longest subsequence is false.

## 2. Exact additional shell gain for the general minimum layer

Write g_i(C) for the three global chain ranks, p_ij(C) for complete pair projection sizes of the actual compatible relation, and I(C) for the number of degree cells having all three coordinates >=2. For nonempty C the proven shell identity is

    V(C)=sum_{i<j} p_ij(C) - sum_i g_i(C) + 1 + I(C).

Suppose B is nonempty. Write Δ for the value on S minus that on B. By the trim lemma Δg0=1. Every degree body and its positive two-coordinate projection is monotone under root insertion, by monotonicity of the chain ranks at each actual cut. A positive pair projection is an initial-segment downset and its two axes contain all respective role ranks (each arc participates, and common-cut capacity projections agree with relation projection cardinalities).

For the projection p_01 we have the stronger new bound

    Δp_01 >= g1(S).

Indeed the role0 OUT support is exactly B's old output roots plus the new globally smallest c_m. For a fixed old output v, the number of role1 IN endpoints whose input c>=v is exactly L1(v,+infinity), by the telescope of the nonnegative critical matching. This tail count does not decrease on adding A. The adjacent overlap criterion says precisely these input endpoints form all possible role0-to-role1 pairs for that output, and every such pair extends to a compatible full slot. The new output c_m forms pairs with all g1(S) role1 inputs. This proves the displayed inequality without any dependence on how the old arc inputs were trimmed.

Also Δp_02>=1+Δg2 and Δp_12>=Δg1+Δg2, by monotonicity of the downsets and the disjoint newly grown axis cells (B nonempty so the first axis intersection is an old cell). Moreover ΔI>=0. Define the nonnegative exact excesses

    E01=Δp_01-g1(S),
    E02=Δp_02-1-Δg2,
    E12=Δp_12-Δg1-Δg2.

Substituting in the shell identity gives the exact budget

    ΔV = g1(S)+Δg2+ΔI+E01+E02+E12.

The previously proved zero-loss axis bound follows as a weaker consequence. The mirrored maximal-layer formula exchanges the next and previous roles. If B is empty simply use the shell formula on the nonempty stock, without subtracting a spurious empty-body constant. In particular a minimum counterexample would force the A cardinality STRICTLY larger than this complete (computable) nonnegative expression for every role and for both extremal layer orientations. This is a quantitative condition; it is not independently claimed impossible.

## Replay

check.js constructs actual pair-generic score stocks whose ordinary role0 minima form an ordinary role2 chain, inserts arbitrary B successors where possible, and verifies all physical critical arcs, exact rank bodies, projection shell increments, and safe p=1 column capacity. For the chain assertion it checks only cases meeting the additional hypothesis, and directly compares the safe column capacity with the layer size. It also reuses the small general controls for the shell formula. No numerical optimization or large dataset.
