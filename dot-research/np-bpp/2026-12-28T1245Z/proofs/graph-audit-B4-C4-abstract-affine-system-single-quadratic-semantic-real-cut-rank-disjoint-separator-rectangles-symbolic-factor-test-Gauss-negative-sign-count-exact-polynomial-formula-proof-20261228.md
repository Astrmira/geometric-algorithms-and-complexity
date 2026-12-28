# Exact semantic real cut rank of an affine binary system plus ONE quadratic: symbolic rectangle formula

2026-12-28, Graph/B4/C4. Pure finite-dimensional Boolean affine and quadratic algebra. Stronger extension of exact single-quadratic crossing-polar formula: arbitrary verified affine equations first, then ONE quadratic equation. Exact polynomial symbolic rank value without enumerating separator states, even if rank itself exponential. No general multiple-quadratic or solver claim.

## 1. Affine support splits into disjoint actual coordinate rectangles

Let S_0=o+K subset GF2^n be a nonempty specified affine subspace (obtain by Gaussian elimination; if empty final support empty). Fix actual physical-coordinate cut X|Y. Let K_X=K intersection E_X, K_Y=K intersection E_Y. These disjoint-supported spaces are independent. Choose a linear complement C inside K of K_X direct-sum K_Y. Its dimension

  lambda = dim K - dim K_X - dim K_Y

is the ordinary affine normal matroid cut connectivity. Derive linear bases and parametrize every word uniquely as

  x = o + Cw + Uu + Vv,

where w in GF2^lambda, u,v are free coordinates of K_X,K_Y respectively. The two local vectors Uu,Vv have support exclusively in their respective actual shore.

For a fixed w, the projection strings on X, respectively Y, give affine sets A_w={o_X+(Cw)_X+(Uu)_X} and B_w={o_Y+(Cw)_Y+(Vv)_Y}. Each local parametrization injective by basis independence/support. These sets are pairwise disjoint for distinct w, separately on both shores: if the difference of two Cw projections on X lies in the projected K_X, subtract that K_X vector from C(w-w'); the result lies in K and supported on Y, hence in K_Y. Thus C(w-w') belongs to K_X+K_Y and by complement directness w=w'. Symmetric Y argument. The actual affine support is exactly union_w (A_w × B_w) by the full linear decomposition, with no shared rows or columns between different rectangles.

Add a SINGLE Boolean degree<=2 polynomial equation Q(x)=0 (target value1 absorbed into constant). On the above parameters define q(w,u,v)=Q(o+Cw+Uu+Vv), still squarefree degree<=2 after Boolean substitution. Final support S=S_0 intersection {Q=0}. Its semantic Boolean flattening across X|Y is a block diagonal matrix of the disjoint rectangle matrices M_w(u,v)=1_{q(w,u,v)=0}, plus possible zero rows/cols outside the affine projections. Consequently rank_Q(M)=sum_w rank_Q(M_w), with exact additivity even for zero rectangles. We will compute this sum symbolically.

## 2. Mixed rank constant; factoring tests are affine equations on separator w

Write

  q(w,u,v)=c(w)+q_X(w,u)+q_Y(w,v)+u^T B v,

where q_X(w,0)=q_Y(w,0)=0, c(w) degree<=2, and mixed B is FIXED GF2 matrix independent of w (degree restriction). The local pure quadratic parts in u and v are also fixed; only their local linear coefficients depend affinely on w. Put t=rank_GF2 B, R=2^t. Factor B=P D^T, alpha=P^T u, beta=D^T v, each onto GF2^t as in the single-quadratic rank theorem. For each w we need to know whether q_X(w,u) factors through alpha and q_Y(w,v) through beta.

For h in a fixed basis of ker P^T, form q_X(w,u+h)+q_X(w,u). Its coefficient vector on u is determined by the fixed u-polar at h, independent of w. Its remaining constant in u is affine linear in w: substituting fixed h into the u-linear coefficients, plus fixed local quadratic value. Thus requiring this derivative identically zero in u gives either impossible if some polar coefficient nonzero, or a finite system of affine linear equations on w. Doing this for every basis h suffices, since their translations generate the kernel translations. Let E_X subset GF2^lambda be the affine solution set (possibly empty) of all these requirements. Similarly obtain E_Y using ker D^T and q_Y. These sets exactly characterize the two factor-through tests in every rectangle. They are computable by polynomial symbolic substitution and Gaussian elimination, with cardinalities 0 or 2^dimension. Let E=E_X intersection E_Y.

The earlier theorem now gives rank M_w=R+1 on w outside E_X union E_Y, rank R when exactly one holds, and rank R or R-1 on E according to its exact Gauss determinant factor. The number of neither cases is

  n_neither=2^lambda-|E_X|-|E_Y|+|E|.

## 3. Symbolic Gauss determinant factor on E and exact rank-drop count

For w in E choose FIXED linear sections u(alpha),v(beta) of the quotient maps, so induced local sign polynomials are q_X(w,u(alpha)), q_Y(w,v(beta)). They depend quadratically on (w,alpha) and (w,beta) and represent the full local functions because w in E. Combining the sign c(w), the compressed Walsh inverse scalar of the prior theorem is

  eta(w) = 2^(-t) sum_{alpha,beta in GF2^t}
                (-1)^{ c(w)+q_X(w,u(alpha))+q_Y(w,v(beta))+alpha dot beta }.

