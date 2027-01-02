# Blocker-free weak-zero interior full-row insertion

## Theorem and exact sufficient obstruction

Take an actual legal finite GP no-four-cap weak-anchor stock (every regular row has a weak fee-one zero; optional fee-one peaks; saturated tail). Let h=h_y be any regular weak zero with E=e=lambda=y, S=y-1. Assume there is no tight outgoing two-cap pair at h, i.e. for every actual j>h with C_hj=2,

    U_hj <= E_j-y-1.

Equivalently there is no original pair at h with C=2 and U=E_j-y; the cup envelope gives U<=e_j-y<=E_j-y. In a canonical stock these are exactly the true outgoing blockers from h to E=e targets. Then one can insert an entire full row immediately at h, increasing D and W by one each, preserving the weak-anchor family and all old missing-peak/full patterns (old h's pattern moves one row right, and the row y becomes full). The new weak zero reproducing h's original pattern is again blocker-free, so insertion can be iterated indefinitely at this location. Later original weak zeros preserve their blocker-free status under the insertion. This is a sufficient condition for this specific padding construction, not a claim that every tight blocker precludes every possible geometric extension.

Consequently the weak-anchor weighted inequality holds for any number of adjacent missing-peak rows whenever every missing peak that immediately follows another missing peak has a blocker-free weak zero. Insert one full row at each such later defect (in original left-to-right order, tracking shifted row); all missing peaks become isolated with at least one full row separating them, still all zeros weak, saturated tail. The proved arbitrary isolated-weak-defect theorem applies there. Since each insertion preserves excess W-(D+1), the original obeys W<=D+1. It leaves blocked adjacent weak defects open.

## 1. Actual local geometric insertion

Let μ=max slope(i,h) over all old i<h (if none, -infinity). Let α be maximum last slope slope(j,h) of any old cap i,j,h (if none, -infinity). Let β=min slope(h,j) over all old j>h (if none, +infinity). No-four-cap gives α<β: for any cap i,j,h, the turn j,h,l to every later l must cup, hence slope(j,h)<slope(h,l). Let γ=min slope(h,j) over all outgoing actual type2 edges (those with cap successor), or +infinity if none. Every such edge forces all predecessor turns cup, so μ<γ. Also β<=γ when such edges exist.

Choose finite L with α<L<β and not equal to any old incoming slope to h. Choose finite M with max(μ,L)<M<γ (possible since L<β<=γ and μ<γ). Insert p close to h on slope M and z slightly farther right, with slope p→z=L. Choose the ratio of the two x increments so the weighted average slope h→z is as close to L from above as necessary: in particular still <β, and in the same strict cell of all incoming slopes s(i,h) as L. Scale both increments small so h<p<z<first old successor and the following strict signs hold, using continuity and the original strict gaps:

* any triple replacing precisely one occurrence of h by p or z, with two other old vertices distinct from h, has the old sign;
* i,h,p cups for every old i<h (M>μ);
* h,p,z caps (M>L);
* h,z,j and p,z,j cup for every old j>h (both local slopes <β);
* if i,j,h is an old cap, then j,a,b cups for any two ordered local vertices a<b in {h,p,z} (all local slopes >=L>α, and incoming slopes to p,z close to old slope(j,h));
* if h,i,j is an old cap, then h,p,i cups since M<γ<=s(h,i);
* for any old i<h, i,h,z caps iff i,p,z caps iff s(i,h)>L (by the same incoming-slope cell and small perturbation).

All these inequalities are strict and only finitely many; choose rational perturbations avoiding any remaining collinearities. The point pair p,z is chosen along slope L and local slopes h→p=M,h→z a strict convex combination; no triple of the three is collinear. For triples with two cluster points and an old vertex, avoid finitely many equalities even when a sign is not prescribed. Thus actual GP holds.

No four-cap: with at most one local point, replace it by h and recover old signs. With all three h,p,z, a preceding old vertex gives cup i,h,p before local cap; a following old vertex gives cup p,z,j after local cap. With two local vertices a<b and two prior old vertices i,j, any first cap i,j,a replicates i,j,h and hence j,a,b cup by the α-gap. With two local vertices followed by two old i,j, either the local pair is h,z or p,z, whose next turn cups, or it is h,p; if the second turn p,i,j caps, it replicates h,i,j cap and then h,p,i cups by the γ-gap. With one old vertex on either side, pair h,p guarantees its incoming turn cup, pairs h,z or p,z guarantee their outgoing turn cup. Hence no four-cap.

## 2. Exact old-pair rank bounds

Keep old h. Shift all old points strictly after h by E,S each +1 (t unchanged); old points at/before h unchanged. New D'=D+1. Insert p,z with E=y+1, S=y, t=1. Their F'=D+1-y, old points before/at h increase F by1, old later points keep F.

For old i<h<j, any cup path through the cluster uses at most two local vertices because h,p,z caps and they are consecutive in the x order. Replace its nonempty local segment by h, losing at most one edge. The replacement preserves cups at the adjacent old vertices by sign replication, and the new middle turn i',h,j' is also cup: otherwise strict old cap means slope(i',h)>slope(h,j'), and by proximity slope(i',first local)>slope(last local,j'), contradicting increasing slopes of the original cup path. Choose the small perturbations satisfying this separation for every such old i',j'. Thus U_new<=U_old+1. Any cap of length2 between old endpoints has only one middle point, so if local, replacement by h preserves sign. C_new<=C_old. Pair margin increases one (E_j shifted, S_i not), enough. For old endpoints both strictly before or both strictly after h, ranks unchanged (no path uses cluster) and pair margin unchanged. Old incoming rank for any later point increases by at most one via same replacement argument (if a path originates in cluster, collapsing to h only loses at most one), covered by E+1.

## 3. Pairs ending at p or z

For old i<h, cup to p has length at most U_i,h+1; cap cannot use h as intermediate because i,h,p cups, so C_i,p<=C_i,h. Target E increased one over h, enough.

For target z, cup uses at most two local vertices (including endpoint z), so U_i,z<=U_i,h+1. If C_i,z increases over old C_i,h (it is then 2 versus1), its intermediate vertex must be h or p, because any old intermediate cap would replicate to h. Thus either i,h,z or i,p,z caps, equivalent to both by the local slope cell. Then **no cup path from i to z can contain h or p**: a cup path from i to h has final slope at least its secant slope(i,h), which is greater than slope(h,z); similarly a cup path to p has final slope at least slope(i,p)>slope(p,z). Any cup ending z must therefore replace only z by h without loss, so U_i,z<=U_i,h. Hence U+C increases at most one even when cap increases. This checks pair margin to z with E increased one.

The secant-slope claim is the elementary weighted average of the slopes of an x-monotone cup path, with positive x-increment weights, so its last slope is at least the secant. Individual u_p,u_z<=u_h+1<=y+1.

For local pairs h,p and p,z direct ranks1,1 and margins2,1 respectively. For h,z, triple h,p,z cap gives ranks1,2 and margin2. All legal.

## 4. Pairs starting from the cluster

For h→old j>h, cup can gain at most1 by collapsing cluster (if it uses two local points); cap<=2. If old C=2, cap cannot increase and margin increased one. If old C=1, cap may increase one, but the old pair has spare margin: U_hj<=e_j-lambda_h<=E_j-y while E_j-S_h=E_j-y+1>=U_hj+1. Thus the new margin plus1 absorbs both possible increments.

For z→old j, replace z by h in all admissible paths (old later geometry unchanged); U,C exactly old h→j. New E_j+1 and S_z=y=S_h+1 leave the original margin unchanged, enough.

For p→old j, cup paths possibly include z and gain at most1 over old h→j. No cap path can use z since p,z,j' always cup for any following old point, and other cap paths replicate replacing p by h; C_new<=C_old. Its new margin E'_j-S_p equals old E_j-S_h=E_j-y+1. If old C=1, the one-unit weak-zero margin just established covers the cup gain. If old C=2, the blocker-free hypothesis U_old<=E_j-y-1 gives old margin>=U_old+2, again enough for cup gain1 plus C-1=1. This is exactly where the tight outgoing blocker would obstruct this proof.

Individual outgoing cap bounds: old points after h keep original F and identical outgoing geometry. Old points at/before h gain one F and actual v<=2 (any nonfinal old point had v>=1, thus enough). New p,z for regular y<=D-1 have F'=D+1-y>=2. Every individual and pair legal inequality is therefore checked. The two inserted fees are1 and all old fees unchanged, so W grows by1 as D grows by1.

## 5. Actual state recomputation and repeatability

Use pure-cup min formulas, not arbitrary reassignment of abstract row indices.

For old i>h, all actual outgoing geometry is unchanged and all future E shifted +1, so lambda'_i=lambda_i+1. Every old conditioned incoming A (with old predecessor) shifts +1. The new predecessor p or z gives the same initial-cup admissibility into i as old h, by strict sign replication for triples p,i,j or z,i,j with old i,j>h. Thus new A from p/z equals old A_hi+1; taking maxima gives e'_i=e_i+1. In particular all later weak-zero/peak anchors and their missing/full patterns shift one row.

For old i<h, every candidate to old later j>h increases E by1 and cup rank by at most1; new candidates to p,z increase E from E_h by1 and cup length from i→h by at most1. All candidates to points at/before h unchanged. Hence lambda'_i>=lambda_i. Earlier weak zeros have E fixed and lambda=E so remain exactly weak. Earlier fee-one peak p_r occurs before unchanged weak h_(r+1) (possibly h itself); lambda'_p>=r but any value>=r+1 would force type2 into e'_h_next=r+1 despite e'_p>=lambda'_p. Thus lambda'=r, e'=r+1 (same row/e uniqueness excludes e'=r because h_r already exists). No earlier high can enter new rows y or beyond: every old point i<h has new lambda'<y once h is verified weak, since otherwise its edge to h would demand e'<e_h=y while e'>=lambda'. High fees unchanged. Hence earlier weak/full or weak/missing-peak anchor pattern preserved; high points may shift within these earlier rows but no new fee-one anchors spontaneously appear.

