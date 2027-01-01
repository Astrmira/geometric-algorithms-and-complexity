# Exact heterogeneous D=2 coefficient theorem with all F_i=2

This is a derivative of Jineon Baek's published 4-cap theorem, not a claim of an independent new proof of that theorem. Source: Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, European Journal of Combinatorics 124 (2025), 104085, Theorem 1.6; https://arxiv.org/abs/2206.04260 and https://www.sciencedirect.com/science/article/pii/S0195669824001707. Baek shows that more than binom(k−1,2)+1 GP points force either a 4-cap or a convex k-gon.

## 1. Heterogeneous coefficient upper bound

Fix any actual planar GP stock in x order and legal D=2 table, with F_i=2 for every point, but all E_i individually arbitrary nonnegative integers. Then t_i=E_i. For every integer a≥0, let S_a be the points with E_i≤a. The restricted stock inherits cap length ≤2 (in edges) and all endpoint cup-plus-cap sums H_ij≤a+1, since F_i+E_j≥H_ij+1 and F_i=2. Thus no 4-cap and no convex (a+2)-gon. (For a convex polygon, its extreme-x endpoints have the lower and upper chains with edge sum exactly its number of vertices.)

For a≥2, Baek therefore gives |S_a|≤1+binom(a+1,2). For a=0, incoming cup length≤0 forces at most one point, and for a=1, any three points form a cup or cap of length two, giving H≥3 at their extremes and contradicting H≤2; hence at most two. The same cumulative bound holds for all a. Equivalently the histogram of E_i is prefix-dominated by capacities m_0=1, m_a=a for a≥1.

For N≥max_i E_i and 0≤A≤N, set w(a)=binom(N−a,A−a), with w=0 when a>A. On 0≤a≤A the ratio of consecutive terms when defined is (A−a)/(N−a)≤1; hence w is nonincreasing. Summation by parts and prefix domination give
    sum_i w(E_i) ≤ sum_{a≥0} m_a w(a).
For A≤N, the right side equals the coefficient of x^A in the formal power series
    (1+x)^N [ 1 + sum_{a≥1} a (x/(1+x))^a ]
      = (1+x)^N (1+x+x²).
Terms with a>A do not affect the coefficient. Thus the full D=2 coefficient bound holds simultaneously:
    sum_i binom(N−E_i,A−E_i) ≤ binom(N,A)+binom(N,A−1)+binom(N,A−2).
For A<0 or A>N the left side vanishes, so the remaining cases are trivial. The reflected bit-swap geometry gives the corresponding theorem for all E_i=2 and arbitrary F_i (with total weight index reflected).

Summing all coefficients, or using cumulative domination directly, gives sum_i 2^{−E_i}≤3. This proves the complete heterogeneous F_i≡2 slice of the larger stretch conjecture, not the mixed F_i∈{0,1,2} or any F≥3 case.

## 2. Sharpness simultaneously in all cumulative constraints

Let B(u,v) be the ordinary GP (u,v) cup-cap extremal block of binom(u+v,u) points, constructed recursively by B(u−1,v) on the left, B(u,v−1) on the right, all cross slopes higher than all within-block slopes. A base with u=0 or v=0 is a singleton. The usual crossing argument proves max cup u and max cap v (edges). Explicit integer translations with arbitrarily high cross slopes preserve GP.

For a≥1 let S_a=B(a−1,2) followed by one far upper-right point J, with every old→J slope higher than every internal slope. It has 1+binom(a+1,2) points, cap≤2, cup≤a, and H_ij≤a+1: old-old U≤a−1,C≤2; old-J U≤a,C=1. Therefore it is legal with constant E=a,F=2.

More strongly, S_a has as its first 1+binom(a,2) points a copy of S_{a−1} for a≥2: B(a−1,2) is the high-cross join of B(a−2,2) and B(a−1,1), and the first point of the latter is a far-upper-right singleton for the left block. Iterating gives all nested prefixes of the indicated sizes, and S_0 is a singleton. This is structural; exact coordinates can be chosen by the same recursive translations.

On S_M, assign E_j=a precisely when j is first introduced in the nested prefix S_a; set all F_i=2. There are exactly m_a=a points at level a≥1 and one at zero. Any pair i<j lies in S_{E_j}, hence has H_ij≤E_j+1, proving the actual variable-table pair legality. Incoming cup rank for j depends only on earlier points and is ≤E_j by the same prefix restriction; outgoing cap≤2 globally. This proves simultaneous saturation of every cumulative bound through M, and hence equality of every coefficient for 0≤A≤M and N≥M. The weighted value is 1+sum_{a=1}^M a 2^{−a}→3.

Native replay verify.js uses exact BigInt slope comparisons, GP checks, every individual and pair capacity, and all indicated coefficients for M=1,…,8 and N=M,…,M+3. Compare verified.json.
