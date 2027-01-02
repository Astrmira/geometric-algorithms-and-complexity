# A smaller all-size short-boundary necessary model for general common-source offsets via reward-slack extension

## 1. Scope

Use a real GP common-(1,1,2) stock with angular rank maximum b, H height <=b, convex maximum b+2, strict L/M/H slope comparisons, ordinary cup <=3, the second angular-direction bound 3, pure H/L cup <=1, M cap <=2. The earlier genuine critical-family approximate-offset problem asks for a common source potential with error epsilon=1-1/m, m the number of chosen true sources. Its obstruction is an integer simple cycle of actual comparable assignments with gain >= its cardinality. We address the FULL family, and the new enlarged model is only a device to eliminate any possible obstruction in that family (if successful it also covers subfamilies by restriction).

For every real STRICT H pair s<_H t, not necessarily genuinely critical, set

    E(s,t)=max(c_s+m_t,Q(s,t)-2,0),
    delta(s,t)=b-H(s,t),
    sigma(s,t)=delta(s,t)-E(s,t)>=0.

Here c_s<=1 is the actual L-cup-out credit, m_t<=2 the M-cap-out credit, Q<=6 the maximum ordinary lower cup plus LM upper tail shared-endpoint credit. Each is the genuine geometric quantity already defined in the original directional decomposition, computed on the full stock. E belongs to {0,...,4}; rank credit is always >=0 so the explicit 0 is redundant. The actual b and K bounds give delta>=E. A pair is genuine critical exactly when delta=E (at least one of the two physical scores attains its maximum).

We enlarge the family to ALL actual positive H pairs and give each baseline pair effective cost

    L(s,t)=b-E(s,t)=H(s,t)+sigma(s,t).

Allow weak H reassigned comparisons, including equality, on real stock vertices. An extended bad cycle of size k consists of distinct source occurrences u_i, positive baseline pairs (u_i,w_i), cyclic reassignment u_i->w_(i+1) with actual weak H reach, and integer net gain

    G=sum_i H(u_i,w_(i+1)) - sum_i L(u_i,w_i)
      =sum_i E(u_i,w_i)-sum_i delta(u_i,w_(i+1)) >= k.

Every genuine original obstruction is an extended obstruction (all its sigmas vanish). The converse is NOT claimed: the augmented pair family imposes extra conditions; a counterexample to them may fail to refute the original offset problem. We will reduce an extended obstruction, and potentially rule out this stronger model. The desired original epsilon for any chosen source subset remains the original one, since an original negative cycle iff its integer gain >= its size, and m>=k; no incorrect substitution of a larger m is needed.

## 2. E loses at most two under any comparable endpoint extension

For a genuine or NONCRITICAL positive H pair (u,w), r<_H u, or w<_H z, the following hold:

    E(r,w)>=E(u,w)-2,
    E(u,z)>=E(u,w)-2.

For rank credit, changing the source changes c by at most one and changing the terminal changes m by at most two, so the inequalities follow directly. For polygon credit choose actual maximizing lower cup a<=3 and LM tail d<=3, common right endpoint e. The direct lower side r->e is real and has length one; we retain the same tail from w. Therefore Q(r,w)>=1+d>=a+d-2. This is a lower-cup/tail witness with legitimate common endpoint; the strict H chain from r to w exists via u. No original score attainment was used.

