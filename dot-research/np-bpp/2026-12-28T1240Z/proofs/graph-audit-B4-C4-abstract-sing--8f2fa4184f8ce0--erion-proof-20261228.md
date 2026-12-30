# Exact real semantic cut rank of one quadratic Boolean condition

2026-12-28, Graph/B4/C4. Pure Boolean polynomial and rational matrix algebra. Stronger than a crossing-polar-rank upper bound: exact correction to the Walsh-character cut rank for a SINGLE quadratic equation. Distinct from multi-output quadratic cut-signature DP and point-feature atom geometry. No generic extension to multiple equations or native solver claim.

## 1. Crossing polar rank determines the signed matrix rank

Let a in GF2^u and b in GF2^v be disjoint actual binary coordinate shores. A single degree<=2 squarefree Boolean polynomial after moving constants can be written

  Q(a,b)=c+Q_X(a)+Q_Y(b)+a^T B b,

with c in GF2, Q_X,Q_Y each degree<=2 and zero constant, B an arbitrary u by v matrix over GF2. We consider support Q=0 (requiring Q=1 is equivalent after toggling c). Let H(a,b)=(-1)^{Q(a,b)}, J the allones matrix of actual assignment pairs, and Boolean membership matrix M=(J+H)/2. The semantic real cut rank is rank_Q M.

Put t=rank_GF2 B, R=2^t. Find a rank factor B=P D^T over GF2 with P full column rank t, D full column rank t (choose a column basis and coefficient matrix). Define quotient coordinates alpha=P^T a in GF2^t, beta=D^T b in GF2^t. Both maps onto. Then the mixed pairing equals alpha dot beta. The matrix of mixed characters on all assignments is formed from the R by R Walsh matrix W with W(alpha,beta)=(-1)^{alpha dot beta}, repeating each row/column on its corresponding fiber. Its rank exactly R follows from W W^T=R I (sum over nontrivial binary characters vanishes), and every quotient value occurs. Multiplying rows by (-1)^{Q_X(a)}, columns by (-1)^{Q_Y(b)}, and global sign sigma=(-1)^c does not change rank. Thus rank H=R, and rank M differs by at most one because J is rank1. The following gives the exact case, including possible rank drop.

## 2. Detect the two allones column/row memberships

Write U=allones vector on X assignments, V=allones vector on Y assignments, so J=UV^T. Column space of the bare mixed Walsh matrix consists of ALL rational functions of alpha=P^T a alone: it has rank R and those R-dimensional fiber-constant vectors exactly. Multiplication by Q_X sign diagonal transforms that column space; column signs and global sign don't affect it. Hence

  U in col(H) iff (-1)^{Q_X(a)} is constant on every fiber of P^T
              iff Q_X factors through alpha.

Similarly V lies in row(H) (regarded as column of transposed H) iff Q_Y factors through beta=D^T b. The respective kernels are ker(B^T) and ker(B), since the other factors injective.

These are mechanically polynomial tests on input quadratic coefficients, not enumeration of all assignments. For any h in a basis of ker P^T, the derivative Q_X(a+h)+Q_X(a) is affine linear with linear part the local polar form evaluated at h. Test all its coefficients and its constant Q_X(h)+Q_X(0) zero. If true for basis elements, the associated translations preserve Q_X, hence all sums of basis elements preserve it. Conversely factoring implies each tested derivative identically zero. Thus exact factor-through condition. Analogously Q_Y. When factoring holds, the induced polynomial on quotient coordinates still has degree<=2: choose a linear section of the surjective quotient map and substitute. Denote those induced polynomials Qtilde_X(alpha),Qtilde_Y(beta).

## 3. General rational rank-one update lemma and all cases

For any rational matrix H of rank R and nonzero column vectors U,V, consider H+UV^T. Choose invertible changes of row and column coordinates putting H into block form [I_R,0;0,0]. The transformed U,V have decompositions (u_1,u_0),(v_1,v_0); u_0=0 iff U in col H, and v_0=0 iff V in row H. Rank is invariant under these changes.

If BOTH u_0 and v_0 nonzero, rank=R+1. One way to see this exactly: restrict columns to the first R coordinates and one extra direction with v_0 dot x_0=1. The output on this (R+1)-dimensional domain is (x_1,0)+(u_1,u_0)(v_1 dot x_1+s). If output zero, its lower block gives v_1 dot x_1+s=0 because u_0 nonzero; then x_1=0,s=0. Thus rank>=R+1, and rank-one update upper bound gives equality.

If u_0 nonzero but v_0=0, all extra columns remain zero. The first R columns map x_1 to (x_1,0)+(u_1,u_0)(v_1 dot x_1). Zero output implies v_1 dot x_1=0 by lower block and then x_1=0, so rank exactly R. Symmetric when u_0=0,v_0 nonzero. This covers the EXACTLY ONE membership case without erroneously allowing a rank drop.

