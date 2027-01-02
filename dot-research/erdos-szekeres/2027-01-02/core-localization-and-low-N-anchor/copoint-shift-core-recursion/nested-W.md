# Strengthened core-baseline induction closes all same-role nested shifted insertions

Let W(X)=K(T(X))+|U(X)|, with U the geometric interior-core union and T its separated complement. On no-coherent X the desired core-loss law is K(X)≥W(X). The stronger one-sided shifted target is
  K(Shift(A,B;h))≥W(A)+K(B)
for arbitrary no-coherent A,B. Previous proof §5 identifies this with the strengthened clipped criterion for nonseparated outer A, and settles every separated outer A.

Suppose a nontrivial outer stock itself decomposes as A=Shift(X,Y;j) after the **same role orientation** as the future insertion of B. Assume the future B d-interval is inserted at a gap within the Y interval in A, including either immediate boundary gap. Then associativity of the explicit shifted rank operation gives
  Shift(A,B;h)=Shift(X,Z;j),   Z=Shift(Y,B;k),
where k is the corresponding gap of Y. Indeed both constructions put X entirely F0-below Y below B, with unchanged internal orders and B occupying the same subgap of Y inside the original X gap; these data determine all three coordinate orders. We prove the stronger one-sided target for this nested case **conditionally only on the same stronger target for the two smaller outer stocks X,Y and arbitrary inserted stocks**. X,Y are smaller than A, while Z need not be; the induction parameter is outer-stock size.

Case 1: the original X gap j is nonseparating. The exact core recursion yields U(A)=U(X)∪Y and T(A)=T(X), so
  W(A)=W(X)+|Y| ≤ W(X)+W(Y),
since T(Y) is separated and K(T(Y))≥|T(Y)| (and |U(Y)|+|T(Y)|=|Y|). By the conditional induction for smaller outer X and Y,
  K(Shift(X,Z;j)) ≥ W(X)+K(Z)
                    ≥ W(X)+W(Y)+K(B)
                    ≥ W(A)+K(B).

Case 2: the original X gap j is separating. It forces U(X)=empty and U(A)=U(Y), T(A)=Shift(X,T(Y);j). The exact separating-gap formula of the companion proof gives
  W(A)=W(Y)+F_{g0(T(Y))}(X),
  K(Shift(X,Z;j))=K(Z)+F_{g0(Z)}(X).
Since T(Y)⊂Y⊂Z under the natural coordinate-order identification, global ordinary0 height is nondecreasing and g0(Z)≥g0(T(Y)). The proved monotonicity of F in a separating gap gives the same desired bound after applying the smaller-outer-stock induction to Z=Shift(Y,B;k).

Thus the stronger W induction need not struggle with same-role nested insertion: the earlier separated-outer theorem plus this calculation reduces that part to smaller instances. In particular, any eventual proof for the remaining shifted configurations suffices to propagate through arbitrarily long chains of such nested insertions.

The scope is exact. The argument does not cover a future B inserted in a *distinct gap of X* outside the Y interval (then the two inner insertions are siblings and their F0 order cannot be reversed), nor a decomposition of A that first requires a different cyclic rotation of the roles. It also does not independently establish the stronger target for the smaller outer X,Y; those are the explicit induction hypotheses. No unproved Q superadditivity is invoked.

The simpler |A|-target counterpart is related to the C4 independently proved nested Q-area composition. The present result retains K(T(A))+|U(A)|, with exact treatment of the possibly larger separated-skeleton contribution in Case 2.
