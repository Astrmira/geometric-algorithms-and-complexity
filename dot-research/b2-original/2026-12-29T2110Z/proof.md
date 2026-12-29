# B2 high-girth native inventory: sharp local distance–defect slope around a specified legal cover

This follows B2-planted-unique-high-girth and B2-high-girth-robust-final-profile. It upgrades the small-distance coefficient in the latter from a very conservative constant to the asymptotically sharp one. Only incidence expansion, residuals of specified sets, and existence of native stocks are studied; no recovery task or solver is involved.

**Theorem.** For any fixed 0<epsilon<1/4, for every sufficiently large N divisible by three, one may choose the same kind of connected simple 3-uniform 3-regular stock, Berge girth at least b=floor(log_2 N/100), with a specified legal X and the global robust profiles of B2-high-girth-robust-final-profile, so that additionally for every given set Y (even of nonprescribed weight) with v=|X triangle Y|<=theta_epsilon N, where theta_epsilon=(1/216)^(1/epsilon)>0,

    D(Y) >= (1-3 epsilon) v.                          (1)

In the balanced language s=|Y minus X|=|X minus Y| this is D>= (2-6 epsilon)s. Moreover the coefficient one in the v-normalization is asymptotically optimal, even for these same high-girth stocks: for every 1<=s with 2s<b, there exist explicit specified balanced changes with v=2s and D=v+2. Choosing s tending to infinity slower than b gives D/v tending to one while v/N tends to zero.

No statement of a uniform coefficient one at all distances is made; theta_epsilon is positive but decreases with epsilon.

## 1. Elementary expansion in the planted configuration

Use the original direct planted random matching from B2-planted-unique-high-girth: 3m=N rows, each with one X slot and two U slots, matched independently to their respective variable stubs. For any variable set S of size v, let Gamma(S) be the distinct rows touching it, irrespective of incidence multiplicity.

Fix v>=1 and q=floor((2-epsilon)v). If |Gamma(S)|<=q, its support is contained in some q-element row set T. Conditional on S containing a X variables and c U variables (a+c=v), the probability all their stubs land in the respective slots of T is

    (q)_(3a)/(N)_(3a) * (2q)_(3c)/(2N)_(3c)
      <= (q/N)^(3v).                                   (2)

Impossible occupancies give zero. The bound follows factor by factor for sampling without replacement. Count all choices of S and T by binom(N,v) binom(N,q). Put k=q/v; for 0<epsilon<1/4, 1<=k<=2-epsilon. The expected count is at most

    [ e^(1+k) k^(3-k) (v/N)^(2-k) ]^v
      <= [108 (v/N)^epsilon]^v,                       (3)

by e<3 and k^(3-k)<=4. For v<=theta_epsilon N the bracket is at most 1/2. Split the integer v at sqrt(N): in the smaller part the bracket is at most 108 N^(-epsilon/2), and the geometric sum tends to zero; in the larger part it is at most 1/2, and the sum tends to zero exponentially in sqrt(N). Consequently with probability tending to one the planted configuration has

    |Gamma(S)| > (2-epsilon)|S|

simultaneously for every nonempty |S|<=theta_epsilon N. This is an existence property of the random stock, not a procedure for testing whether an input has it.

The same random configuration simultaneously has the earlier robust balanced profile, connectedness, and short-cycle separation with probability tending to one, since these were each proved high-probability properties. Choose one with all of them.

## 2. Exact neighbor–defect identity for any changed set

For a given Y relative to the specified legal X, use the changed row types A,E,B,C,F from B2-high-girth-robust-final-profile. Let x=|X minus Y|, y=|Y minus X|, v=x+y, q=|Gamma(X triangle Y)| and B the count of rows with one removed X and two added U labels. Degree counting (valid also for the initial colored slot configuration) gives

    3x=A+B+E,
    3y=2B+C+2F+E,
    q=A+B+C+E+F.
    D=A+B+C.

Direct elimination yields the particularly simple exact identity

    D=2q-3v+2B.                                      (4)