If both u_0=v_0=0, the only nonzero block is I_R+u_1 v_1^T. Its determinant is 1+v_1^T u_1; thus rank R unless this scalar is zero, in which case rank R-1 (kernel at most one-dimensional by identity plus rank-one update, and noninvertible). These elementary cases also handle rectangular matrices with one shore having no extra rows/columns.

In our quadratic setting, the membership tests of section 2 give:
- neither local factor-through condition holds: semantic rank R+1;
- exactly one holds: semantic rank R;
- both hold: compute the scalar determinant factor as next section.
Division by2 in M=(H+J)/2 is nonzero over Q and never affects rank.

## 4. Exact Gauss criterion in the both-factor case

When both local signs factor through their quotient coordinates, all entries of H and J are constant on the corresponding row/column fibers, so rank M equals rank of its R by R compressed version (choose one actual representative per alpha and beta). Its signed matrix is

  H_c = sigma * diag(s_X) W diag(s_Y),
  s_X(alpha)=(-1)^{Qtilde_X(alpha)}, s_Y(beta)=(-1)^{Qtilde_Y(beta)}.

It is invertible, with inverse sigma * diag(s_Y) W^T diag(s_X)/R because W W^T=R I and signs square to1. Thus matrix determinant lemma yields

  det(H_c + 11^T) = det(H_c) (1+eta),
  eta = 1^T H_c^(-1) 1
      = sigma/R * sum_{alpha,beta} (-1)^{Qtilde_X(alpha)+Qtilde_Y(beta)+alpha dot beta}.

The sum is an exact quadratic Boolean Gauss sum in 2t variables. It can be computed in polynomial time on its symbolic quadratic coefficients without full R² enumeration. For completeness, if no mixed degree-two term remains, a nonzero linear coefficient makes the character sum0 by pairing its two bit values, otherwise sum is ±2^m for constant polynomial on m variables. If any xy mixed coefficient1, write Q'=xy+x A(z)+y C(z)+D(z), with A,C affine and D degree<=2 on remaining z. Exact summation over x,y yields 2*(-1)^{A(z)C(z)+D(z)}, by checking the four bit pairs; eliminate x,y and repeat on the resulting degree<=2 polynomial. Multiply all factors2 and terminal sign/power exactly; polynomial rational/GF2 operations and integer powers of 2 of polynomial bit length. This includes t=0 and degenerate polars. The global sign sigma is retained as above.

Therefore when both factor-through tests hold,

  rank_Q M = R-1 if eta=-1; otherwise R.

All parameters and the rank number R±1 are computable exactly from the single quadratic polynomial and the actual coordinate cut in polynomial symbolic time, even if the number itself is exponentially large. This is an exact rank value, NOT an efficient enumeration of a rank-R skeleton when R is huge. The theorem uses no support sample or count oracle beyond explicit polynomial specification; it does not assert the same formula for intersection of multiple quadratic conditions (their Boolean indicator contains products/sums of several distinct character matrices).

## 5. Strict small controls

(a) Q(a,b)=ab on one bit each: t=1,R=2, both local signs constant, compressed Walsh factor eta=1. M=[[1,1],[1,0]], rank2. If instead Q=1+ab, eta=-1 and M=[[0,0],[0,1]], rank1=R-1. This is genuine rank drop, not an inequality slack.

(b) Q(a,x;b)=ab+x with extra independent left bit x. Mixed rank1, left local sign varies on fibers of a, right factors. Exactly one membership, rank2. Explicit rows for (a,x)=(0,0),(0,1),(1,0),(1,1) are (1,1),(0,0),(1,0),(0,1), proving rank2.

(c) Q(a,x;b,y)=ab+x+y, extra bits on both shores. Both signs vary on quotient fibers, so rank=3=R+1. For a=0,x=0 the row on (b,y)=(0,0),(0,1),(1,0),(1,1) is (1,0,1,0); a=0,x=1 gives (0,1,0,1); a=1,x=0 gives (1,0,0,1). These are linearly independent over Q, consistent with rank3. Other row is determined by their span.

(d) t=0: if both local polynomials nonconstant (e.g. Q=a+b), R=1 and neither local test holds, support M identity on one bit each, rank2. If one nonconstant Q=a and other constant, rank1. If Q identically0 or1, both signs factor and rank1 or0 respectively, by eta=+1 or-1. These cases verify constants/empty support and no misleading convention at R=1.

This is a precise finite-dimensional link between a quadratic polar cut and its semantic Boolean membership flattening, not equality of normal rank with support rank, not a general multiple-condition theorem or solver lower bound. Actual target use requires that the supplied Boolean condition really describes the support in the intended physical scope.
