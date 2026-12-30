# Degree-independent anchor-tuple cancellation for finite Boolean function spaces

Pure finite-dimensional algebra addendum to Graph's bounded-generator-derivative-alphabet quadratic cancellation theorem and C3's native anchor-tuple theorem. The structural shared-overlap-to-ordinary-bank existence implication in fact needs no degree bound. This note does not extend the quadratic affine guard-cell acquisition algorithm to arbitrary functions.

## 1. Exact translation operators and image-intersection fact

Let V=GF(2)^d and F all functions V→GF(2), a finite-dimensional vector space. Let Q≤F be spanned by a finite specified list of functions f_j, now of arbitrary degree or no polynomial representation assumption. For v∈V, define T_v by translation and D_v=T_v+I on F. These linear operators commute, D_v²=T_v²+I=0, and T_{u+v}=T_u T_v. Restrict D_v to domain Q with codomain F; set U_v=im(D_v|_Q)^*⊂Q*. This is the space of linear functionals on Q obtained by applying any linear functional on F to D_v f.

For two directions i,j, let C_{ij}:Q→F be the composed difference D_j D_i restricted to Q. Its dual image lies in U_i because each functional of D_j D_i is a functional of D_i. By commutation it also lies in U_j. Thus

im C_{ij}^* ⊂ U_i∩U_j.

No assertion that second differences are constants is required. If (U_i+Z)/Z and (U_j+Z)/Z are direct, then this intersection lies in Z, and hence the whole output map C_{ij} annihilates ann(Z). More specifically, expand D_i in any basis of U_i consisting of shared vectors z in U_i∩Z and private complement vectors w. The composition C_{ij} is obtained by applying D_j to each output coefficient function. The dual image inclusion forces every private coefficient function of C_{ij} to be identically zero: a nonzero one could be detected by some linear functional on F, yielding a dual combination with a nonzero private component modulo Z.

## 2. Common actual guard functions make all pair compositions zero

Assume an independent bank v_i of full derivative ranks <=b and a shared Z of dimension r with mutually direct quotient images, as in the preceding theorem. Each actual generating function f_j is assumed to have at most A distinct derivative functions D_v f_j, including zero. All stabilizer and grouping arguments from the quadratic theorem are purely linear and continue to hold.

For clarity the key anchor step is as follows. Select r actual generators whose evaluations on Z span Z*. For an overlap member with shared rank t and positive private rank, choose t of those anchors restricting independently to its shared space. Normalize shared basis z_{i,a} by dual anchor evaluation, and shift each private basis w_{i,l} to vanish on the anchors. The derivative map is

D_i f = sum_a z_{i,a}(f)a_{i,a} + sum_l w_{i,l}(f)b_{i,l},

with output functions independent, now general members of F, not necessarily affine. Each shared output function a_{i,a}=D_i f_anchor_a is a nonzero actual derivative. Group by ordered anchors and ordered shared output functions, at most binom(r,t)(A−1)^t groups for fixed t.

Inside a group the private output coefficients of D_j D_i vanish by §1. The shared output coefficients are D_j a_{i,a}=D_j a_{j,a}=0: the second equality follows from D_j²=0 and independence of the coefficient-space basis of D_j. Thus D_jD_i vanishes identically on Q for every pair within the group.

For any finite set C of distinct member IDs within a group, expand

D_(sum_i v_i) = product_i (I+D_i) + I.

Every term with two or more difference factors vanishes on Q, since the factors commute and contain a pair known to vanish on Q (apply that pair first). Hence D_(sum_i v_i)|_Q = sum_i D_i|_Q. If the ordered shared tuples sum to zero, all shared terms cancel exactly; the new true derivative has only the original private coefficient functionals, is nonzero by their independence and the nonzero output functions, and has rank at most (b−t)|C|. Disjoint C supports across groups and the already unshared F members give mutually direct full derivative spaces exactly as before.

## 3. Same quantitative existence theorem, no new algorithm

The preceding bounded-alphabet proof now applies verbatim to the remaining ingredients. Zero-private directions lie in W_0(ann Z); at most A^r derivative records on r actual complement generators distinguish its cosets modulo W_0, giving e<=dim W_0+r log_2 A. Both stabilizers are linear because translation invariance is closed under sums.

Within each t-anchor group all normalized shared tuples belong to an affine space of dimension t(r−t) and their sums to a linear space of dimension t(r−t)+1. Greedily remove nonempty zero-sum subsets of size <=2k. No remaining two distinct subsets of size <=k can have equal XOR, giving leftover at most k·2^{[t(r−t)+1]/k} per group. Let

T = k sum_{t=1..min(r,b−1)} binom(r,t)(A−1)^t 2^{[t(r−t)+1]/k},
B = max(b,2k(b−1)).

The ordinary full-direct-sum rank<=B bank optimum (including the full W_0 basis) is at least (h−r log_2 A−T)/(2k). To justify primal independence after appending W_0, the nonzero direct dual supports permit, for any selected direction, a polynomial/function f with a nonzero derivative on that direction but zero on all others. A relation modulo the stabilizer would contradict invariance under the sum of all others. This argument is degree-independent.

For fixed A,b,C,alpha with h>=alpha d, r<=C log_2 d, choose fixed integer k>C(b−1). Then T=o(d), so a constant-fraction-size ordinary bank of constant rank cap exists. No knowledge of an actual comparator is asserted. A sufficient abstract source of bounded alphabets even for nonquadratic functions is that each generator depends on at most ρ binary linear readouts: shifting v only changes the readout tuple by one of at most 2^ρ values, so there are at most 2^ρ distinct derivatives.

The earlier actual acquisition of bounded-rank derivative directions via affine guard cells and small-minor witnesses relied on quadratic polar structure to make derivative maps affine on those cells. That acquisition is not established here for arbitrary functions. This addendum is strictly a degree-independent existence and translation-algebra theorem under measured bounded alphabets and a favorable-bank comparator. It makes no generic favorable-bank, physical, algorithmic, or complexity claim.
