# Exact tail and recursive upper addendum

Companion to the published high-cost asymptotics proof.


## 4. Sharper exact tail and recursive finite-B upper (addendum)

The separate tail series T_(B,r) can in fact be replaced by the exact sharp coefficient 2^(-r)S_B(r). Retain only points with y_i^1>=D. For any nonempty incoming cup in that induced stock, its first vertex p has max(e_p^1,s_p)>=D. Extend a maximal type-one-ended state or pay the starting cost from an unrestricted maximal state to take its first edge, of any type k>=1; the extension has score at least D+1 because an incoming type-one edge cannot descend to an outgoing type k. Append the remaining cup edges without descent. Thus the restricted incoming cup rank is at most e_i-D<=E_i-D (singletons immediate). Deletion cannot increase outgoing cap ranks or endpoint ranks. Every tail point therefore forms part of a legal D'=0 induced table with labels E'=E-D,F'=F, same costs. The universal D0 truncated rank-Kraft lemma from the recursive closure note bounds its mass by 2^(-r)S_B(r). If the tail is empty the bound is trivial. This argument uses genuine path-state scores, not the purely abstract maximal values lacking such path extension semantics.

For a regular row y^1=y<D, every within-row edge has type at least two, since a type-one edge strictly increases y^1. Any cap within the row therefore extends by one additional edge after its last internal edge in the original stock (that last edge begins a cap of length at least two). A singleton within a regular row has original outgoing cap rank at least one as well: if it were the actual last original point, its e=b row could be <D, and this is the sole exception addressed below. Thus for every row point other than the actual last original point, the within-row outgoing cap rank is at most v_i-1. The row's cap rank bound is B-1, because every nontrivial cap extends by one. The same cup-extension argument starting at y gives within-row u_i<=e_i-y<=E_i-y.

When the actual last original point is not in this regular row, take E'=E-y,F'=F-1,D'=D-y-1. The individual lower bounds follow from the preceding arguments; subtracting y+1 from both sides preserves every legal pair inequality (actual endpoint ranks can only decrease under restriction). Costs are unchanged. For general feasible labels the actual last point may indeed be regular and have F=0, preventing this shift on its row. Avoid this exception by selecting the largest feasible E labels and using virtual singleton initial values (or maximal valid edge-state values): the actual last point then has E_last=D+t_last, its virtual initial score equals E_last, and thus y_last>=D. These score choices preserve the type-coordinate extension inequalities and the genuine path semantics needed above. In particular every regular row admits the stated cap-(B-1), D-y-1 reduction under these valid choices.

Consequently, writing W_B(D,r) for the actual supremum and A_(B,r) for the regular series from the main proof, one has the recursive upper
\[
W_B(D,r)\le2^{-r}S_B(r)+\sum_{d=0}^{D-1}\min\bigl(A_{B,r},\ 2^{-r}S_{B-1}(r+d),\ W_{B-1}(d,r)\bigr).
\]
The second term of the minimum is the universal rank-Kraft bound on that row's legal cap-(B-1), D'=d subtable; the third permits any known sharper lower-cap theorem. For B=1 the all-cup envelope is exact W_1(d,r)=2^(-r)(d+r+1) by the separated family proof (every all-cup stock has the same endpoint ranks as a separated singleton-group realization). For B=2 the regular series is A_(2,r)=(r+2)2^(-r), so for D>=1 this specializes to
\[
W_2(D,r)\le 2^{-r}\bigl[(r+2)D-1+S_2(r)\bigr].
\]
For r=2 this is D+3/4, strictly improving the earlier D+1 high-cost bound whenever D>=1; D=0 is sharp separately. For D=1 the general expression is already the sharp lower formula. This still does not prove the conjectured exact mincost envelope 2^(-r)[D S_(B-1)(r)+S_B(r)] for arbitrary stocks.

Finally the direct rank-only count and weight upper bounds S_B(D+r) and 2^(-r)S_B(D+r), respectively, furnish another uniform asymptotic regime. For B<=r and DB/(r-B+1)->0, the ratio S_B(r+D)/S_B(r) is between one and exp(DB/(r-B+1)) by comparing each binomial product factor. Together with the same recursive lower construction this proves N_max=(1+o(1))S_B(r) and W_max=(1+o(1))2^(-r)S_B(r) in this regime, even if B is larger than sqrt(r). It is separate from the uniform-in-D small-B asymptotic.
