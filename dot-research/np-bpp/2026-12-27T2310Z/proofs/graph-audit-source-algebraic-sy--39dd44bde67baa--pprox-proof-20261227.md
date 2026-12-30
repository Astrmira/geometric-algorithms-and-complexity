# Algebraic rank-bank boundary and universal random constant-rank approximation

## 1. Exact affine-code equivalence despite sparse variable-edge graph

This is an ALGEBRAIC coefficient-bank control only, not a construction of actual verified physical dominance tables. Take an arbitrary finite affine binary code C={a_0+L lambda: lambda∈F2^p}⊆F2^m (a_0 actual given vector, L actual given binary matrix, redundant parameters harmless). Define the symmetric diagonal-one affine matrix family

    A(lambda) = direct sum over i=1,...,m of [[1,a_i(lambda)],[a_i(lambda),1]].

Each two-by-two block has rank two when its off-diagonal bit is zero (identity), and rank one when that bit is one (all-ones nonzero matrix). Thus for every parameter, exactly

    rank A(lambda) = 2m − wt(a_0+L lambda).

In particular maximizing its rank is EXACTLY equivalent to minimizing Hamming weight in the supplied affine code. Given an optimal rank parameter one obtains the minimum-weight codeword by the same affine evaluation, and conversely. This is a deterministic elementary equivalence, not relying on an unproved complexity hypothesis or source reduction.

The graph of variable off-diagonal entries here is a disjoint matching (some edges may be constant and then absent), with maximum degree one, pathwidth at most one and no connected component larger than two. Yet arbitrary affine coupling of its edge parameters is retained. Thus small width, sparse degree, or small connected components of the VARIABLE-EDGE GRAPH alone do not remove a general minimum-weight affine code problem from algebraic rank-bank acquisition. The earlier exact matching-degree bound uses its maximum matching cardinality (which may be m), not merely its graph sparsity. No claim that this arbitrary code-coupled bank has a physical exact-one dominance representation is made, and no hardness lower on actual response acquisition or any solver follows. It is a scope boundary for purely algebraic generalizations.

## 2. Universal random constant-factor rank approximation

Let any nonempty affine family of binary matrices (symmetric diagonal-one or otherwise) be parameterized A(lambda)=A_const+linear(lambda) for lambda∈F2^p. Let R=max_lambda rank A(lambda) and choose a maximizing lambda*. Draw independent uniform lambda_1,lambda_2. The third parameter lambda_3=lambda_1+lambda_2+lambda* is also uniform marginally (no independence among all three is needed). Over characteristic two, the exact affine identity is

    A(lambda_1)+A(lambda_2)+A(lambda_3)=A(lambda*),

because three copies of the constant yield one and the parameter sum is lambda*. Matrix rank subadditivity therefore gives pointwise

    R <= rank A(lambda_1)+rank A(lambda_2)+rank A(lambda_3).

Taking expectations yields E rank A(lambda)>=R/3 for one uniform parameter. If R=0 the assertion is trivial. If R>0 let P denote Pr[rank A(lambda)>=R/6]. Every rank is at most R, and on the complementary event it is below R/6. Thus

    R/3 <= E rank <= P R + (1−P) R/6,
    P >= 1/5.

Independent uniform sampling O(log(1/epsilon)) times and retaining the highest actual observed rank returns rank at least R/6 with probability at least 1−epsilon, in polynomial arithmetic time once the full affine parameter chart is acquired. Every returned rank is checked exactly; the approximation guarantee only concerns comparison to the unknown maximum. This does not guarantee small nullity even when maximum rank is full, nor does it optimize the exact rank objective. In a separately certified actual symmetric dominance-function chart, any sampled bank is valid for the earlier principal-pivot physical response-preserving compression independently of whether the approximation succeeded. No false physical conclusion follows from the random rank procedure itself; cap failures still require UNKNOWN.

The stronger earlier conditional optimal-rank acquisition uses degree≤k of principal determinant Boolean functions and 2^k sampling; this constant approximation uses neither that degree bound nor matrix symmetry but is correspondingly much weaker. No uniform useful gain for the original native promise is asserted. No raw stock or actual physical carrier was constructed for this algebraic scope note.