For h itself, paths to p and z give E minus U at least y (both direct cup, h,p,z cap); paths to old later j gain at most one cup with E+1; hence lambda'_h>=old lambda_h=y. E_h=y fixes lambda'=e'=y. For z, every outgoing conditioned state into an old later point equals old A_hj+1, because first-edge admissibility with preceding z replicates old h. Thus all outgoing terms are at least y+1 by old lambda_h=y; E_z=y+1 gives lambda'_z=e'_z=y+1. For p, edge p→z true type1 (all p,z,old later cup), so A_pz=lambda_z=y+1. Other outgoing states into old later j equal old A_hj+1>=y+2; with E_p=y+1, min gives lambda_p=y. Actual h→p has cap successor z and is true type2, so A_hp>=e_h+1=y+1, forcing e_p=y+1. Therefore h,p really form full regular row y; z is weak zero of row y+1, with optional shifted old p_y now its peak. Every old high after h shifts λ/e by1; none of their fees change. Old saturated tail simply shifts one row and remains saturated.

Finally z has exactly original h's outgoing ranks to each old later vertex by replacement, and their E,lambda and its own lambda shifted +1. Hence the tight outgoing blocker condition for z is precisely the same as for h. Later old weak zeros likewise keep all outgoing ranks and shifted E/λ differences. Iterating can insert arbitrarily many full rows before any originally blocker-free weak defect without altering that property at subsequent old defects.

This also explains the blocked case: the constructed p can acquire an extra cup edge through z while replicating the old double-cap pair of h, and its S was increased by one, so a tight old blocker has no guaranteed spare margin. We do not assume such a blocker is absent at a general weak zero.

## 6. Consequence for adjacent missing peaks

Take a weak-anchor stock with any number of weak missing-peak rows. If a missing row directly follows another missing row, suppose this later row's weak zero is blocker-free as above. Insert a full row at each such later original defect in left-to-right order; it shifts that original defect right and places a real full row at its previous position. All later originals retain their blocker-free test, so repeat through entire list. All previous defects now isolated by at least one full row; weak zeros and saturated tail preserved. The exact isolated-weak theorem gives W_new<=D_new+1. Each insertion changed W,D equally, so original W<=D+1. This proves an arbitrary-length continuous-run subfamily by actual padding, and localizes the remaining adjacency obstacle to real outgoing weak-zero blockers rather than arbitrary zero-order guesses.
