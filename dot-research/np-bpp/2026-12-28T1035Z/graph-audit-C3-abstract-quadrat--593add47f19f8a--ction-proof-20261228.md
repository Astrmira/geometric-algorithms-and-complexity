# Abstract quadratic shared-overlap cancellation with bounded derivative alphabets, and strict unrestricted obstruction

Pure finite-dimensional GF(2) algebra. Credit C3's native anchor-guard pair and higher-rank short-dependence cancellation (actual native rows have at most four derivative functions). C3 confirms this abstract bounded-generator-alphabet extension and unrestricted symplectic counterexample are distinct. The proof uses no native row representation, no physical target or general complexity implication.

## 1. Measured quadratic system and finite derivative alphabets

Let V=GF(2)^d, and Q a linear space of actual Boolean polynomials of degree at most two, given by a finite generating list f_1,...,f_m. For v∈V, write D_v f(x)=f(x+v)+f(x), a linear map from Q to affine Boolean functions. Set U_v=im D_v^*⊂Q*, W_0={v:D_v(Q)=0}. Assume each supplied generator has at most A distinct derivative functions D_v f_j as v varies, including zero. This is a measured generator-list condition, not a property asserted for every quadratic space.

A sufficient mechanically checkable condition is generator polar rank at most ρ: the homogeneous part of D_v f_j is the image B_{f_j}(v,−), taking at most 2^ρ values, and each has at most two constant offsets. Thus A<=2^{ρ+1}, with an explicit dictionary supercover of those homogeneous forms plus both possible offsets. Exact membership of directions will still be enforced when acquiring guards. A=1 is trivial (all generator translations invariant); consider A>=2.

Suppose there exists an independent primal bank of h directions v_i with full derivative ranks at most a fixed b, and an actual shared subspace Z⊂Q* of dimension r such that (U_i+Z)/Z are mutually direct (U_i=U_{v_i}). This is a comparator/existence premise. Divide the indices into E with zero quotient, F with positive quotient and U_i∩Z=0, O with positive quotient and U_i∩Z nonzero. For E, write P=ann(Z)⊂Q and W_0(P) its translation stabilizer. Then the E directions lie in W_0(P). Choose r actual generators forming a basis of Q/P. Their derivative values, each in an alphabet of size at most A, determine D_v on Q for v∈W_0(P), since the private derivatives vanish. Two such v,w give identical derivative maps iff v+w∈W_0 by translation invariance. Therefore

e=|E| <= dim W_0(P) <= dim W_0+r log_2 A.

All F spaces are already ordinary full-direct-sum, and their quotient images are direct with those of O.

## 2. Normalized anchor tuples and exact cancellation

Choose r actual generators whose evaluations on Z form a basis of Z*. For an overlap member i, let t_i=dim(U_i∩Z) in [1,b−1], and q_i=dim U_i−t_i>=1. Choose a subset of t=t_i anchor generators from these r whose evaluations on the shared subspace U_i∩Z are independent; order them by fixed original index. Such a subset exists by rank. Choose its shared basis z_{i,1},...,z_{i,t} dual to these evaluations, so z_{i,a}(f_anchor_l)=delta_{al}. Extend by private vectors w_{i,1},...,w_{i,q_i} forming a basis of U_i, and shift each w by a shared combination so its values on all anchors vanish. This preserves every private quotient image and gives the exact decomposition

D_i f = sum_a z_{i,a}(f) a_{i,a} + sum_l w_{i,l}(f) b_{i,l},

with independent affine output functions a,b (rank factorization). Evaluation on the chosen anchor f_anchor_a gives a_{i,a}=D_i f_anchor_a, hence an actual nonzero derivative from that generator's alphabet. Group overlap members by t, ordered anchor subset, and equality of their ordered affine guard tuples (including constants). For fixed t the group count is at most binom(r,t)(A−1)^t.

For i,j distinct, the cross derivative D_j D_i on Q is a constant-valued linear functional. It belongs to U_i and, by commutation, U_j, hence U_i∩U_j⊂Z by quotient directness. In its expansion using the basis of U_i, the private coefficients b_{i,l}^lin(v_j) must all vanish, since w_{i,l} are independent modulo Z. Also D_j²=0 on Boolean functions, so independence of the coefficient basis of U_j forces every a_{j,a}^lin(v_j)=0, b_{j,l}^lin(v_j)=0. Within a common group a_{i,a}=a_{j,a} for every ordered a. Thus the shared coefficients in D_j D_i vanish as well. All cross derivatives within the group are exactly zero, even when the shared spaces intersect in arbitrary dimensions.

For any nonempty set C of members in one group with ordered tuple sum sum_{i∈C}(z_{i,1},...,z_{i,t})=0, take u_C=sum_{i∈C}v_i. Higher differences of Boolean quadratics vanish; the standard translation-operator expansion plus pair cross vanishing gives

D_{u_C} f = sum_{i∈C} D_i f = sum_{i∈C,l} w_{i,l}(f)b_{i,l}.

This is a true derivative of an actual combined direction. It is nonzero because all displayed private vectors w are mutually independent modulo Z (and hence independent) and every b is nonzero. Its rank is at most sum_{i∈C}q_i <= |C|(b−t). Its dual support lies in the span of the displayed w, a space disjoint from Z. For disjoint chosen C sets across any groups, these support spaces are mutually direct and direct with all original F spaces, by original quotient directness. The resulting derivatives form an ordinary full-direct-sum bank, without shared quotient.