For terminal extension z, use the actual geometric cases from the earlier human comparable endpoint theorem, now simply as lower bounds on Q rather than as polygon scores. If x_z<x_e, replace the old LM tail by z->e (one real LM edge, t_z>t_w>=t_e), retaining the lower cup, so Q(u,z)>=a+1>=a+d-2. If x_z>x_e and d<=2, retain the lower cup except its final vertex e replaced by z: all its preceding vertices have t<=t_u<t_z, so a final H comparison makes this an actual increasing-slope lower cup of unchanged length a. Take zero LM tail, hence Q(u,z)>=a>=a+d-2. If x_z>x_e and d=3, the endpoint e has no H predecessor anywhere, since any such predecessor followed by the reversed three-edge LM descending tail would violate the second angular-direction bound three. Thus the lower cup is all LM, and e->z is H. Append that edge to the entire lower cup, giving Q(u,z)>=a+1=a+d-2. If a were 3 this would contradict the ordinary cup bound, so that case simply cannot happen and no invalid longer cup is assumed. Finally e=z is impossible since d=0 implies e=w, and otherwise t_e<t_w<t_z. These witnesses are all physically valid under the original rank bounds, independent of whether the original pair attained its long-H-plus-reward score.

Taking the maximum of rank and polygon credits proves both claimed E inequalities for every positive H baseline pair.

## 3. Every minimum extended bad cycle has antichain sources and antichain terminals

Choose an extended bad cycle with minimum cardinality k over the entire enlarged family. A length-one cycle has gain H(u,w)-L(u,w)=-sigma<=0 and cannot be bad.

Suppose two selected sources are comparable u_i<_H u_j. Reindex the cycle so i=0 and j=a with 1<=a<=k-1. As in the preceding genuine-chord splitting theorem, construct cycle A on u_0,...,u_(a-1), with its baseline at u_0 changed to (u_0,w_a), others unchanged, and old outgoing assignments retained. This baseline is allowed in the enlarged family: u_0<_H u_a<_H w_a is real strict reach. It need not be genuinely critical. Construct cycle B on u_0,u_(a+1),...,u_(k-1), with all original baselines, its first outgoing assignment u_0->w_(a+1) obtained by actual concatenation through u_a, remaining assignments unchanged. Each cycle has distinct sources, despite their sharing u_0 across the two cycles; sizes a and k-a sum to k. Either may be a length-one self cycle.

Let l=H(u_0,u_a)>=1. Their net gains satisfy

    G_A+G_B
      =G + H(u_0,w_(a+1))-H(u_a,w_(a+1))
         - (L(u_0,w_a)-L(u_a,w_a))
      >= G+l - (E(u_a,w_a)-E(u_0,w_a))
      >= k-1,

using Section 2's loss <=2. Since each smaller cycle would have integer net gain at most its size minus one, total would be <=k-2, contradiction. No pair in this splitting argument was required to have zero sigma.

The exact terminal analogue uses reversing the H order, transposing baseline pairs, and inverting the cyclic reassignment. The net gain expression is invariant under this relabeling with E' defined as the transpose of E. The terminal extension inequality in Section 2 is precisely the corresponding comparable-new-source inequality. Thus distinct selected terminals cannot be H-comparable. Repeated terminals will be excluded in Section 5 by actual path intersection. Consequently selected source and terminal sets are antichains, where for terminals we temporarily allow repeated labels.

## 4. Propagation maximizers are redundant in a depth-minimal extended obstruction

Among minimum-cardinality extended bad cycles choose one minimizing the sum of physical Hin(u_i)+Hout(w_i). For any real positive H pair define its full propagated reward

    Ehat(s,t)=max over r<=_H s,t<=_H q of
       H(r,s)+H(t,q)+E(r,q).

Every compared r,q is a positive H pair. All quantities are actual longest distances. Concatenation through a longest original H(s,t) path and the direction/convex score bound at (r,q) implies Ehat(s,t)<=delta(s,t). Taking r=s,q=t gives Ehat>=E.

For every original pair (s,t) of the depth-minimum cycle, in fact

    H(r,s)+H(t,q)+E(r,q) <= E(s,t)-1

