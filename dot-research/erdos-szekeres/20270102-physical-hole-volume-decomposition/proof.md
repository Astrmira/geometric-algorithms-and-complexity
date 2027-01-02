# An exact rank0-neutral insertion criterion and the ambient cost decomposition

Keep the additive unit model and a genuine ordinary0 minimum layer A of S=A union B. Insert one pure-pair Ferrers hole h by the preceding physical completion theorem, strictly between two consecutive old A inputs u=a_i and v=a_(i+1), with c between their c values. All old scores stay fixed, B stays unchanged, the augmented minimum layer is A plus h, and the last A root m stays the same. Write t=a_h. Assume no new stage ties.

## 1. Exact role0 chain-rank increment from the new A predecessor

Use the earlier minimum-layer formula on both S and S'=S union {h}. Outside the a interval (u,t], the next A input at least the cut a is unchanged, as is W_m, so the role0 rank is unchanged. Inside the interval the old next A input was v and the new one is t.

For any cut a in (u,t], c arbitrary, let
    N1(a,c) = number of B critical role0 arcs with input in [a,t) and output <=c,
    N2(c)   = number of B critical role0 arcs with input in [t,v) and output <=c.
There are no B ties at t or v. The old B rank in the cut is
    L_B(a,c)=L_B(v,c)+N1+N2,
and L_B(t,c)=L_B(v,c)+N2, by exact critical-arc telescoping. Inside W_m, the earlier formula thus gives
    L_S(a,c)=L_B(v,c)+max(N1+N2,1),
    L_S'(a,c)=L_B(v,c)+max(N1+N2,1+N2).
Consequently
    L_S'(a,c)-L_S(a,c)=1 iff N1=0 and N2>=1,
and is zero otherwise. For cuts below c_m, N2=0 automatically since c_m is the globally smallest output of S (and m is unchanged); for a in (u,t], a<=a_m, so the formula for increment with this condition covers all real c including outside W_m.

Equivalently set gamma=min output among B arcs with input in (t,v), with gamma=+infinity if none, and eta(a)=minimum output among B arcs with input in [a,t), again +infinity if none. Then the full rank increment region is the half-open band
    R_h = {(a,c): u<a<=t, gamma<=c<eta(a)}.
Its step boundaries are old critical scores. This is not an approximation or a generic-cell restriction; all relevant strict/open endpoints have been retained.

In particular the role0 rank table remains IDENTICAL everywhere if and only if there is no B critical IN support strictly between t and v. Sufficiency is immediate from N2=0. For necessity take cut a=t, so N1=0, and choose c>=gamma if at least one such B support exists. This gives a positive rank increment. Hence a hole insertion candidate is completely role0-neutral exactly when its a position lies after the rightmost B critical input in its containing A gap (or the gap has none). This is an exact geometric additional constraint one can impose in the finite arrangement insertion oracle. It does not require the new point to be adjacent to an old A in d-order.

## 2. Exact decomposition of the total ambient cost into three nonnegative pieces

Use the proven canonical pair measure identity for roles1,2 in the old and new full stocks. For each positive pair degree (p,q) of S write kappa(p,q) for its simultaneous min-a,max-c cut. Every such degree persists in S'; its new canonical cut kappa' moves monotonically to a no larger input a and no smaller c. Define mu' to count all positive pair degrees of S' at their new canonical points, retaining multiplicities.

Then the exact full volume growth has three nonnegative terms:

    V(S')-V(S)
      = mu'(R_h)
      + sum_{(p,q) old pair degrees} [L0_S(kappa'(p,q))-L0_S(kappa(p,q))]
      + sum_{(p,q) new-only pair degrees} L0_S(kappa'(p,q)).

Indeed the full unit body cardinality is the sum over pair degrees of maximum role0 rank at their canonical cut (possibly zero if no role0 chain there). The canonical cut simultaneously minimizes a and maximizes c, hence maximizes that monotone eligible-chain rank. Substitute L0_S'=L0_S+1_{R_h} from Section 1; separate old and new pair degree labels. The first term counts exactly the canonical atoms lying in the predecessor-increment band. Every summand in the second is nonnegative by the proved monotone transport and the coordinate monotonicity of L0_S. The third is nonnegative by definition.

This formula clarifies what extra constraints might preserve the ambient V: a role0-neutral insertion eliminates the first term; preserving both the full pair body and the old canonical cuts (or at least keeping their transported cuts within the same L0_S rank plateaux) eliminates the remaining terms. Pure-A pair-body preservation by itself need not eliminate either remaining term. The previously proved true cost-two counterexample therefore remains a genuine obstruction. The displayed decomposition is exact and does not assume V>=n or a unit-cost filling rule.

## Exact control
check.js recomputes the three role rank tables and critical arc relations for small actual coordinate-preserving pure-chain hole placements. It checks the role0 band on all integer score and between-score cut samples by exact arithmetic, checks the neutrality criterion, and independently verifies canonical measure decomposition on the complete physical sample arrangement of the cost-two witness. The control records separately whether each insertion is rank0-neutral and all three components of its actual full V cost.
