# Tight maximum cup paths between positive offsets cross a zero pivot

## Theorem

Consider an actual finite GP no-four-cap legal stock, with backward A,lambda,e and genuine geometric type1/type2. Let i<j both have positive offset e_i>lambda_i and e_j>lambda_j. If their cup envelope is tight,

    U_ij = e_j-lambda_i,

then every maximizing real cup path i=i0<...<iL=j contains an internal actual zero vertex v (e_v=lambda_v). For that vertex,

    U_iv = e_v-lambda_i,
    U_vj = e_j-lambda_v.

No fee-one assumption is needed on v for this general statement. In the weak-anchor family it is necessarily an actual weak zero h_r between the endpoints, so every blocker between positive offsets has a genuine weak-zero separator.

## Proof

Every first edge satisfies A_i,i1>=lambda_i+1 by definition of lambda. Every subsequent true cup turn increases A by at least one, and the final incoming A at j is <=e_j. With path length L=e_j-lambda_i all inequalities are equalities:

    A_(i_(k-1),i_k)=lambda_i+k for k=1,...,L.

At i, any type2 outgoing edge would have A>=e_i+1>lambda_i+1, not equal to the first level. Thus the first edge is actual type1. At j, any type1 incoming edge would have A=lambda_j<e_j, not equal to the final level. Thus the last edge is actual type2. Somewhere in the actual path there is a first transition from a type1 edge into v to a type2 edge out of v. The incoming type1 state equals lambda_v, and the next tight-level state is lambda_v+1. The outgoing type2 inequality gives that state >=e_v+1, hence lambda_v>=e_v. Since lambda<=e, equality v is a true zero.

If this pivot occurs at step k, lambda_v=e_v=lambda_i+k. Prefix length k=e_v-lambda_i saturates its cup envelope, suffix length L-k=e_j-lambda_v saturates the other. The actual U ranks equal those lengths by the general upper envelope. This proves both claims, including multiple possible pivots, without assuming any unexamined zero-to-zero turn.

## Additional exact consequences

1. If source i is saturated S_i=lambda_i and the pivot v is weak E_v=e_v=lambda_v (in particular any weak-anchor h_r), then C_iv=1. Otherwise pair legality and U_iv=e_v-lambda_i demand E_v-S_i>=e_v-lambda_i+1, impossible. Every saturated source of a tight blocker must therefore have its cap detour avoid creating a cap to each weak zero pivot of its maximizing tight cup path.
2. More explicitly let r=lambda_v=e_v be such a weak zero pivot and let k be any actual cap witness i,k,j for the blocker, with k<v. Its edge i→k is type2 A>=e_i+1. If e_i+1>=r=e_v, then A_k,v<=e_v=r, so cup i,k,v is impossible (real cup requires increase A by1), hence cap contradicts item 1. Thus for a saturated source, any cap detour that lies before that weak pivot forces r>e_i+1. Equivalently at any such tight reachable weak pivot within one absolute layer of e_i, every cap witness to the final blocker target lies after the pivot.
3. In a weak-anchor family, every positive-offset blocker i→j (U=e_j-lambda_i,C=2) crosses an actual weak-zero anchor, with r strictly after the physical gap of i and at or before that of j. In particular no blocker edge has both positive-offset endpoints inside a single weak gap. This also follows from the genuine valley-permutation model in such a gap: along a descending leg lambda increases, along ascending leg e increases; at a valley pivot v positive d, the cup length is at most (lambda_v-lambda_i)+(e_j-e_v)=e_j-lambda_i-d_v<e_j-lambda_i.

These are structural restrictions on the realized blocker graph and its cap-detour order. They may support a flow split by actual weak zero separators, with the prefix cup length r-lambda_i and suffix length e_j-r both full. They do not alone compensate weights across multiple separators or establish full weighted W.
