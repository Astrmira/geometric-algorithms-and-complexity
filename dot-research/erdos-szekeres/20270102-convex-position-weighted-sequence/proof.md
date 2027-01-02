# All integer-weight fractional sequence inequalities on convex-position planar stocks

## Theorem

Let P be any finite planar GP point set in strict convex position, ordered by increasing x. Define actual U_ij,C_ij,u_i,v_i,H_ij and sequence score L(J) exactly as main `experiments/erdos_szekeres_20261231/path_dual.md` and `stretch.md`. For every nonnegative integer cost vector t, let D(t)=max_J[L(J)-sum_(i in J)t_i], empty sequence allowed. Then

    sum_i 2^(-t_i) <= D(t)+1.

Equivalently, by the already proved integer duality in main path_dual.md, for every marginal bound 0<=x_i<=1/2 an actual random increasing subsequence J obeys Pr(i in J)<=x_i and E L(J)>=sum_i h(x_i)-1. In particular this solves arbitrary integer heterogeneous capacities in this convex-position family, not merely uniform costs or the all-cup/all-cap cases. No assertion for arbitrary nonconvex stocks or arbitrary convex-chain partitions.

## 1. Exact geometry and legal table reduction

For n=1 trivial, so n>=2. Every x-interval subset i,...,j remains in convex position, hence its convex hull has all j-i+1 vertices; its upper/lower boundary chains from i to j give H_ij=U_ij+C_ij=j-i+1 exactly (each point counted once except shared endpoints, lengths count edges). The reverse inequality holds for any union of the two opposite-side chains: their interior points disjoint. This includes two-point interval H=2.

Color leftmost vertex L, rightmost U; other vertices L iff on lower hull, U iff on upper hull. Let U_(<i),L_(>i) be counts of those colors strictly before/after i. The actual lower-hull vertices prior to i, followed by i, are a cup: if i itself on upper hull, the last lower supporting edge has all hull points above its line and the final added slope strictly increases. Similarly i followed by actual upper-hull vertices after it is a cap, upper supporting edge gives strictly decreasing initial turn. Thus

    u_i >= (i-1)-U_(<i),     v_i >= (n-i)-L_(>i).

No claim these lower bounds are always equalities. The chosen endpoint colors only count each endpoint once and preserve these actual chains.

Use main path_dual scan legal table for D=D(t) integer: E_i>=u_i, S_i=E_i-t_i<=E_i, S_i+v_i<=D, E_j-S_i>=H_ij-1=j-i for i<j. Set a_i=E_i-i, b_i=S_i-i. Then b_i<=a_i and b_i<=a_j for every i<j. Hence k_i=max_(h<=i)b_h is an integer nondecreasing sequence with b_i<=k_i<=a_i. Individual rank bounds give

    a_i >= alpha_i=-1-U_(<i),
    b_i <= gamma_i=D-n+L_(>i),

both alpha and gamma nonincreasing. Thus
    t_i=a_i-b_i >= f_i(k_i):=(alpha_i-k_i)_+ +(k_i-gamma_i)_+ .

## 2. Constant cut suffices

For each i, f_i(k)= (alpha_i-gamma_i)_+ + dist(k,[min(alpha_i,gamma_i),max(alpha_i,gamma_i)]). The integer interval of k with f_i(k)<=f_i(k_i) is [l_i-d_i,u_i+d_i], where l_i=min(alpha_i,gamma_i), u_i=max(...), d_i=dist(k_i,[l_i,u_i]) nonnegative integer. Both l_i,u_i nonincreasing.

Any i<j, these two acceptable intervals intersect. Interval i cannot be strictly left of interval j because u_i>=u_j>=l_j. Interval j cannot be strictly left of interval i because this would force k_j<k_i, contradicting nondecreasing k. Hence pairwise intersection of real intervals, and all endpoints integers, gives a common integer k. For this constant k, t_i>=f_i(k) for every i. Put

    A=-1-k, B=k+n-D, A+B=n-D-1<=n-1.

It remains to prove purely for the actual color word beginning L and ending U,

    sum_i 2^(-(A-U_(<i))_+ -(B-L_(>i))_+) <= n-A-B.     (*)

A,B arbitrary integers subject to sum, not necessarily nonnegative. D>=0 from empty J.

## 3. Exact two-color inequality

Fix numbers U,L>=1, U+L=n. Only interior letters may swap. Adjacent order U,L versus L,U, let k upper count before pair, ell lower count after pair. Set a=2^(-(A-k)_+), a'=2^(-(A-k-1)_+)>=a and b=2^(-(B-ell-1)_+)>=b'=2^(-(B-ell)_+). Pair contribution for order UL is a b + a' b'; order LU gives 2 a b'. Thus replacing any interior LU by UL never decreases sum; all outside terms unchanged. Swapping until interior U all before interior L, extremal word

    L U^(U-1) L^(L-1) U.

Define for m>=1, integer t,

    G_m(t)=2^(-(t-m+1)_+),
    F_m(t)=sum_(j=0..m-2)2^(-(t-j)_+) + 2^(-t_+).

The sum may be empty if m=1. Direct geometric series gives
    F_m(t)=m-max(0,t) for t<=m-1,
    F_m(t)=G_m(t)=2^(-(t-m+1)) for t>=m-1
(the expressions agree at boundary). At the extremal word, first L and middle U block contribute G_L(B)F_U(A), middle L block and final U contribute G_U(A)F_L(B). Hence maximal sum exactly that.

If A<=U-1 and B<=L-1 then both G=1 and sum <=U-A+L-B=n-A-B (negative thresholds only make loose upper bound).
Otherwise by A+B<=n-1, at most one threshold exceeds its count-1. Say A>=U, put a=A-U+1>=1. Then B<=L-1, G_L=1, F_L(B)<=L-B, G_U=F_U=2^-a. Thus sum <=2^-a(1+L-B). Let X=1+L-B; X-a=n-A-B>=1, so X>=a+1. Because 2^a>=a+1 and X/(X-a)<=a+1, this <=X-a=n-A-B. Symmetric B>=L. This proves (*) and theorem.

The proof is exact and entirely elementary. The integer k argument preserves arbitrary heterogeneous t pointwise. All-cup and fullcap are included (one of L,U counts equals 1). Convex-position dependence is exactly the true H_ij=j-i+1 and supporting-chain rank bounds in Section 1.

## 4. Reproducible exact control

`verify.js` uses finite integer-coordinate actual convex-position stocks x=i, y=+-i(n-1-i), lower/upper chosen by word (strict supporting parabola tangents, endpoints shared). Integer BigInt cross products, actual cup/cap subset enumeration independent of H formula, exact dyadic sums. Verified:
- 255 actual convex stocks n=2..9, all 7,423 endpoint H equalities and individual actual rank lower bounds;
- 140,266 word/threshold cases n=2..11, A,B=-3..n+3, A+B<=n-1, exact inequality and swap-to-extreme bound;
- 277,775 actual heterogeneous cost tables on n=2..6, t_i in 0..4, independent scan D(t), exact weighted bound.
Analytic proof applies all n/costs; control scope finite. Full nonconvex extension remains open; the first obstruction is loss of interval convexity H_ij=j-i+1, so b_i<=a_j constant-cut construction no longer follows. Arbitrary few interior points or finite-turn patterns must be handled by real interval deficits, not treated convex by this proof.
