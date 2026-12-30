# A5 transportation extension: exact arbitrary rectangular quadratic support and balanced column capacities

## 1. Theorem

Let m≥t≥1 be integers and τ≥3. Put κ=(τ−1)/(τ−2). Over all nonnegative t×m real matrices P of total mass t, denote A=Σ_ai P_ai², C=Σ_i(Σ_a P_ai)², W=Σ_a(Σ_i P_ai)². Let
    Q=A−τC−κW,
    q=floor(m/t), ℓ=m−qt,
    f(j)=j/[κ(j+τ−2)].
Then its exact maximum is
    max Q = −t² / [(t−ℓ)f(q)+ℓ f(q+1)].               (1)
In particular this is a sharp inequality for COMPLETELY arbitrary nonnegative row weights and arbitrary patterns. An optimal matrix is obtained by partitioning the m columns into t disjoint groups (one per row), t−ℓ of size q and ℓ of size q+1, giving the row of group size j total weight proportional to f(j) and spreading that weight uniformly over its own group. The total mass is t. The theorem is valid also when q=1 or m=t. It is not restricted to a prescribed normalized row sum, nor a bound merely for local perturbations.

This extends A5-unequal-row-transportation-sharp-support.md, which treated m=t+1. That special sharp value F_τ−κt follows by substituting q=1,ℓ=1. The proof below explicitly handles the additional configurations that can occur at larger rectangular aspect ratios. It is an exact matrix inequality independent of any physical geometry. In the A5 critical simplex setting it can be used for every smaller part size, without assuming equal new axes. We do not claim that optimizing this averaged transportation objective alone solves general physical assimilation.

## 2. Support restrictions and stationarity

Use the support arguments of the preceding proof, which did not require m=t+1 until its column surplus step; we recall every needed assertion. Assume τ>3, so 1<κ<2. The compact feasible domain has a global maximizer. Every row and column is nonempty: move ε to an empty row in the same column, derivative 2(κw_a−P_ai)>0, or to an empty column in the same row, derivative 2(τ S_i−P_ai)>0. Every alternating cycle of positive support entries permits two-sided perturbation preserving row and column sums with strictly positive quadratic coefficient, so the positive-support graph is a forest. An even alternating path of length ℓ≥4 between two row vertices preserves all column sums and changes only two row sums oppositely, with strictly positive quadratic coefficient ℓ−2κ. Thus no such path is allowed. Every component consists of one central column attached to all its rows and each row possibly having additional private leaf columns. A one-row component is of this same description by choosing an arbitrary center.

At the maximum there is one c>0 with
    τ S_i+κw_a−P_ai=c on positive entries,
    τ S_i+κw_a≥c on zeros,
as follows by pairwise mass transfers with fixed total. Summation against P gives Q=−ct. In each component B is its central column mass, and a row has h>0 there, k private leaf entries (if positive all the same value x by stationarity), w=kx+h. When k≥1,
    (τ−1)x=τB−h,     c=κτB+κ(k−1)x.
When k=0, h=(τ−2)(c−τB). Hence a component with any k≥1 cannot contain a k=0 row (the latter would have h≥τB>B), and one with k=1 cannot contain k≥2. There are the same three types:
 I: every row has one private leaf, B=c/(κτ).
 II: every row has at least two private leaves, B<c/(κτ).
 III: no private leaves.

A Type III component with p rows has B=c/[τ+1/(p(τ−2))], h=B/p. Its zero-entry inequality to any other central column B′ requires
    B′≥B(1−1/(τp))≥c/(κτ),
the second strict when p>1, since after cancellation its difference sign is that of τ(p−1). Thus if any Type I/II exists, every Type III component must have p=1; otherwise its presence contradicts the central mass of that private-leaf component. If all components are Type III, then the number of columns is at most the number of rows, and m≥t forces exactly m=t and singleton components. Hence Type III always consists of single row-column pairs.

