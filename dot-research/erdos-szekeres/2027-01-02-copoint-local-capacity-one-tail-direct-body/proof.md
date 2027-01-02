# The exact local-capacity one-tail law for the true direct count body

## Endpoint-specific theorem (also weighted boxes)

Use the cyclic strict stage orders and exact compatible-role-chain formulation. In a weighted box macro let all role weights be nonnegative, and q_r(x)=L_r(I_r(x),I_(r+1)(x)) be the local role capacity at the cut matching root x's two relevant ranks. Let k_r=max_x q_r(x), and g_r the unrestricted maximum role-r chain width. Always k_r<=g_r.

Consider any compatible triple of nonempty role chains. Fix one role r, let x be its first root and y its last root in the increasing order of stages r,r+1. These two stages weakly increase from x to y (strictly if distinct), and the remaining stage r+2 weakly decreases, because the strict stage orders disallow a unanimously increasing pair.

Suppose the width of partner role r+1 exceeds q_(r+1)(x). By compatibility, every member of that partner has stage r+1 >= stage r+1(y) >= stage r+1(x). If its last stage r+2 were <= stage r+2(x), the whole chain would lie in the local suffix/prefix rectangle of x for role r+1; its width would be <=q_(r+1)(x), contradiction. Thus its last stage r+2 is strictly above that of x.

Symmetrically, if the width of partner role r+2 exceeds q_(r+2)(y), its first stage r+2 must be strictly below that of y. Indeed all its members have stage r <= stage r(x) <= stage r(y); if the first stage r+2 were >= that of y, the whole partner would lie inside y's local rectangle for this role.

These two strict conclusions cannot both hold: the shared outer-to-next comparison between the partners requires the last stage r+2 of role r+1 to be <= the first stage r+2 of role r+2, whereas stage r+2(y)<=stage r+2(x). Consequently every compatible triple satisfies the endpoint-specific disjunction

  width_(r+1) <= q_(r+1)(x) OR width_(r+2) <= q_(r+2)(y).     (1)

This uses inclusive chain endpoints and shared-root copies correctly; equality cases are allowed on the bounded side. Nonnegative widths do not affect the strict rank argument.

In particular, **at most one of the three positive coordinates of any actual direct-body point can exceed its global local-capacity maximum k_r**. If two exceeded their respective maxima, apply (1) with the third role as the fixed nonempty chain. A dominated positive point likewise cannot exceed in two coordinates because its compatible chain witness would do so.

Hence the true direct body in the nonnegative octant is contained (on its positive portion) in the union of the three anchored boxes

  union_r [0,g_r]_[r] × [0,k_(r+1)]_[r+1] × [0,k_(r+2)]_[r+2].

For integer widths, taking positive lattice cells, or for arbitrary real widths taking Lebesgue volume, gives the exact universal upper formula

  |D^+| (or Vol D) <=
     k0*k1*k2 + sum_r (g_r-k_r)* product_{s!=r} k_s
     = sum_r g_r * product_{s!=r} k_s - 2*k0*k1*k2.          (2)

The base box and three separate positive extensions are disjoint up to boundaries, which proves the counting/volume expression. This is an upper bound, not an assertion that every point in these boxes is feasible.

## Any compatible pair extends to a third singleton (unit case)

For two cyclically consecutive roles r and r+1, take any compatible nonempty chains of those roles. Let x be the first root of role r and z the last root of role r+1. The shared comparison ensures stage r+1(z)>=stage r+1(x). To add a role r+2 singleton w, we need stage r+2(w)>=stage r+2(z) and stage r(w)<=stage r(x). If stage r+2(z)<=stage r+2(x), choose w=x. Otherwise z and x differ and strictness of the stage orders gives both stage r+1(z)>stage r+1(x) and stage r+2(z)>stage r+2(x). Consistency excludes unanimous increase, so stage r(z)<stage r(x); choose w=z. In both cases the required two comparisons hold. Different copies at one root are allowed.

Thus every feasible compatible pair of positive counts extends to a full unit degree triple with the other coordinate equal to one. The corresponding positive face of D is exactly the unconstrained compatible-pair count body. This also holds for positive integer partner widths at the chosen singleton root, but the unit form is what is needed here.

## Exact consequences

In the unit all-local-one class k0=k1=k2=1, (2) bounds the direct body by the three positive axis sticks through (1,1,1). Conversely each stick is present: a role-r chain of any length <=g_r can be paired with a singleton at its last root in role r+1 and at its first root in role r+2, since the remaining stage decreases along the chain. Hence

  D^+ is exactly the union of the three sticks;
  |D^+|=g0+g1+g2-2.

Combined with the independently proved three-opposing-forest leaf lemma, this gives the exact-scope global N<=|D^+| result and an exact description of the body, not just one lower subshape.

If only k1=k2=1, the direct body lies entirely in the union of the positive faces where coordinate1=1 or coordinate2=1. By the pair extension lemma, these faces are exactly the role0–role1 and role2–role0 compatible-pair count bodies. Their intersection is precisely the role0 stick of g0 cells. Consequently
  |D^+|=|D^+_{01}|+|D^+_{20}|-g0.
This is an exact reduction for the two-forest class, to be combined with the separate lower count argument.

## Exact controls

The checker tests arbitrary seeded actual additive stocks with integer weights, and all consistent strict unit rank triples through n=6. It checks the two-exceeder exclusion at every common cutoff; independently enumerates role chains and their exact partner staircase cut widths to test (1); and directly checks every feasible positive pair of maximum cut counts has the third-singleton degree. The all-local-one exact-axis and two-forest slab assertions are also independently tested from the computed body. The all-size proofs above do not rely on the finite checks.
