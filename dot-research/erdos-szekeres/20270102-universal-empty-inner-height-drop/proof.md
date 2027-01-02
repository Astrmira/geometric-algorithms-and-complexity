# A universal root with empty opposite inner overlap is a height-essential vertex

## Theorem

Take any nonempty stage-generic pair-consistent three-order stock. Suppose role r has a universal loop at root w (global maximal role-r input and minimal role-r output). Let f=r+1, g=r+2 be the other two roles, and let O_f be the loop with minimal output in f, I_g the loop with maximal input in g. Suppose their adjacent-bank compatibility relation has no inner pair:
   out(e)>in(h) for every e in E_f except O_f and h in E_g except I_g.
If g_f,g_g≥2, then deleting w lowers at least one of these two ordinary maximum-chain heights. More generally, either a bank is all loops or this height-drop conclusion holds. If the stock has at least two roots with either height one, that role is all loops by the characterization of F-maximal roots (indeed a 1-height role has a single universal loop and no nonloop); we do not need to delete the empty one-root stock. This is a purely ordinal theorem.

Consequently a smallest counterexample to J≥n, which cannot have an all-loop role and must preserve every ordinary maximum-chain height under single deletion, has a **nonempty opposite inner pair matrix for every universal loop**.

In particular for sigma=2 and all three universal loops, the only boxes outside the three extreme lines are two exceptional boxes; every inner compatible adjacent-bank pair with the other universal loop gives a counted exceptional box. The three adjacent pair types supply disjoint such exceptional-box sets. At least one adjacent pair type must have no inner overlap, contradicting the height-drop theorem. This excludes the three-universal branch of a sigma-two minimum counterexample.

For exactly two universal loops (roles1/2 after rotation), the same theorem forces both opposite inner compatibility matrices nonempty. Since they supply disjoint exceptional boxes and there are exactly two, each contains exactly one pair and no other exceptional boxes occur. This is a reduction, not a solution of that remaining branch.

## 1. Before and after the universal root

Rotate so w has role0 universal loop, hence w has globally maximal a and minimal c. Other roles f=1 use (c,d), g=2 use (d,a). Write theta=d_w and split S minus w into L={d<theta} and R={d>theta}. Any root x∈L has x→w ordinarily in g because its d and a are smaller (w maximizes a). Any y∈R has w→y ordinarily in f because its c and d are larger (w minimizes c).

We claim that L has no ordinarily comparable pair in f. If x→y were such a pair inside L, the true f rectangle (input c_x, output d_y) would contain a chain of length two and hence at least two critical arcs. At least one e differs from O_f and has output≤d_y. Meanwhile y→w is a true ordinary g pair, so its spanning rectangle (d_y,a_w) has rank at least two. At least one h differs from I_g and has input≥d_y. This gives a forbidden inner overlap. Thus the claim follows. With pairwise distinct stages it says that the c coordinates strictly decrease along the d-increasing order of L.

Dually R has no ordinary g pair: if x→y in g inside R, combine its rank-two spanning rectangle with the true ordinary f pair w→x. The two rectangles supply e≠O_f with out(e)≤d_x and h≠I_g with in(h)≥d_x, again a forbidden inner overlap. So the a coordinates strictly decrease along the d-increasing order of R. These deductions use genuine critical rectangles, not an abstract inequality on mere endpoint sets.

## 2. Both heights cannot survive deletion

The f height of S is exactly 1+the f height of R: prepend w to a longest R f-chain for the lower bound. Any f-chain in S uses at most one point of L∪{w}, since L has f-height at most one and w is f-incomparable with all of L (its c is lower while d is higher). All other points are in R. Dually the g height of S equals 1+the g height of L: append w, and R∪{w} has g-height at most one.

If L is empty, deleting w immediately lowers f height, since S minus w=R. If R empty, it lowers g height. Thus assume both nonempty. If deleting w preserves both heights, there is a maximum f-chain of S avoiding w that consists of precisely one point x of L followed by a maximum f-chain of R, with its first R point t. Indeed R alone is one short of the full height, and L contributes at most one. Likewise a maximum g-chain avoiding w consists of a maximum g-chain of L, with its last L point s, followed by a single point y of R.

Let ell be the latest point of L in d-order, and rho the earliest point of R. From the strict monotonicity on L and the ordinary f edge x→t,
   c_ell ≤ c_x < c_t.
Since rho is earliest in R, if c_rho<c_t, then rho (distinct from t) could prepend the chosen maximum f-chain of R, impossible. Hence c_rho≥c_t and c_ell<c_rho.

Similarly from the strict monotonicity on R and the ordinary g edge s→y,
   a_rho ≥ a_y > a_s.
Since ell is latest in L, if a_ell>a_s, then ell (distinct from s) could append the maximum g-chain of L, impossible. Thus a_ell≤a_s and a_ell<a_rho.

We also have d_ell<theta<d_rho. Together ell is smaller than rho in all three stage coordinates, forbidden by pair consistency. This contradiction proves at least one height drops.

## 3. Minimum counterexample implications

For the count application, recall that every bank's full height is witnessed as a single fixed-other-arc bucket: choose a maximum ordinary chain, use common partner arcs active at its first/last roots as appropriate, and count spanning rank arcs; both extreme witnesses are the chain endpoints. Replacing one bank by the substock rank profile cannot increase any other bucket (the cumulative rank dominance argument), and deleting witness roots cannot increase J. Therefore any height drop causes a J loss, incompatible with a minimum counterexample (where J=n−1 and every single deletion preserves it). All-loop roles are also already known to satisfy the count. The theorem hence forbids an empty opposite inner compatibility matrix at a universal root in a minimum counterexample.

When Q is universal in the third role, each overlap pair in the other two banks forms a counted box with Q. For example in roles0,1, if f=(u,v),g=(C,D),v≤C, the lower corner (a_min,v,D) is below the output root of g, the upper corner (u,C,d_max) is above the input root of f. Thus all inner pairs produce counted boxes outside the extreme-line union except where a distinguished nonuniversal anchor of another line is involved. For all-three-universal, the inner pairs are exactly pairs with two nonuniversal arcs and the third universal; these are all outside the lines and disjoint by their missing role. There are only sigma=2 exceptional boxes, so some opposite matrix is empty.

For exactly two universals P in role1,Q in role2, the extreme lines are (E0,P,Q), (O0,E1,Q), (I0,P,E2); first/second and first/third intersect, second/third disjoint. Their union has Σg−2 counted triples, and sigma=2 again means exactly two exceptional boxes outside. With Q fixed, any overlap pair of f∈E0 except O0 and g∈E1 except P is outside these lines. With P fixed, any overlap pair of h∈E2 except Q and f∈E0 except I0 is also outside. The two sets are disjoint. By the height-drop lemma neither may be empty in a smallest counterexample; hence both are singletons, consuming both exceptions. No claim about the final remaining singleton-pair case is made here.

## 4. Replay

Run node check.js. It enumerates all normalized-first-order pair-consistent stocks n=2..6 and bounded actual/abstract stocks. For every universal-loop root with no opposite inner pair, independently reconstructs the L/R chains and longest rank heights; verifies both height splitting identities and the asserted deletion rank drop, with empty side cases explicit. It also checks the three-universal sigma-two branch and the two-universal singleton-pair reduction as finite controls. The theorem uses no finite-case inference.