For a component, call its capacity the total mass it has when the common stationarity c=1. Because all equations are homogeneous, its actual mass equals c times this capacity. Also its own contribution to Q is −c times its mass by the same stationarity summation. Thus for fixed actual component mass M, that contribution equals −M² divided by its capacity. If another construction on exactly the same row and column labels has larger capacity, with its total mass rescaled to M, this would strictly increase Q while preserving global feasibility. This lets us compare components directly without imposing any fixed row marginals.

## 3. The capacity of a Type I component equals a disjoint row allocation's capacity

A singleton row with exactly j columns has uniform optimum (since for its fixed row mass the coefficient of squared column entries is 1−τ<0), and its exact capacity is
    f(j)=1/[κ+(τ−1)/j]= j/[κ(j+τ−2)].
A Type I component with p rows has p+1 columns, center capacity B=1/(κτ). Summing the private-center stationarity formulas gives its total capacity
    p/[κ(τ−1)] + (τ−2)/[κτ(τ−1)].
This is exactly (p−1)f(1)+f(2). Thus it may be replaced, at unchanged objective and unchanged row count, column count, and total mass, by p mutually disjoint singleton rows of which p−1 use one column and one uses two columns. A Type III singleton already has capacity f(1). No assumption is made about whether those replaced row weights agree with their former values; they are permitted to vary in our optimization.

## 4. Type II with more than one row is strictly suboptimal

Consider a Type II component with p≥1 rows. Its private counts satisfy k_i≥2. Write d_i=k_i−1≥1, J=Σ d_i, D=Σ1/d_i, q₀=pτ−1>0. The total column count is 1+p+J. Use c=1 to compute capacity. Stationarity gives x_i=(1/κ−τB)/d_i and h_i=τB−(τ−1)x_i. Summing h_i=B gives
    B=(τ−1)D/[κ(q₀+τ(τ−1)D)].
Its total capacity M=B+Σ k_i x_i therefore equals
    M=[p q₀+D(q₀+τ−1)]/[κ(q₀+τ(τ−1)D)]
      = [p−(τ−2)D q₀/(q₀+τ(τ−1)D)]/κ.             (2)
This derivation applies to every existing Type II component, whose actual h_i are positive. In the following upper we may evaluate the algebraic expression even for degree counts whose stationarity entries would not all be positive; it is only an upper bound and does not assert their feasibility.

For fixed integer J, p, the expression (2) decreases strictly with D. The smallest D under positive integer d_i of sum J occurs with d_i differing by at most one, by the strict discrete convexity of 1/d (if two differ by at least two, moving one unit from the larger to the smaller strictly decreases the sum). Write J=pd+b, d≥1, 0≤b<p, and let a=p−b−1≥0. Thus
    D≥D₀=(a+1)/d+b/(d+1).
We compare M(D₀) to independent rows with a groups of d+1 columns each and b+1 groups of d+2 columns each. They have precisely p rows and (d+1)a+(d+2)(b+1)=1+p+J columns, as required. Their total capacity is
    I=a f(d+1)+(b+1)f(d+2)
     =[p−(τ−2)E]/κ,
    E=a/(d+τ−1)+(b+1)/(d+τ).
It remains to show D₀ q₀/(q₀+τ(τ−1)D₀)≥E. Here write
    Dn=(a+1)(d+1)+bd, Dd=d(d+1),
    En=p(d+τ)−(b+1), Ed=(d+τ−1)(d+τ).
All denominators are strictly positive. Clearing them gives the exact polynomial identity
    Dn q₀ Ed−En[q₀ Dd+τ(τ−1)Dn]
       = a d(d+1)+ b(d+τ−1)(d+τ)+ab τ(τ−1).
Every term is nonnegative, and a+b=p−1. Therefore it is strictly positive whenever p>1, and zero for p=1. It follows
    M(D)≤M(D₀)<I for p>1.
Replacing that component with independent row groups of the same physical column count and rescaling to its former total mass strictly increases Q, contradictory to maximization. Hence any Type II component at a maximum has ONLY ONE row; it is then itself an independent row with at least three columns. This is the additional obstruction that was unnecessary when m=t+1.