for EVERY nontrivial extension (r,q)!=(s,t). Proof by contradiction: suppose its value is at least E(s,t). Replace this baseline occurrence by (r,q). If r!=s, its Hin is strictly smaller than Hin(s); if q!=t, Hout(q) strictly smaller than Hout(t). The new source cannot equal another selected source, since that would have been a distinct comparable one, contrary to Section 3. Nor can a strict new terminal equal another old distinct terminal, by terminal comparability; the cycle is in any case only required simple on its source labels. In the outgoing reassigned edge from this occurrence prepend an actual longest r->s path, and in its incoming reassigned edge append an actual longest t->q path. For k>=2 these are distinct cyclic comparison occurrences; their new maximum H lengths increase in total by at least H(r,s)+H(t,q). Keep all other assignments fixed. The baseline E changes by E(r,q)-E(s,t), hence net gain is no smaller. The new cycle is another minimum-cardinality extended bad cycle with strictly smaller sum of endpoint depths. Contradiction. The argument remains valid if some reassigned comparison is equality (concatenating weak H paths through a shared endpoint is legitimate).

It follows that at every original occurrence Ehat=E, achieved uniquely in its endpoint pair r=s,q=t. More strongly every strict extension is separated by at least one integer from the direct reward. This also implies selected endpoint depths <=1: for example, if Hin(s)>=2 choose r with H(r,s)>=2; Section 2 gives E(r,t)>=E(s,t)-2, contradicting strict propagation below E(s,t). The terminal argument is identical. The result gives direct rank/polygon reward certificates on all original pairs, even though they need not be genuine critical (delta may exceed E).

## 5. Minimum size at most six for b>=23

As before, chosen actual longest reassigned H paths in a minimum-cardinality extended bad cycle are pairwise physically disjoint. Indeed if two paths meet at a shared vertex or intersect in the interiors of edges, use the same actual coordinatewise H suffix-switch as in the earlier minimal bad cycle theorem. At a proper edge crossing p->p' and q->q', the actual comparisons p<_H q', q<_H p' follow coordinatewise via the crossing point, so the two replaced edges and all original pieces have the same total step count, and no fictitious vertex is used. Shared endpoints and length-zero paths obey the same argument. The resulting transposition splits the cyclic permutation on occurrence indices into two shorter cycles; the baseline effective costs L separate additively, hence summed net gain >= original G>=k. Some shorter cycle would be bad. This excludes every physical meeting. In particular repeated terminal labels cannot occur in a minimum cycle, and both endpoint sets are genuine antichains.

Since E<=4 and G>=k, the reassigned paths have total H length at least k(b-3). Their pairwise distinct internal physical vertices number at least k(b-4). Each positive internal H rank layer has size <=6 (ordinary cup and LM cap on an antichain of vertices with both H predecessor and successor are each bounded by two), and there are at most b-1 such levels. Thus k(b-4)<=6(b-1) and for b>=23 necessarily k<=6. No common-layer occupancy or b>=686 assumption is needed for this part.

## 6. Strictly smaller finite geometric boundary, including global-bad k-cycle

Take the actual k baseline pairs with the properties above. At each choose an attaining direct E witness: if a rank credit attains the max, retain its two actual extremal L-cup and M-cap paths with their starts (at most 5 points); if a polygon credit attains the max, retain a maximum lower cup and LM cap-tail to their shared endpoint (at most 7 points). E=0 can always select rank since rank credit is nonnegative. Let B be the union of all these actual short witnesses, merging repeated physical labels. Then |B|<=7k. Every original source and terminal belongs to B, all their H comparisons and antichain relations are inherited, and for each baseline pair E_B(s,t)=E(s,t) by restriction and retained attainment.

Define exactly as in the previous 14/12-point RUP necessary models

    E0_B(s,t)=max over r<=_H s,t<=_H q in B of
        0,
        [r!=s]+[q!=t]+c_B(r)+m_B(q),
        [r!=s]+[q!=t]+Q_B(r,q)-2.