Let z=(alpha,beta) of length 2t. The exponent has fixed quadratic part in z, linear coefficients affine in w, and constant part quadratic in w. Its fixed alternating polar matrix on z has even rank 2s, s<=t. Compute a fixed invertible linear change of z coordinates to symplectic pairs x_i,y_i (i=1..s) and radical coordinates r_j (j=1..2t-2s), by elementary Gaussian elimination on the alternating bilinear form. For clarity, one may find a nonzero pairing, choose basis x,y with pairing1, split their nondegenerate two-dimensional span and its orthogonal complement, repeat until all remaining polar zero. The associated squarefree quadratic function in the transformed z then has mixed terms exactly sum_i x_i y_i and no other mixed terms; any differences on diagonal are linear in Boolean coordinates. Thus its exponent is

  c'(w) + sum_{i=1}^s [x_i y_i + a_i(w)x_i + b_i(w)y_i]
         + sum_j l_j(w) r_j,

where c' quadratic and a_i,b_i,l_j affine linear in w. This follows by substitution of a fixed linear transformation; no hidden w-dependent quadratic coefficients or change of variable rank.

Sum over each pair using the exact four-bit identity sum_{x,y}(-1)^{xy+ax+by}=2(-1)^{ab}. Sum over each radical bit is 2 if its coefficient zero, else0. Therefore

  eta(w)=0 if any l_j(w) nonzero,
  eta(w)=2^{t-s} (-1)^{g(w)} otherwise,
  g(w)=c'(w)+sum_i a_i(w)b_i(w),

where g remains a Boolean polynomial of degree<=2 on w. The factor 2^{t-s} is exact because total factor before normalization2^t is 2^s * 2^{2t-2s}. This gives the determinant condition with sign, not merely absolute Gauss magnitude.

By the rank-one update theorem, a drop from R to R-1 occurs precisely on w in E with eta(w)=-1. If s<t, the nonzero magnitude is at least2, so NO rank drop (even if radical equations all hold). If s=t, there are no radical variables, eta(w)=(-1)^{g(w)}, and drop count is exactly

  n_drop = (|E| - sum_{w in E} (-1)^{g(w)})/2.

If E empty this is zero. The sum is exact quadratic Gauss over an affine system: parametrize E by Gaussian elimination, substitute into g and eliminate mixed pairs (or use the same fixed polar argument). This is polynomial symbolic time and integer arithmetic. t=0 is included: no z variables, s=t=0, eta=(-1)^{c'(w)}, a rank1 constant accepted block drops to rank0 precisely for sign negative.

## 4. Exact total real support rank, runtime and scope

Combining disjoint rectangle additivity with these three cases gives the exact integer formula

  rank_Q(M_S) = 2^lambda R + n_neither - n_drop
              = 2^{lambda+t} + 2^lambda - |E_X|-|E_Y|+|E| - n_drop.

Because local ranks are R+1 or R or R-1, this remains valid when some rectangles empty. All objects are computed by rank/basis calculations on explicit binary polynomial/affine data, linear quotient maps/sections, and exact quadratic Gauss. Powers of two and rank result have polynomial bit length in n (indeed rank bounded by size of actual assignment shores), so this is an exact polynomial-time computation of the rank NUMBER without enumerating 2^lambda rectangles or any cube of size 2^t. It does not itself return exponentially many pivot rows/columns, nor guarantee small rank suitable for tensor algorithms. If rank measured small, the earlier support skeleton methods can be applied given a suitable oracle. For this explicit affine+quadratic support, fixed-three-copy counts reduce to affine constraints with at most three quadratic conditions on identified variables, computable by exact Walsh expansion over up to eight terms and ordinary quadratic Gauss. That is a separate conditional implementation on THIS representation, not a generic arbitrary physical-support count oracle.

This result is strictly affine constraints plus ONE quadratic over the entire actual Boolean word. It does not imply a similar formula for intersections of many quadratic equations. Target use requires that this specified support actually represents the intended true physical target scope.

## 5. Strict finite symbolic controls

Control with every membership case: impose affine equality of two shared bits w=(w1,w2) on both shores, X=(w_L,u,x), Y=(w_R,v,y), w_L=w_R (so lambda=2). Take q=u v+w1 x+w2 y+1 on the resulting parameters. Mixed rank t=1,R=2, E_X={w1=0}, E_Y={w2=0}, E={(0,0)}. On E the reduced sign has eta=-1 (support uv=1), full mixed quotient polar s=t=1, so n_drop=1. The four disjoint rectangle ranks at w=00,01,10,11 are exactly 1,2,2,3 (single condition controls), total8; formula gives 2^(2+1)+1-1=8. Toggling constant1 to0 changes only E rank to2, so total9.

Control with nonconstant separator sign: one shared bit w, X=(w_L,u), Y=(w_R,v), affine w_L=w_R, q=u v+w. Here lambda=t=s=1, E_X=E_Y=E all two w values. eta(w)=(-1)^w, one rank drop, no neither cases. Total rank 4-1=3, matching two disjoint rectangles ranks2 and1. This illustrates negative-sign counting rather than a constant yes/no test.

Control with deficient quotient polar: no affine separator (lambda=0), u,v each two bits, q=u1 v1+u2 v2+u1 u2+v1 v2. Mixed rank2,t=2,R=4, both local functions automatically factor (quotient maps bijective). Combined z-polar rank2, s=1<t, so rank drop impossible. Indeed q=(u1+v2)(u2+v1) over GF2; two displayed linear forms independent, so its character sum is 8 (four fibers times two), eta=8/4=2. Exact rank4 as predicted. This checks why just a nonzero Gauss sum is not the drop criterion.

All controls are pure finite Boolean supports, no physical inventory or complexity lower bound. The formula is exact only within the stated one-quadratic class on a verified affine system.
