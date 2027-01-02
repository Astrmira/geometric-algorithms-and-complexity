# Arbitrarily dense later native tail of an unlocked exact: genuine all-size boundary

For every integer u>=4 there is an actual finite GP no-four-cap legal two-bit weak-anchor stock of budget D=u with a saturated exact q at row0, e_q=2, whose first tight weak endpoint is h_u, and whose own row contains one later native at every absolute e=3,...,u-1. None has an admissible true weak expiry before any of these witnesses. Consequently its occupied later-slot baseline is

    sum_{k=3}^{u-1} beta_k = beta_2 (1-2^(-(u-3))),

which tends to the full exact bonus beta_2. In particular there is no universal bound by any fixed fraction strictly below1 on the direct residual after an unlocked exact uses all its own later vacancy slots. This is a family of counterexamples to that proposed payment simplification, not to W<=D+1.

## 1. Explicit choice of real coordinates by finitely many strict inequalities

Use the following chronological order:
h_0,h_1,A_2=q,h_2,A_3,h_3,...,A_(u-1),h_(u-1),V_1,...,V_(u-1),H=h_u,F=h_(u+1).

Take weak h_j=(j,j^2), j=0,...,u-1 initially. Choose a large rational V exceeding all weak heights, so q=(11/10,V/2) is above all these weak points, h0,h1,q cups, and the two inequalities

    slope(q,(u-1,V)) < min_{1<=j<=u-2} slope(h_j,(u-1,V)),
    slope(q,(u-1,V)) < min(slope(h0,q),slope(h1,q))

hold strictly. They hold for all sufficiently large V because u>=4, and the limiting coefficients of V satisfy the strict comparisons. Also choose V large enough that any triple with two weak points followed by a point close to (u-1,V) is a cup (when the second weak is h_(u-1), its positive outgoing slope will diverge as the new point approaches from the right). For h0,h1,q this is automatic for large V.

For each k=3,...,u-1 choose A_k with x=k-1+1/10, y_k>V and greater than all previous heights and all weak heights. Recursively take y_k strictly above every line through two chronologically earlier points extrapolated to this x-coordinate. Such a rational value exists since only finitely many lower bounds occur. Thus **every triple ending at any A_k is a cup**, and A_k→a later weak point has negative slope, while every edge into A_k from an earlier point has positive slope. For q this last positive-incoming property is also true.

Let s_1<...<s_(u-2) be rational slopes strictly inside the above open interval from q's lower slope to the minimum slope from earlier positive-index weak points to (u-1,V). Choose V_i at x=u-1+i epsilon, first height V, with consecutive slopes s_i, for a sufficiently small positive rational epsilon. They approach (u-1,V) as epsilon tends to zero. By continuity, all slopes from q to any V_i are below all s_j, and all slopes from any h_j with 1<=j<=u-2 to any V_i are above all s_j. Every later A_k has y_k>V and therefore negative slope to V_i for sufficiently small epsilon. The h_(u-1)→V_i slopes diverge positively, above all s_j as well. Every triple with two weak points, or with a high then weak point, followed by V_i cups. Every triple with a weak/h0 point then high followed by any V_i caps whenever the middle high is q (both earlier weak incoming slopes exceed q→V_i), or a later A_k (positive incoming, negative outgoing); the same holds if the preceding point is an earlier high A_l.

Choose x_H=u+1. Choose y_H rational sufficiently large, before taking epsilon small, so every triple ending at H with middle point a weak or high vertex cups, and so that the V_i→H slopes exceed all s_j and all A_k→V_i slopes in some sufficiently small neighborhood of the intended V_i. This uses only fixed finite inequalities and a bounded V-neighborhood; it is possible by raising y_H. Then take epsilon small enough that every h_(u-1),V_i,H caps: its first slope diverges, whereas the second stays bounded. This leaves all the earlier strict inequalities intact. Finally choose F at x=u+2 with sufficiently large height so every triple ending at F cups.

All inequalities used are open. The fixed weak coordinates form a strictly convex parabola, hence no three of them are collinear. Choose other coordinates generic rationally within these open conditions (or slightly perturb all coordinates while retaining all the strict inequalities and chronological order). Finitely many collinearity equalities cannot cover the nonempty open set. Multiplying all coordinates by a common denominator yields an integer GP realization. No limiting collinearity, asymptotic perturbation assumption, or unverified combinatorial order type is used.

## 2. Actual turns and no four-cap

The preceding strict inequalities imply:

* Every triple ending in a high A_k cups. Every high→ordinary later weak edge is negative, whereas every weak→later weak edge is positive. All triples of ordinary weak points cup by strict convexity. Thus a cap ending in an ordinary weak vertex must have a high as its middle vertex; the next turn, if any, cups, since the outgoing edge from the weak vertex to a later weak/high/V/H/F has positive slope.
* Every triple ending in V_i whose middle point is weak cups (earlier weak slopes are bounded while the outgoing slope is chosen high; earlier high→weak is negative). A cap ending in V_i can have a high as its middle vertex, but any subsequent V_i→V_j or V_i→H/F turn is a cup after that high (high→V_i below the V slopes). Triples wholly in the V sequence cup. Thus no cap ending in V_i can be followed by a cap. In particular all triples A_k,V_i,V_j and A_k,V_i,H cup, while all triples h_j,V_i,V_j for positive-index j cap.
* Every triple ending H with middle weak/high cups by choice. Any possible cap ending H with middle V has its next turn into F cup. All triples ending F cup.