These are the actual short extension lower bounds. For any true positive or weak comparable s,t, delta(s,t)>=E0_B(s,t) by physical H concatenation and genuine score limits (only positive comparisons in the antichain crossed pairs below). For original pairs, the strict propagation conclusion of Section 4 gives E0_B=E_B=E, and every nontrivial propagation expression is <=E-1. In particular the exact Boolean Good(original,E) constraints of the existing two-pair proofs apply, notwithstanding possible positive original sigma. The original net-gain inequality gives

    sum_i E_B(u_i,w_i) >= k + sum_i E0_B(u_i,w_(i+1)).

All variables of this necessary boundary model are just sector/triple signs, roles, finite short witness counts and integer credit labels, and the permutation of endpoint occurrences. No global b or H distance needs retention. All original and reassigned comparisons actually exist; nearby unrelated vertices can be omitted. This is strictly smaller than the older finite common-layer model (42 vs 48 points and no long-distance arrays). It is also applicable already at b>=23, rather than b>=686.

The reassignment may additionally be chosen to pair the two antichains in their common increasing-x order: for any current inversion of H-comparable pairs, their endpoint antichain order forces the two actual x-monotone longest H curves to intersect, and the genuine suffix switch makes the uncrossed matching feasible and nondecreases total H. Hence sorting any proposed comparable reassignment cannot decrease its total H length. Baselines and E are unchanged. If the sorted reassignment permutation relative to original baseline indices splits into two or more cycles, their net gains sum to >=k and their lengths sum to k, so at least one shorter cycle is bad. Thus in a minimum-cardinality obstruction the original baseline permutation relative to sorted source and terminal orders is a SINGLE k-cycle (its inverse has the same cycle structure). This does not force all k^2 comparisons to exist: only the original and sorted edges are required, and those inside inversion rectangles whose comparability follows by actual dominance. Nor does it assume all the physical sources are before all terminals in x order.

For k=2 the old independent 14-point and 12-point certificates exclude the extended net gain as well. Indeed the antichains are distinct, and a noncrossed original baseline cannot be improved in actual total H by the crossed reassignment (while L>=H). Thus any bad pair must have crossed ORIGINAL assignment and sorted reassignment, with all four comparisons H. Its two direct E witness kinds are as in the old certificates. The original deficiencies guessed in those Boolean models can now be assigned their E values, not necessarily the true original delta. The models required the retained exact witness sizes and Good(original,E); these now hold by Section 4. The swapped deficiency guesses remain the actual delta (or their relaxed lower bound), and the bad inequality is exactly the old required sum gap at least two. All old redundant union-size and orientation constraints only used actual witness geometry. Thus all old RUP cases still rule out this extended bad pair. If both kinds are rank, the simple additive bound applies without certificates: both swapped deltas are at least their own c+m and their sum equals the sum of original E rank credits. Therefore k>=3.

In summary, ANY failure of the original full approximate-offset potential for b>=23 implies a finite necessary model with k=3,4,5,6, at most 42 actual boundary points, two antichains, a single k-cycle baseline permutation relative to sorted H reassignment, exact direct E witnesses and strict nontrivial propagated reward gaps on the originals, and sum of original credits at least k more than reassigned E0 credits.

## 7. Open work and caution

This is a reduction, not a completed proof that no such finite model exists. One cannot merely reuse the known k-pair Monge sorting bound for genuine critical assignments: with noncritical original pairs the pairwise actual H-gain estimate can have their sigma_i+sigma_j slack, and repeated nested swaps can charge slack more than once. The new necessary short-boundary model avoids that incorrect inference by keeping the whole cyclic net gain in one finite condition. It may be attacked via Boolean geometric necessary constraints as in the certified two-pair theorem, or analytic multi-boundary geometry. Its satisfiability would not necessarily show an actual full stock, nor a bad original critical cycle, because the enlarged model is stronger. For b<23 the width formula does not imply k<=6; those finite physical stocks remain a separate case. Even a completed extended-offset theorem would not by itself turn the earlier 12-point central deletion bound into the desired six.
