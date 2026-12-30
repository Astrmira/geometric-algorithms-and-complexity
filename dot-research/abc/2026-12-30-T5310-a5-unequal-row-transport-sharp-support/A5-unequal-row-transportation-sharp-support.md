# A5 supporting mathematics: sharp transportation inequality for arbitrary row weights

## 1. Exact theorem

Let t=m−1≥2, τ≥3, κ=(τ−1)/(τ−2). For every nonnegative t×m real matrix P with total mass t, write w_a=Σ_i P_ai, S_i=Σ_a P_ai, A=Σ_ai P_ai², C=Σ_i S_i², W=Σ_a w_a². Then
    A−τC ≤ F_τ + κ(W−t),                       (1)
    F_τ=t[(1−τ)+(τ−1)²/(τm−2)].
Here row weights w_a are completely arbitrary, including zero. Since Σw_a=t, W−t=Σ(w_a−1)². The bound is sharp, including examples with distinct strictly positive row weights. This extends the earlier fixed unit row support theorem in A5-near-largest-equal-axis-tree-envelope-exact.md: it now holds for arbitrary row weights, and in particular for equal rows on τ∈[3,m] as well. The theorem is a transportation support inequality, not yet an exact global physical assimilation threshold for the unequal-axis case.

We prove the result by maximizing the single homogeneous quadratic
    Q(P)=A−τ C−κ W
over P≥0, ΣP=t. Compactness ensures a maximizer. It suffices to prove Q≤F_τ−κt. The case τ=3 follows at the end by continuity, so assume strict τ>3, giving 1<κ<2.

## 2. Support forest and row-distance restriction

Every row and column at a maximizer is positive in mass. If a row is empty, move a small ε of some positive entry P_ai to that row in the same column. The first derivative of Q on this transfer is 2(κw_a−P_ai)>0 since κ>1 and w_a≥P_ai>0; C is unchanged. If a column is empty, the analogous transfer inside a row has derivative 2(τ S_i−P_ai)>0. Both contradict maximality.

Form the bipartite positive-support graph, with actual row and column vertices, and one edge for every strictly positive entry. Any cycle permits opposite sufficiently small alternating perturbations, preserving all row/column sums and total mass; strict convexity of A along that perturbation contradicts maximality. Thus the support is a forest.

If two row vertices in one tree have distance ℓ≥4, their unique path has even length. Add ±ε alternately to its ℓ entries (both signs feasible locally). Internal rows and all columns preserve their sums; only the two endpoint row sums vary by ±ε. Total mass is unchanged. The quadratic coefficient of Q is ℓ−2κ>0, so one sign must increase Q, again impossible. Therefore every pair of distinct rows in any component is at distance precisely two. They share a single central column: two rows determine it uniquely in a tree, and any third row must use that same column to be distance two from both (otherwise a cycle or a path of length ≥4 between some row pair results). Every other column in the component is a private leaf connected to only one row. For a component of one row, arbitrarily label one of its columns central, with the others private. This decomposition uses no fixed row weights and no assumed bounds on column sums.

## 3. Stationarity classifies these components exactly

At a global maximizer there is a common c such that
    τ S_i+κ w_a−P_ai=c            for every positive entry,
    τ S_i+κ w_a ≥ c               for every zero entry.       (2)
Indeed the derivatives of Q are −2 times the left sides before subtracting c. Between two positive entries transfer in either direction forces equality; transfer from a positive entry into a zero one forces the displayed inequality. Euler's formula here reads Q=−ct, and c>0 because A≤C,A≤W, τ,κ>1, and total mass is positive.

Consider a component with central column mass B. For a row in it, let h>0 be its central entry, k≥0 its number of private leaves. If k≥1, each private leaf entry is the same x>0, since by (2) each such leaf has column mass x and (τ−1)x+κw=c. Thus w=kx+h. Its central and private stationarity give
    (τ−1)x=τB−h,
    c=κτB+κ(k−1)x.                (3)
The latter follows algebraically from κ=(τ−1)/(τ−2). If k=0 then simple central stationarity gives
    h=(τ−2)(c−τB).                (4)
A component cannot contain both any k≥1 row and a k=0 row: by (3) c≥κτB, then (4) implies h≥τB>B, impossible since B is the sum of central entries. Nor can a component contain both a k=1 row and any k≥2 row by (3) with x>0. Thus components are exactly among three structural types:
    I: every row has k=1 private leaf; B=c/(κτ).
    II: every row has k≥2 private leaves; B<c/(κτ).
    III: every row has k=0, only the central column.

For Type III with p≥1 rows, (4) gives identical positive row/central masses h=B/p and
    B=c/[τ+1/(p(τ−2))].
Take such a row and the central column of any OTHER component. The zero entry connecting them obeys (2), so that other central mass B' satisfies
    B'≥ B(1−1/(τp)) ≥ c/(κτ),                  (5)
where the final inequality is equality only when p=1: cancel positive factors to obtain (τp−1)(τ−1)≥τp(τ−2)+1, equivalent to τ(p−1)≥0.