Equivalently the connected-component cycle-rank expression from the earlier note is D_i=v_i+2-2 beta_i+2B_i. Formula (4) highlights that local defect around a known legal cover is controlled by the actual support expansion, even for unbalanced changes. Apply (3) to the changed set to obtain

    D_initial(Y) >= (1-2epsilon)v                    (5)

for every such nonempty v<=theta_epsilon N.

## 3. Dispersed repair preserves the small-distance slope

Perform the same-color dispersed switches from B2-planted-unique-high-girth. They preserve X, the final stock has Berge girth at least b, and distinct repair groups remain farther than r=4b. The localized residual change bound (3) of B2-high-girth-robust-final-profile applies for any specified Y: its initial/final residual changes by at most twice the number of repair groups containing a changed variable.

Fix any Y in the final inventory with v<=theta_epsilon N. Split its changed-incidence connected components into small (fewer than b changed variables) and large (at least b); let the respective sums of changed-variable counts be v_0,v_1. Every small component is a tree by the final girth, so the exact component formula gives D_0>=v_0.

Let Y_1 be the set obtained by toggling only the large components relative to X. No weight adjustment is necessary here: (5) applies to every changed set, including unequal weights. Its final residual is exactly D_1, the sum from the large components. In a large component with v_i changed variables, the incidence support has at most 4v_i vertices. The previous disjoint support-ball argument bounds its number of touched groups by 8v_i/r if it touches at least two; allow one for each large component. Thus the total repair groups touched by Y_1 are at most

    8v_1/r + v_1/b = 3v_1/b.

By (5) and the localized switch bound, D_1 >= (1-2epsilon)v_1 -6v_1/b. Since b eventually exceeds 6/epsilon, this is at least (1-3epsilon)v_1. Adding D_0 gives (1). The original globally weaker but all-weight robust profile and connectedness continue to hold for this same chosen instance, because their proof used the other simultaneous high-probability initial properties.

## 4. Sharp local coefficient via a given alternating path

For completeness, recall the direct local construction (the equal-weight case was proved earlier in B2-given-legal-cover-trade-distance). In any inventory with a specified legal X and Berge girth b, take an alternating path of 2s variable vertices beginning at X, with s in X and s outside, and successive variable vertices sharing a row. Build it one step at a time by taking an incident row other than the previous row and then a variable of the opposite color in that row (every row contains one X and two other vertices). If 2s<b, the resulting incidence walk is nonbacktracking and cannot repeat any row or variable, as repetition would produce a Berge cycle of length less than b.

Toggle precisely these 2s specified variable labels. Its changed support is connected. It cannot contain a cycle, since that cycle would have Berge length at most 2s<b. A row off the alternating path cannot touch two of the changed variables, and a path row cannot touch a third changed variable: either occurrence would create a cycle in the changed support, because the path already connects all changed variables. Thus there is no B row (one removed and two added). Formula (1) of B2-high-girth-robust-final-profile gives exactly D=v+2. Conversely every balanced change of v=2s<b has a forest support with at least one component, and its defects are at least v+2 by that same identity. This proves exact local minimum **as an extremal existence statement**, and the asymptotic sharp slope claim.

## 5. Independent finite controls

The supplied no-optimizer JS replay reconstructs the named m=2000/N=6000 planted switch fixture of the previous package and all 414 predetermined balanced and unbalanced changes. It independently checks (4) using the actual distinct affected-row inventory, in addition to the 50,221 connected component identities. It also reconstructs the named affine group lift over F_17 (N=816) with specified legal first variable class, verifies actual incidence girth 14 by 1,632 full rooted BFS checks, and on each of its 272 selected roots constructs alternating paths with s=1,2,3. All 816 such given changes have no B row and D=2s+2 exactly in the literal row inventory, agreeing with (4).

The probabilistic expansion argument and the final penalty proof are analytic. The finite checks confirm the exact changed-support identities and the sharp small-distance path realization; they are not tests of unknown legal covers or claims that the finite fixtures satisfy the asymptotic event uniformly.