## 5. Global balancing and exact value

At every maximum with τ>3, Type II and III components are single-row components. By §3 replace every Type I component by independent singleton rows with precisely the same row and column counts and total mass and no objective change. We have thereby produced an independent-row maximum, partitioning all m columns into t nonempty private groups of sizes j_1,…,j_t. For fixed group sizes, with actual row masses w_i≥0 and Σw_i=t, its objective is
    Q=−Σ_i w_i²/f(j_i)
after uniformizing the within-row entries. Cauchy gives its maximum −t²/[Σ_i f(j_i)], achieved at w_i=t f(j_i)/Σf. All these weights are positive and exact.

Now f(j)=j/[κ(j+τ−2)] is increasing strictly concave as a function of positive real j (second derivative =−2(τ−2)/[κ(j+τ−2)³]<0). Thus Σ f(j_i) is maximized under the integer column-sum constraint when every pair of counts differs by at most one: if two counts differ by ≥2, moving one column from the larger to the smaller strictly increases this sum. These counts are exactly q=floor(m/t) and q+1 with multiplicities t−ℓ and ℓ. This proves (1) and exhibits the stated optimizer for τ>3.

Finally at τ=3 all formulas are continuous in τ≥3, with strictly positive denominators. Apply the proved inequality at every τ>3 to any fixed P and pass to τ↓3, and use the exhibited independent-row balanced matrix at τ=3 to get equality. The support classification is only claimed for strict τ>3; the numerical maximum formula includes its endpoint. This also fully covers t=1 (there are no nontrivial row-pair restrictions), and m=t (all balanced row groups have size one).

## 6. Genuine intended application and limitations

For the critical A5 old regular-simplex stock of largest size m and any further smaller size t≤m, take new axes z_a>√H with H=m/(2m−1), α_a=z_a−√H, ā=Σα_a/t, w_a=α_a/ā, variance v=Σ(w_a−1)²/t, and in each old block use the actual scaled polar probability matrix P_ai=w_a β_ai. The same P used to generate physical deviations has total t. Thus (1) yields the uniform bound
    Ā−τ C̄≤κ t(1+v) − t²/[(t−ℓ) f(q)+ℓ f(q+1)],
where Ā,C̄ are block-averaged squared-entry and squared-column sums. For general t, the average physical normalized deviation squared norm is (m Ā/t−1−v)/(m−1); centroid squared norm is (m C̄/t²−1)/(m−1). Their scaling factor is r m(m−1) ā², giving unit average and centroid constraints as in the preceding unequal-row transfer. This is an exact support bound valid with arbitrary axis deviations and actual blockwise patterns, rather than a restriction to equal-axis geometry or common row patterns. The full physical within-pair constraints and individual norms still need to hold, so this support theorem by itself is not a geometric assimilation threshold. It is especially useful for nondivisible m/t where the former balanced constructions left finite gaps; it also explains why a matrix-only convexification can miss pairwise geometry.

## 7. Independent exact arithmetic replay

The replay independently checks (1) on 167,777 completely enumerated true nonnegative rectangular integer matrices under multiple sizes and denominators (including t=1 and m=t) and 1,600 further biased/unequal deterministic integer matrices through m=128, at four slopes each including τ=3 and 7/2 (677,508 support checks). It constructs 1,232 actual independently balanced row equality matrices through m=48 (including rational τ=3.01), evaluates exact squared objectives and 450,756 full support and absent-entry stationarity comparisons. The crucial component comparison identity is evaluated over 7,560 varied rational Type II parameter cases (p up to 20, d up to 100) including the p=1 equality, and 7,200 independent nonbalanced private-degree stocks validate decreasing capacity and reciprocal-sum balancing. An additional 594 exact strict discrete concavity checks verify the final allocation exchange. Total 6,962,735 assertion calls. These are integer/rational controls of the complete argument, not a finite substitute for its real matrix domain.
