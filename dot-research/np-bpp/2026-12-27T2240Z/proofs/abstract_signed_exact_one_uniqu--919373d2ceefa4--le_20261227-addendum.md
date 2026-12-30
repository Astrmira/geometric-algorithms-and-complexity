# Signed exact-one ternary: unique Boolean word despite unbounded real and primitive integer dimension, no torsion

Abstract complementary counterexample to the supplied-reference terminal lattice theorem. It separates Boolean exact-one dimension from real/integer cone dimension even when the row lattice has no modular torsion.

## Construction

For m≥1, each block has five distinct variables u_i,v_i,a_i,b_i,c_i and three proper signed exact-one rows:
(1−a_i)+u_i+v_i=1,
(1−b_i)+a_i+u_i=1,
(1−c_i)+a_i+v_i=1.
These are precisely the integer equations
a_i=u_i+v_i,
b_i=2u_i+v_i,
c_i=u_i+2v_i.
For each consecutive pair i,i+1 introduce one new distinct variable d_i with actual proper signed row
(1−d_i)+u_i+u_{i+1}=1,
i.e. d_i=u_i+u_{i+1}. The system connected by these rows. Total n=5m+(m−1)=6m−1 variables, M=3m+(m−1)=4m−1 distinct proper signed ternary rows. Each u_i occurs in its a,b rows and at most two connectors (degree≤4); each v_i twice, each a_i three times, b_i,c_i,d_i once. Thus bounded occurrence, no identical support rows. No cubic-regular assertion.

## Unique Boolean exact word

In any Boolean feasible solution u_i,v_i∈{0,1}. If u_i=1 then b_i=2+v_i≥2, impossible Boolean; if v_i=1 then c_i=u_i+2≥2, impossible. Hence u_i=v_i=0 for every i, then all a_i,b_i,c_i,d_i=0. All-zero word genuinely satisfies every original signed row (each row's negated owner literal true and other two false). Thus Boolean solution space singleton, affine dimension0.

## Exact large real/integer/nonnegative dimensions and no torsion

The variables u_i,v_i can be prescribed arbitrarily as real numbers or arbitrary integers, and the displayed equations uniquely reconstruct all owners by integral affine (here homogeneous) formulas. Thus real affine dimension and rank of full integer solution lattice exactly 2m. The embedding in Z^{6m−1} is primitive: projection onto actual u_i,v_i coordinates is integral left inverse. For nonnegative cone of integer/real solutions, precisely take u_i,v_i≥0 (every reconstruction coefficient nonnegative). This cone is linearly isomorphic to an orthant of dimension2m; it is not small-dimensional even though Boolean solutions unique.

The actual signed integer coefficient rows have a square minor on the M owner columns a_i,b_i,c_i,d_i. In topological owner order this minor triangular with each diagonal −1 (or +1 if multiplying row by−1), offdiagonal only earlier owner coefficients in b_i,c_i rows. Hence determinant ±1, rank M over reals and modulo2, and integer row lattice saturated in its real row span (a unit full-rank column minor makes the row-to-pivot map integral inverse). No finite torsion factor in primitive row lattice quotient. Modulo2 dimension therefore also n−M=2m. This is not the elementary-two-torsion rank gap of earlier three-variable signed block example.

Reference-normalized local cone reduction (allzero reference) sees acyclic owner→head sum DAG with exactly2m terminal variables and no residual equations. Path-count coefficient2 appears in b_i for u_i and in c_i for v_i, forcing each terminal zero ONLY when Boolean upper bound1 imposed. This precisely illustrates coefficient-forcing criterion, not failure of integer lattice projection. 

Thus bounded exact Boolean solution-space dimension does not imply bounded real affine dimension, bounded integer lattice rank, bounded nonnegative cone dimension, or bounded number of local terminal coordinates. This holds on connected proper signed ternary systems of bounded occurrence with no modular torsion. No generically small parameter, no complexity lower bound, no external application.