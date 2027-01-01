# High-power price tax: exact exponential growth base 3/2 and leading coefficient 1/2

Define H_p as the supremum of [C_p−W_p(T)]/[U_p−W_p(T)] over actual planar stocks without three collinear and with a cactus unrestricted optimum for price |e|^p, over positive residuals, where p≥1. Alternatively take the supremum of the minimum plane residual ratio relative to any actual navigating cactus G; both versions below have the same asymptotic squeeze. T is a complete Euclidean MST (also minimizes any power price). The earlier sharp-three proof gives H_p=3 for 1≤p≤1+log₂3. This packet proves the following **sharp high-p asymptotic**:

    (1+(3/2)^p)/(2−2^(−p)) ≤ H_p
                     ≤ 2 + (3/2)^p/(2−2^(−p)),
    H_p / (3/2)^p → 1/2 as p→∞.

The lower already exceeds 3 at p=4, strengthening the earlier fixed stock's p=12 counterexample. The exact transition p where the three-law first fails remains open. The high-power tax as a function of p is precisely exponential to leading coefficient, even for β=1; this is not a failure of the actual Euclidean length p=1 theorem.

## 1. Upper from sharp-three physical construction, all p≥1

In a missing-MST unicyclic block use the same notation as in T16030: r=|ab|, L1,L2 original two extra lengths, r≤L_i<2r by the strict endpoint witness and MST cut. For a power p denote exact residual R_p=L1^p+L2^p−r^p. Noncrossing-extra case is bounded by 3R_p for every p≥0. Contained-MST cycles have coefficient2.

For the crossing case the actual constructive proof buys T plus two visible spokes ≤L2 and one ≤|uv|<L1+L2−r. Thus residual ratio ≤2 + (L1+L2−r)^p/R_p, since L2^p≤R_p. Write x=L1/r,y=L2/r,z=(x+y)/2 in [1,2), use convexity of x↦x^p for p≥1:

    (x+y−1)^p/(x^p+y^p−1)
       ≤ (2z−1)^p/(2z^p−1)
       ≤ 3^p/(2·2^p−1).

The derivative sign of the middle expression is the sign of z^(p−1)−1: differentiate numerator and denominator, cancel common positive 2p(2z−1)^(p−1), yielding (2z^p−1)−z^(p−1)(2z−1)=z^(p−1)−1≥0. So its maximum occurs at the endpoint 2. This gives the claimed upper, at least 3 for p≥1; thus it also includes the noncrossing and contained cases. The same physical plane construction works globally on a cactus, so sum of local transformed residuals preserves the bound. No angular or path reconstruction is assumed to be price-specific.

## 2. Six actual sites in a flattening trapezoid
For sufficiently small positive e take the exact rational-coefficient family

    a=p0=(−1,2e),   b=p1=(1,0),
    u=p2=(3−e,e),  v=p3=(−3+e,10e),
    t1=p4=(6/5,1/e), t2=p5=(1,3/e).

The core is a thin convex trapezoid-like quadrilateral ordered a,b,u,v. The two outside targets lie in the SAME actual branch attached through v; this is essential. Merely placing arbitrary almost-parallel targets at different gates could violate strict navigation.

For all sufficiently small e, all distances are pairwise distinct and all triples noncollinear (the exact eventual leading polynomial certificate below checks this). The complete forced nearest edge set and MST are

    M={av,bu,vt1,t1t2}={03,12,34,45},
    T=M+ab.

Indeed intra-pair distances av,bu are 2−e+O(e²), smaller than r=|ab|≈2; t1 closest to v among core and closer to v than t2, t2 nearest t1. The two other core diagonals au,bv have lengths tending to4, and uv to6. The true complete MST therefore adds ab. Their exact symbolic ranks are checked below.

For outside target t1, core squared-distance order is v<b<a<u; for t2 it is v<a<u<b. These follow, for example, by looking at leading scores 2p_x t_x−p_x²+2p_y t_y: for t1 the four a,b,u,v scores at e=0 are .6,1.4,.2,3.8; for t2 they are 9,1,3,45. t1,t2 form an actual chain through v, so G=M+au+bv serves every original ordered navigation row. This is checked in the exact eventual row table; it is a six-site cactus with four-cycle a-v-b-u-a and two leaf-path bridges. The diagonals au,bv cross properly. The distinct required residual rows

    b→t1: {bv,bt1},
    u→t2: {ua,uv,ut1,ut2}

are disjoint and have uniquely cheapest choices bv and ua respectively, since all anchor alternatives diverge in length and |uv|→6>|ua|→4. Thus G is the unique unrestricted optimum for every strictly increasing positive price, including every fixed p>0, once the parameter is sufficiently small. This makes it a genuine β=1 optimum for the lower theorem.

Any plane graph has to serve b→t1. For a fixed p>0, choosing bt1 is too costly compared with the finite-cost added edges in the displayed plane witness as e→0: the common mandatory base M cancels from the comparison. Hence every plane optimum for sufficiently small e contains bv, cannot contain crossing au, and must buy uv to serve u→t2, as its other alternatives diverge. The true row a→b has precisely {ab,au}; therefore ab is also forced by the presence of bv. These three extras are distinct. The graph

    G_C=M+bv+uv+ab

is actually plane and navigates all original rows (checked exactly, or directly using the core target paths and the two outside distance orders). It is therefore the unique plane optimum for each fixed positive power for sufficiently small e.

## 3. Limit lower and squeeze
All mandatory edges cancel against T. Taking e↓0 for any fixed p≥1,

    U_p−W_p(T) = |au|^p+|bv|^p−|ab|^p →2·4^p−2^p,
    C_p−W_p(T) = |bv|^p+|uv|^p →4^p+6^p.

So H_p≥(1+(3/2)^p)/(2−2^(−p)). At p=4 this is (1+81/16)/(2−1/16)=97/31>3. Dividing by (3/2)^p and combining Section 1 proves limit exactly 1/2. The e↓0 choice may depend on fixed p: we take the supremum defining H_p first, then p→∞. This is not an unjustified simultaneous e,p limit or claim of attainment.

Together with the old p≤1+log₂3 sharp-three range, the true first transition is between that constant and 4. More precisely whenever (3/2)^p+3·2^(−p)>5 the needle lower refutes a factor three; no identification of sharp H_p in the intermediate range is claimed. This stock has only six actual labels and one simple cycle.

## 4. Exact native certificates
The self-contained Python verifier represents scaled coordinates eP as rational polynomials in e. Every squared-distance difference and triple orientation is a polynomial: its first nonzero coefficient exactly decides eventual strict sign. It establishes the full sorted 15 distances, all 20 triple orientations, precise actual nearest/MST sets, all row supports including the three key rows, and all actual crossing/plane/target predicates of both graphs. It verifies the exact limiting leading coefficients (r²→4, both diagonal squares→16, uv²→36 after dividing by e²). Anchor alternative squared distances diverge as certified by degree zero in scaled stock. The output stores all signed leading coefficients.

Five independent literal integer stocks e=1/k for k=100,300,1000,10000,100000, scaled by 5k², have exactly those signs, and all actual 2^11 optional subsets are independently enumerated for p=2,4,6,10,20 by integer power prices. Each true unrestricted and plane minimum is unique as stated. The finite controls are independent of the eventual polynomial and analytical proof.
