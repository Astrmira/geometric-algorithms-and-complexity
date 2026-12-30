# Exact finite pair-depth on two parallel projected lines; a multi-row obstruction

## Statement

Let a finite stock of equally weighted distinct spatial labels be partitioned into g>=2 nonempty groups projecting onto parallel lines, with counts n_1,...,n_g (projected coordinates within a line may repeat). We use integer cap cardinalities, and d is the maximum over distinct pairs of the minimum cardinality of a downward closed cap containing them. The following lower bounds hold:
 2d>=n_i+2 for every i,
 3d>=n_i+n_j+3 for every i!=j.
If g>=3 and the group counts are in descending order, also 3d>=n_2+n_3+4.

For exactly two parallel projection lines with prescribed counts a,b>=1, these yield the complete finite optimum
             D(a,b)=1+max{ceil((a+b)/3),ceil(a/2),ceil(b/2)}.      (1)
There are actual stocks realizing all these integer optima, with distinct projections within their own row. In particular optimizing over a+b=N gives exactly ceil(N/3)+1 for all N>=2. This closes the residue N=3m+1, for which the preceding general two-line lower ceil((N+2)/3) had a unit gap. The additional finite lower relies on the common parallel slope and is not claimed for intersecting lines (the preceding asymptotic mass law does hold for any two distinct lines).

The three-row consequence for equal group count n is d>=ceil((2n+4)/3); in particular three parallel groups of three labels cannot have every pair in a downward cap of at most three labels. This gives a direct obstruction to the most natural uniform nine-macro recipe for the sharp 2/9 lower on three projected lines. There is no global delta_down improvement claimed.

## 1. The common-slope equality obstruction

Let s_i,d_i be the local maximum minimum singleton and pair cardinalities in group i (repeat allowed for a singleton). The earlier one-line inequality is s_i+d_i>=n_i+omega_i, where omega_i is its least multiplicity at a projected coordinate, hence at least one. Because d_i<=d, we have
                     s_i>=n_i+1-d.                           (2)
Taking single-depth maximizing actual labels of different groups gives d>=s_i+s_j. In particular every other group has singleton depth at least one, so d>=s_i+1, and 2d>=n_i+2.

We prove that at most one line can satisfy equality in (2). Suppose row i has s_i=n_i+1-d. Then 2s_i<=n_i from the preceding bound. Its upper convex chain in the common horizontal line coordinate x has some adjacent actual vertices p_i,q_i with L_{p_i}<=s_i and R_{q_i}<=s_i, where L,R are the inclusive projected prefix and suffix counts. Indeed at each upper vertex min(L,R)<=s_i as proved in the one-line argument. Both cannot be <=s_i because L+R>=n_i+1 and 2s_i<=n_i. The leftmost upper vertex is of left type and the rightmost upper vertex of right type, so such a transition exists. A single projected coordinate cannot satisfy equality here: then s_i=n_i, giving d=1 in (2), contrary to d>=s_i+1.

Let h_i be the supporting upper-edge slope through p_i,q_i. Because both vertices lie on that supporting line, any downward cap containing p_i with common row slope s>=h_i contains every row-i label with x>=x(p_i). Its row count is then R_{p_i}>=n_i+1-s_i=d. Likewise containing q_i with slope s<=h_i has row count L_{q_i}>=d. A cap meeting another row has at least one additional label, so if its total count is <=d, p_i can occur only at s<h_i and q_i only at s>h_i. These are strict inequalities, including the tangent-slope boundary.

If two rows i,j satisfied equality, the pair p_i,q_j would require h_j<s<h_i, while the pair p_j,q_i would require h_i<s<h_j, impossible. This is the needed common-slope obstruction.

Thus at least one of any two rows satisfies the integer-improved lower s>=n+2-d. Combine with (2) and d>=s_i+s_j to obtain 3d>=n_i+n_j+3. If g>=3, among the three largest rows there are at least two improved rows, with counts summing to at least n_2+n_3. Applying both improved bounds yields 3d>=n_2+n_3+4. This proves all lower claims.

## 2. Matching construction for arbitrary prescribed parallel counts

Assume a>=b by exchanging the rows, and put Q=max(ceil((a+b)/3),ceil(a/2)). Formula (1) asks for Q+1.

If a>=2b, the earlier three-macro construction with two macros on the first row and one on the second uses counts floor(a/2),ceil(a/2),b. Each pair has a full macro and one isolated copy, or a same-macro full witness. Paid cardinality is at most ceil(a/2)=Q. This realizes the bound.

Otherwise b<=a<2b. Use the six-macro construction with its complete F/T/S witness table in A4-two-line-prescribed-mass-sharp-law. All paid and full masks have at most two labels and at most one heavy macro H={0,2,3}; each row has three macros, the first containing two heavy and one light, the second one heavy and two light. Let t=ceil((a+b)/3), ell=max(0,b-t), and h=t-ell. Since b<=a, h>=ell>=0. Temporarily allocate h copies to every heavy macro and ell to every light macro. The two row totals are 2t-ell and t+ell. Both are at least the desired a,b: if b>=t then the second equals b and the first equals 3t-b>=a; if b<t then the second is t>=b and the first is 2t>=a because a<2b. Remove the surplus labels from their respective rows arbitrarily, including removing entire zero-count macros if needed. Every paid/full mask still has at most h+ell=t (two light labels cost at most 2ell<=t). The same microclone construction as in the cited proof works with these nonuniform counts; any remaining pair's assigned pivot also remains, and deleted paid labels merely reduce mass. Thus the actual cap cardinality is at most t+1, and t=Q because a<2b implies a/2<(a+b)/3. This realizes (1) for every positive pair of counts.

In either branch the finite strict coordinate construction uses x_{i,k}=x_i+k/L and z_{i,k}=z_i+sigma_i k/L+(k/L)^2, L=1000(a+b), and independent intercepts at the two row positions. The prescribed slopes and physical masks are exactly the earlier constructions; the proof of strict sign stability applies unchanged to arbitrary deletion and count choices. Horizontal affine transformations preserve the statement for any two fixed distinct parallel lines.

## 3. Exact controls

A4-parallel-lines-exact-finite-count-profile-replay.js includes both explicit integer macro constructions and all F/T/S rows, builds 305 actual stocks (all 1<=b<=a<=24 plus five larger controls up to N=500), and checks their exact prescribed group counts. Every distinct pair receives its verified full or single-copy tangent cap: 291,994 covered pair witnesses through 12,036 actual affine planes and 783,266 BigInt strictly signed point comparisons. The replay separately enumerates all rational crossing slopes, both unbounded cells, and true per-row rank functions on all small N<=17 stocks, for 451,793 rank comparisons; the actual maximum equals (1) in every tested case. No numerical optimizer or assumed tie policy is used.

The common-slope equality obstruction is independent of the construction and applies to all parallel-line stocks, including repeated projection coordinates and arbitrary heights. It does not assert the three-row lower is asymptotically sharp or transfer the new +3/+4 finite corrections to nonparallel lines.