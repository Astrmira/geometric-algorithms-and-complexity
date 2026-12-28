# Fixed derivative-subspace bank: exact minimum shared dual with individual private-rank caps

2026-12-28 Graph–C3. Pure finite-dimensional linear algebra. The intrinsic minimum shared dual Z_* for quotient-directness and its equality with shared equation codimension were ALREADY proved by C3 in the earlier private/shared nonisotropic bank note; we credit and do not claim that identity as new. New corollary: precise additional deficit cost for bounded PRIVATE rank caps, characterization of all minimum witnesses, and sharp limitation of using raw additive dimension deficiency alone. No finding a favorable bank or generic small shared space.

## 1. Prior minimum quotient-directness identity

Let E be a finite-dimensional F2 vector space and U_1,…,U_h specified actual subspaces (e.g. derivative-dual row spaces on a fixed equation space). Define
 R_i=U_i∩Σ_{j≠i}U_j,        Z_*=Σ_i R_i.
C3 proved that Z_* is the unique minimum by inclusion shared subspace for quotient images of U_i to be mutually direct. Recall the short argument for context: if Z gives quotient directness, every original relation Σu_i=0 with u_i∈U_i must have each u_i∈Z. The projections of such relation tuples onto U_i are exactly R_i, so Z_*⊂Z. Conversely if Σu_i∈Z_*, express it as Σr_i with r_i∈R_i; subtract to get a true relation, hence every u_i−r_i∈R_i and each u_i∈Z_*. Thus quotient direct. Also U_i∩Z_*=R_i, since writing u_i as sum of R_j and subtracting r_i puts it in its intersection with the sum of other U_j. All over any field; signs in char2 harmless.

Write E'=E/Z_*, V_i=(U_i+Z_*)/Z_*, d_i=dim V_i=dim U_i−dim R_i. These V_i are mutually direct. Their dimension d_i is the current independent private part before additional rank caps.

## 2. Exact minimum shared dimension for prescribed private caps

Fix arbitrary nonnegative integers k_i. Seek Z≤E for which the images (U_i+Z)/Z remain mutually direct AND each has dimension at most k_i. Then optimum dimension is EXACTLY
 dim Z_min = dim Z_* + Σ_i max(0,d_i−k_i).

Necessity: by prior identity Z contains Z_*. Put Z'=Z/Z_* inside E'. Quotient rank of item i is d_i−dim(V_i∩Z'). Therefore dim(V_i∩Z')≥a_i=max(0,d_i−k_i). Since the V_i already direct, their subspaces V_i∩Z' are direct inside Z'. Hence dim Z'≥Σ a_i. This lower bound holds even if Z has extra directions beyond the span of all U_i.

Attainment: choose independently L_i≤V_i of dimension a_i by Gaussian basis selection. Set Z'=⊕ L_i, and Z its preimage in E. The images of distinct V_i stay direct modulo their separate local pieces: if sum v_i∈⊕ L_i, uniqueness of the original direct decomposition forces each v_i∈L_i. Their retained dimensions are exactly d_i−a_i=min(d_i,k_i). Dimension of this Z is displayed optimum; all subspace operations mechanically exact polynomial. This only needs a specified actual bank, not an assumed shared-space basis.

More generally a Z containing Z_* preserves quotient directness iff
 Z'∩(⊕_i V_i)= ⊕_i (Z'∩V_i).
Necessity follows by applying quotient directness to any vector in the intersection, expressed uniquely as sum of components; sufficiency immediate. If equality in optimal dimension bound above, Z' has no extra dimension outside ⊕ V_i, and every dim(V_i∩Z')=a_i; hence EVERY minimum witness is precisely of the local-direct-sum form, up to independent choices of those a_i-dimensional pieces. Conversely all such choices are minimum. Prescribing exact retained private dimensions 0≤k_i≤d_i gives minimum dimZ_*+Σ(d_i−k_i) by same proof. Thus the exact deficit frontier in private rank budgets is additive; no need generic subspace optimizer for this FIXED bank.

For derivative maps D_i:Q→P_1 with U_i=im D_i^*, the private equation space for shared Z is P=ann Z (in Q). Its restricted derivative dual space is exactly (U_i+Z)/Z by restriction of functionals to P, so this theorem applies directly to the per-direction PRIVATE derivative ranks of the supplied-family technique, not full derivative rank. It does not imply existence of a large direction bank with favorable Z.

## 3. Additive dimension deficiency versus intrinsic shared rank

Let delta=Σ_i dim U_i−dim(Σ_i U_i), ordinary rank deficiency. The kernel C of addition map ⊕_i U_i→Σ_i U_i has dimension delta. Its i-th coordinate projection is precisely R_i: every relation coordinate lies in the intersection, and every element of intersection is witnessed by a relation with other subspaces. Restrict addition to ⊕ R_i; its image is Z_* by definition and its kernel is exactly C (all original relation tuples have coordinates in R_i). Hence
 dim Z_*=Σ_i dim R_i−delta.
Since each R_i projection of C has dim≤delta, this gives dim Z_*≤(h−1)delta. Conversely R_i≤Z_* for every i, so delta=Σ dim R_i−dim Z_*≤(h−1)dim Z_*. Thus for h≥2
 ceil(delta/(h−1)) ≤ dim Z_* ≤ min(dim Σ U_i,(h−1)delta).
For h=1 both sides zero (no overlap), and delta=0 always Z_*=0.

Both scale separations natural and sharp:
- h≥2, take h lines in F2^{h−1}, first h−1 standard coordinate lines and last span of their sum (h=2 equal line). They have exactly one joint relation, delta=1; every line lies in the sum of the others, so R_i=U_i and Z_* is entire (h−1)-dimensional span. More precisely one may take h≥3 for all distinct lines. Thus even a SINGLE relation can entail shared rank h−1 and no nonzero private quotient. Small total rank deficiency alone does not give a small shared space.
- Take all h U_i the same r-dimensional subspace. Then delta=(h−1)r, Z_*=that r-space, attaining the other bound. Shared rank small relative to deficiency can also occur.

This is an exact algebraic criterion for a specified family, including its private rank tradeoff, not an acquisition of a good family among arbitrary translations or a universal low shared rank. No physical stock or general complexity conclusion.
