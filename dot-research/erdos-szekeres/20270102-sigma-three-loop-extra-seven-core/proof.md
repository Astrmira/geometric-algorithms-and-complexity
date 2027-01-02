# The loop-only sigma-three exception has a core of at most seven roots

## Statement

Consider a nonempty pair-consistent stage-generic three-order stock with sigma=3 and no universal loop. Its three disjoint extreme lines omit precisely one counted box. The proved loop-bank classification forces exactly two loops O_r,I_r in every role. The nonloop-bearing exceptional box case has been handled separately. Suppose the exception is loop-only, hence all O or all I.

If it is all O, let W be the roots where all three O loops are raw active. Then |W|≤7. All other roots split into three true ordinary chains C_r: at a root of C_r, the three loop-activity states are both at r, I-only at r+1, O-only at r−1. Every nonloop arc, if raw active at all, is active only at a member of its own role's C_r. Consequently n≤Σg+7=J+6. At most one root is outside all three extreme membership sets X_r. The dual all-I exception gives the same statement with simultaneous I activity. This is a genuine bounded core decomposition, not yet the desired J≥n for the loop-only exceptional branch.

## 1. Activity pattern classification

Prove the all-O case. The only missing loop triple is all I, since the six extreme-line loop boxes are the nonconstant O/I triples and all-O is the unique extra. At a root x denote the raw activity indicators of O_r,I_r by o_r,i_r. Every role has an active loop, so o_r∨i_r. Consecutive loop-bank separation out(I_r)≤in(O_{r+1}) proves
   i_r=0 ⇒ x_{r+1}<out(I_r)≤in(O_{r+1}) ⇒ o_{r+1}=1,
using I_r's global maximum input and O_{r+1}'s global minimum output. Thus i_r∨o_{r+1}, and not all i_r can hold (the all-I raw triple would count).

If x∉W, then some o_k=0. Nonemptiness gives i_k=1; separation from role k−1 gives i_{k−1}=1. Not all i hold, hence i_{k+1}=0. This gives o_{k+1}=1, and separation from k+1 gives o_{k−1}=1. Therefore the activity states at k−1,k,k+1 are both, I-only, O-only. Assign x uniquely to C_r with r=k−1. Its unique extreme membership is r.

If a nonloop arc is active at any root, arbitrary active partner loops form a counted raw triple. Since the extra is loop-only, the nonloop must be on its own extreme line and both other roles' active loop sets must be exactly I_{s+1},O_{s−1}. This cannot hold at W, and by the classified pattern at any outside root can hold only for the nonloop's own role s=r.

## 2. The outside type classes are ordinary chains

Take distinct x,y∈C_r and suppose their ordinarily comparable role is t≠r. If t=r+1, orient x→y in role t, keep the fixed O_{r−1}, and choose any common role-r loop (active sets in role r are nested by F-comparability). Their true role-t spanning rectangle has rank≥2, and all its arcs with those common partners count by y lower source, x upper target. With fixed third O_{r−1}, line t is excluded (it requires I_{r−1}); other lines can give only I_t,O_t in the varying role, and all-O adds at most the same O_t value. But O_t has globally minimal output; if it occurs in the rectangle, its input≥x_t makes it active at x, contrary to the I-only state in t=r+1. Therefore the rank cannot be ≥2.

If t=r−1, use the fixed I_{r+1} and any common role-r loop. Line t and the all-O exception are excluded by this fixed I, and other lines can again give only O_t,I_t. I_t occurrence in the spanning rectangle makes it active at the later root (output≤y_{t+1}, global maximal input), contradicting the O-only state in t=r−1. Hence every pair of C_r is ordinarily comparable in role r and |C_r|≤g_r.

The exact threshold description is also useful: for x∈C_r,
   x_r<out(I_{r−1}),    x_{r+1}>in(O_{r+1}),
because the predecessor I and successor O are inactive. For any w∈W, w_{r+1}≤in(O_{r+1}), so its output precedes the entire C_r. If I_{r−1} is active at w, then w_r≥out(I_{r−1})>x_r, so w is F_r-comparable, rather than ordinarily comparable in r, to all C_r. This gives exact possible core-chain extension directions without claiming the necessary extension always exists.

## 3. Seven-code core capacity

Take any ordinary-r chain inside W. The two other O loops are active at every member. Its true spanning rank rectangle yields counted boxes with these partners. With both other O labels fixed the only possibilities are the all-O exception and the triple having I_r in role r (on line r−1). All other extreme lines require a differing I in a fixed coordinate. Thus ordinary-r chain length inside W is at most two.

For w∈W let h_r(w) be the longest ordinary-r chain in W ending at w, equal to one or two. If h_r(w)=2, the chain's rank-two spanning rectangle with the other O partners must contain I_r. It is active at w since its input is globally maximal and its output≤w_{r+1}. Hence no w has all three h_r(w)=2, since that would make the forbidden all-I raw triple. Distinct roots have distinct rank vectors: an ordinary-r pair x→y strictly increases ending rank h_r. The rank vectors therefore inject into {1,2}^3 minus (2,2,2), giving |W|≤7.

A root outside all X_r extreme memberships must lie W by Section 1. At W, absence of every membership forces all i_r=0; all h_r then equal one, by the preceding implication. The injective rank vector permits only one such root. Summing the outside chain lengths and core size gives n≤7+Σg=J+6.

The all-I case follows by the exact order involution (a,c,d)↦(−a,−d,−c), where signs mean reversing each stage order, not assuming additive scores. This reverses the cyclic stage sequence and arc endpoints, exchanges the separate lower/upper witnesses and O/I, preserves pair consistency and counts, and permutes the ordinary chain roles. Equivalently repeat the proof with starting ranks.

## 4. Exact controls

Run node check.js. It enumerates normalized pair-consistent stocks through n=6 and bounded actual/abstract stocks. It filters the loop-only exceptional boxes of no-universal sigma-three stocks, maps all-I by the stated involution, checks the precise activity states, nonloop raw activation restriction, outside class ordinary order, seven-code injection, and threshold/F-comparability statements. The observed maximum core size in these controls is three; this is finite evidence, not an assertion that the uniform seven bound is sharp or can be reduced. Actual strict-GP fixture is provided.