There must be at least one Type I or II component since if all are Type III, the number of columns is at most the number of rows, contrary to m=t+1. By (5) it follows no Type III component has p>1 (it would forbid the central mass of every Type I/II component). Thus all Type III components are single row-column pairs with column surplus zero. Each Type II component has ≥2 private columns per row plus one center, hence surplus of columns over rows at least two. But Type I has surplus one and Type III zero, whereas the whole graph has surplus exactly one. So no Type II component exists; there is exactly one Type I component (some number p≥1 of rows), and all remaining components are isolated row-column edges. This conclusion also applies when the Type I component contains only one row.

## 4. The sharp value is independent of that component's size

For every isolated row-column pair, (2) gives its sole entry c/(τ−1+κ)=c/[κ(τ−1)]. In the Type I component with p rows, B=c/(κτ), and summing (3)'s private-center relation (τ−1)x+h=c/κ over its p rows gives total private mass (pc/κ−B)/(τ−1). Hence its total mass is
    pc/[κ(τ−1)] + B(τ−2)/(τ−1).
Adding the t−p singleton masses shows
    t = c [ t/(κ(τ−1)) +(τ−2)/(κτ(τ−1)) ].
Thus c, and consequently Q=−ct, are identical for EVERY maximizer regardless of p.

To identify the value, use the actual full star matrix with all t rows of weight one, row a having private mass 1−b on column a and shared mass b on column m, b=(τ−1)/(τm−2). It has positive masses, total t, A=t(1−2b+2b²), C=t(1−2b+mb²), W=t, giving Q=F_τ−κt. Direct substitution shows its c obeys the same preceding mass equation (private stationarity (τ−1)(1−b)+κ, equal to center expression τtb+κ−b, and B=tb=c/(κτ)). Consequently this is identically the maximum Q. This establishes (1) universally for τ>3. Let τ decrease to 3 in (1) for any fixed P, proving the endpoint as well; the same symmetric star gives equality at τ=3. No positive-curvature support exclusion at the boundary is asserted.

There are actual unequal-weight equalities, not merely a formal coefficient. For any fixed τ≥3 put ε_a=w_a−1 with Σ ε=0 and all sufficiently small. Choose common-entry h_a=b+κ ε_a and private entry x_a=1−b+(1−κ)ε_a, both positive for sufficiently small ε. Each row sum is precisely w_a. Expanding its quadratic Q, the first-order changes sum to zero, the second-order contribution from the central and private masses is zero:
    (1−τ)(1−κ)²+κ²−κ=0.
The central column mass is unchanged, so these all have equality in (1). The coefficient κ is therefore also sharp: lowering it would fail on these genuinely unequal positive row weights. Other equality examples are the foregoing one Type I component with any p and t−p isolated pairs, whose mass scale is chosen to make total t; §4 gives their exact equality. For τ>3 the component structure in §3 is necessary, not only sufficient.

## 5. Physical geometric setting in which (1) applies (no unconditional threshold claim)

This support result is motivated by A5 near-largest assimilation with unequal new axial coordinates z_a>h=√H, H=m/(2m−1), L=(m−1)/(2m−1). Set α_a=z_a−h>0, ā=Σα_a/t, w_a=α_a/ā>0, v=Σ(w_a−1)²/t and z̄=h+ā. In every old (m−1)-dimensional regular-simplex block the new deviation is √(tm) α_a Σ_i β_ai v_i, with probability rows β and actual unit simplex directions v_i. Define the nonnegative matrix P_ai=w_a β_ai; it has exactly the row weights w_a and total t. Let Ā,C̄ be the averages of A,C across old blocks, and set
    X=(m Ā/t−1−v)/t,        Y=(m C̄/t²−1)/t.
Using the actual old-simplex Gram, X is the average squared weighted deviation norm over rows/blocks and Y the average weighted centroid norm over blocks. Unit norms and the within-new centroid condition imply
    rtm ā² X = 1−z̄²−ā²v,
    rtm ā² Y ≤ A_t−z̄²,      A_t=L+H/t.
Inequality (1) applies to every block and therefore to Ā,C̄:
    Ā≤τ C̄+F_τ +κ t v.
In particular it replaces the raw equal-axis upper envelope with an exact linear variance penalty. However the rowwise and pairwise constraints have not disappeared; this averaged envelope plus v need not alone give the optimal axis threshold. The exact common-axis 4m²+1 proof is not automatically a lower for unequal axes. For m=3,t=2 the previous unequal-axis 29 example already demonstrates this distinction. This section establishes the genuine transfer of the new algebraic inequality, not a new claim of a complete geometric solution.

## 6. Independent exact controls

The replay independently enumerates 301,285 actual nonnegative integer matrices of prescribed total (various denominators and m=3,…,6, with zeros/unequal row masses allowed), checks each at three τ slopes. A further 1,600 deterministic unequal/biased matrices through m=64 at several rational/integer slopes give 910,255 support checks. It explicitly constructs and verifies 152 actual unequal-weight star equality matrices, 452 disconnected equality matrices, all at rational slopes τ>3 (including 9/2), with 341,064 exact positive-entry and absent-entry stationarity comparisons. Independent exact rational tests at τ=3.01,…,4 verify 900 alternating-path positive-curvature signs, and 5,000 center comparison and common-capacity identities. A total of 5,405,482 assertions passed. The universal statement relies on the complete analytic support argument; finite banks supply independently computed controls, not an exhaustive substitute for arbitrary real entries.