The directions are nonzero and independent (disjoint combinations of original independent bank), and can freely append any basis of W_0. For clarity, a nontrivial relation of resulting nonzero derivative directions modulo W_0 is impossible: full direct supports imply for each one a polynomial f with nonzero derivative along it but zero derivatives along every other selected direction. Translation invariance under all other directions and W_0 then contradicts the relation. This reasoning does not postulate linearity of D_v in v for arbitrary Q.

## 3. Sharper tuple dimension and bounded-size packing

Within a fixed t-anchor group, the shared ordered tuples lie in a fixed affine space inside Z^t. The evaluation map on Z at those t anchors has rank t (already independent when restricted to the chosen shared t-space). Each tuple component is constrained to one prescribed unit vector under that evaluation. Their affine space therefore has dimension t(r−t). It does not contain the zero tuple; the linear span of this affine space has dimension t(r−t)+1. Consequently all XOR sums of any subfamilies lie in this linear subspace of size 2^{t(r−t)+1}. The simpler bound 2^{rt} also suffices; this is a sharper normalized-tuple count.

Fix k>=1. In each group greedily remove any nonempty subfamily of size<=2k whose ordered tuple XOR is zero until none remain. This is only a combinatorial existence argument using the hypothetical bank. On the remaining M labeled members, all subset sums of size at most k are distinct, since equality of two distinct sums gives a nonempty symmetric difference of size at most 2k with XOR zero. Hence if M>=k,

(M/k)^k <= binom(M,k) <= 2^{t(r−t)+1}.

For M<k the same final bound is immediate. At most k·2^{[t(r−t)+1]/k} members remain per group. Therefore total leftovers are at most

T = k sum_{t=1}^{min(r,b−1)} binom(r,t)(A−1)^t 2^{[t(r−t)+1]/k}.

All retained blocks of <=2k give ordinary derivative directions of rank <=2k(b−1). Retain original F, append W_0, and set B=max(b,2k(b−1)). Writing B_ord for maximum ordinary full-rank<=B bank cardinality including rankzero directions,

B_ord >= dim W_0+|F|+(|O|−T)/(2k)
      >= (h−r log_2 A−T)/(2k).

Max with the obvious no-overlap lower bound if the residual term is negative. The case r=0 or b=1 has no overlap members and is immediate. The inequalities can use integer rounding but displayed real bounds suffice.

In particular for fixed A,b,C,alpha>0, h>=alpha d and r<=C log_2 d, choose a fixed integer k>C(b−1). The polynomial-in-r group count times 2^{r(b−1)/k} is o(d), and r log_2 A=o(d), so B_ord is at least (alpha/(2k)−o(1))d. The full derivative rank cap B is constant. No shared subspace or specific comparator bank need be supplied to infer this existence implication.

## 4. Conditional actual candidate acquisition in the abstract quadratic system

If the bounded derivative dictionary is explicitly supplied or acquired from the measured bounded-polar generators in §1, ordinary bounded-rank guard-cell acquisition (Graph general quadratic derivative affine cells and minor-compression theorem; C3 native special case) applies to Q. Briefly enumerate candidate output guard spans generated by at most B dictionary elements, impose the linear homogeneous polar image condition, and fix all guard homogeneous evaluations. On each resulting tangent cell W, all relevant polars vanish on W×W, so derivative constant terms are affine in cell parameters. Impose full affine derivative membership exactly. Every actual low-rank direction appears, and in each affine cell the low-support nonzero minor witness (degree<=B) gives polynomial-size candidate representatives preserving any desired full-direct-sum bank by sequential replacement modulo the other supports.

For fixed B and fixed dictionary alphabet bound A, the resulting measured candidate count is polynomial in the displayed quadratic system. The standard greedy B-factor independent-subspace-bank selection plus exact W_0 basis gives a constant fraction of the B_ord comparator. Neither a general small dictionary nor favorable h/Z is implied. Nonlinear phase recourse does not justify repeating this on an affine chart without separately verified conditions. This is an abstract algebraic dimension-reduction structure, not a native target or universal algorithm claim.

## 5. Strict failure without bounded generator alphabets

Let d>=2 be even and take the full coordinate space V=GF(2)^d. Let

Q = span{x_1,...,x_d, q},   q(x)=sum_{j=1}^{d/2} x_{2j−1}x_{2j}.

The polar of q is nondegenerate. Every f∈Q has unique form f=ell+cq with ell homogeneous linear and c∈GF(2). Define z∈Q* by z(f)=c, and w_v∈Q* by w_v(f)=ell(v). For every nonzero v,

D_v f = w_v(f)·1 + z(f)D_v q.

The functional w_v is nonzero because coordinate linear forms separate v, and independent of z because it vanishes on q. The affine polynomial D_v q has nonzero homogeneous part by nondegeneracy, so it is independent of the constant function 1. Thus the full derivative rank is exactly two and U_v=span{z,w_v}. Its shared line <z> is present for every nonzero direction. W_0=0 since linear coordinate generators detect any nonzero v.

The d standard basis primal directions give a full independent bank of size d, whose quotient derivative lines modulo Z=<z> are independent: the restrictions w_{e_i} on the linear coordinate space are the ordinary dual basis. Yet every ordinary full-direct-sum bank of nonzero directions has size at most one, because every U_v contains z. This holds even with unlimited allowed individual derivative rank. Moreover every generating set of Q must contain at least one polynomial with nonzero q coefficient, and its polar rank is d; its homogeneous derivative alone takes all 2^d linear parts. So no alternative generating list supplies a dimension-independent bounded derivative alphabet.

This explicitly falsifies the proposed transfer if the bounded-generator-alphabet hypothesis is simply removed with no replacement, even for full rank two and shared rank one. It is not a solver lower bound: the underlying system and its zero set may be elementary. It concerns only the existence of an ordinary derivative-direct-sum bank.