These cover all chronological positions of endpoints of a possible cap. Hence two successive cap turns (a true four-cap) never occur.

## 3. True cup rank bounds

All cup lengths below count edges. A cup path with an internal high A_k cannot then return to an ordinary weak h_j: its incoming slope is positive and its outgoing high→weak slope negative, giving a cap. Thus a cup path starting at weak h_j and ending before the V sequence consists of a weak chain, optionally followed by a high-only chain. It has length at most l-j when ending at weak h_l or high A_l. The count follows because a high A_k in gap (h_(k-1),h_k) prevents then including h_k or any following ordinary weak. A path starting at high A_i can initially descend to a weak h_i only as its first edge, then use a weak chain and a high-only chain, or remain in highs. Hence lengths to later weak h_l or high A_l are at most l-i+1<=l-1.

A path ending at V_i with earlier vertices cannot enter the V sequence through an internal high, because every predecessor→high→V_i caps. If it enters the V sequence through positive-index weak h_j, it cannot include two V vertices, since h_j,V_i,V_k caps. The special direct start from h0 may use the whole V sequence, with at most u-1 edges; a cup path entering V through weak points can have at most u-j edges from weak h_j. A cup path starting at high A_k can directly use all V vertices (u-1 edges), or descend to ordinary weak chain and then end at a single V; the latter length is at most u-k+1<=u-1. A path starting in V simply uses at most its remaining V suffix.

For endpoint H, if a weak-start path enters V via the last ordinary weak h_(u-1), it cannot continue to H because that last turn is a cap. If it enters one V from an earlier weak h_j, the resulting weak chain plus one V plus H has length at most u-j. The special direct h0-to-V chain plus H has u edges. Without V, the previous weak/high-chain count also gives at most u-j for weak h_j. A path starting high A_k has length at most u to H; in fact A_k,V_1,...,V_(u-1),H is a true cup of exactly u edges. Paths starting V_i have exactly the available maximum u-i edges to H. Every path ending F can add at most one edge to any of these preceding bounds.

It follows that every incoming cup rank is at most the E label below, and the stronger pair upper bound U(i,j)<=E_j-lambda_i holds for the desired lambda of all weak h_j and V_i. For q to any ordinary weak h_j or later high A_j the stronger bound U<=j-1 holds, and to H/F the maximum bounds are u/u+1. Moreover q has no actual two-edge cap to H (all its possible intermediate turns into H were chosen cups) or F.

## 4. Legal labels, actual scores, and density

Set D=u and assign:

* weak h_j (including H) E=j,t=1,S=j-1; final F E=u+1,t=1,S=u;
* high A_k E=k, with q=A2 t=2,S=0 and each A_k for k>=3 t=k+1,S=-1;
* V_i E=u+1,S=i-1,t=u+2-i (i=1,...,u-1).

All individual incoming cup ranks are <=E as proved. All outgoing caps have length at most2 by actual no-four-cap, and F_i=D-S_i>=2 for regular vertices; weak tail H has only F after it so its F_i=1 suffices, final has F=0.

For regular weak h_j and V_i, the stronger pair cup bound and C<=2 give U+C-1<=E_target-S_source. For highs other than q, S=-1 and ordinary U<=E suffice. For q, its pair cup rank to ordinary weak h_j or high A_j is <=j-1 and C<=2; to V_i E=u+1 and U<=u; to H/F C=1 and U<=their E. Thus every pair margin holds. All labels are therefore actual legal.

Apply the established cup-only backward score formula. Weak h_j have lambda=e=j (their pair cup bounds give lambda>=j and truncation E=j gives equality); similarly H/F. High A_k has lambda=0 by its real length-u cup to H and all incoming cup bounds preventing negative lambda. Its predecessor weak h_(k-1) has a true type2 edge into A_k (cap successor h_k exists), giving A>=k; truncation E=k gives e=k (q included). V_i has lambda=i via its exact suffix cup to H and all corresponding stronger upper bounds; its incoming from h_(u-1) is genuine type2 (cap successor H), giving e>=u. For every incoming predecessor the direct cup continuation to F gives backward score A<=E_F-1=u since every turn into F cups; hence e_V=u. Thus every regular point has the claimed actual two-bit labels. In particular q is an exact with row0,e2; all V_i are doubles and later A_k are S-gap/E-free neutrals.

For each ordinary weak h_j with j<u, either it precedes q or U(q,h_j)<=j-1, so no tight weak expiry exists there; H is the first true tight weak endpoint and lies after all later A_k. The claimed contiguous later native offsets and density follow. The result strengthens the actual 11-point single-later-native boundary to arbitrary tail density; it does not refute weighted W.
