# General endpoint rank transport and the exact one-nonloop upset defect

## 1. General one-sided transport for any weighted role

Use the actual weighted two-stage chain table L(s,t) of any role and its nonnegative critical arc masses M(u,v). Write the two stages s,t. Let F be their opposite partial order x≤_F y iff s_x≤s_y,t_x≥t_y. The preceding all-loop theorem established that simultaneous **own-cut-active** transport to critical arc slots is possible iff every positive arc is a loop. We now give an exact universal relaxation, requiring only one actual endpoint of the selected arc to be above the root in F.

**Endpoint theorem.** For every nonnegative real-weight stock, all root weights can be assigned to critical arc mass slots so that each slot's assigned roots are an F-chain, and every root assigned to an arc lies below that arc's **out-root** in F. There is a symmetric assignment with the **in-root** instead. These two assignments need not agree.

**Proof of out-root version.** Let H(x) be the maximum weight of an actual increasing role chain ending at x (including x). Sort all positive critical arc mass intervals in nondecreasing order of their output score t; arcs sharing an output may use any order. Their total length is the maximum global chain weight g=L(-∞,+∞). Assign x the layer interval

    (H(x)-w(x), H(x)].

If x precedes y in the role's increasing order, H(y)≥H(x)+w(y), so their layer intervals do not overlap (except immaterial endpoints). Thus each mass slot's roots are pairwise role-incomparable and hence an F-chain.

It remains to prove that at almost every layer h in x's interval, the arc output root is above x in F. Process actual roots in increasing first score s. For each positive layer h define the current tail threshold τ_h to be the least second score t at which the processed prefix has a role chain of weight at least h, or +∞ if no such chain exists. This minimum is an actual processed root's second score whenever finite. The threshold never increases as more roots appear.

Just before x is processed, the maximum weight of a chain in the prefix with all second scores ≤t_x is exactly H(x)-w(x): by strict scores any such chain can append x, and deleting x from a maximizing chain ending at x yields such a prefix chain. Thus for h∈(H(x)-w(x),H(x)] no earlier chain can attain weight h with second threshold ≤t_x. When x appears the new minimum tail becomes exactly t_x: a maximizing chain ending at x attains h, and a newly available chain attaining h at a smaller second threshold could not use x at all. Every later strict decrease of τ_h is caused by the newly inserted root and equals its second score (a newly available chain must use that last-by-first-score root as its final member). Consequently the final tail threshold at layer h equals t_y for some y with s_y≥s_x and t_y≤t_x.

By the telescoping identity L(-∞,t)=Σ_{v≤t}M(u,v), this final layer tail is exactly the output score of the critical arc interval containing h, independent of which input is paired with it. Thus y≥_F x, proving the theorem. At an endpoint of a mass interval choose any consistent convention; it has measure zero. Zero-weight roots require no mass.

The in-root version follows from the same argument on the reversed increasing chain, interchanging and negating the two stage coordinates (s',t')=(-t,-s). In the new critical matrix the arcs are reversed with negated endpoints, and the opposite-order relation to their new out-root is exactly below the original in-root in F.

This assignment does not make the arc itself own-cut-active in general: a nonloop's two endpoints have opposite F-order roles, and a root may fail the other threshold inequality. In particular in role2=(d,a), the out-root assignment ensures d_x≤d(out) and a_x≥a(out); it may not satisfy d_x≤d(in). This is precisely the temporal lag remaining in the plane-volume transport.

As a consequence, the terminal endpoint-chain flow is always feasible if each arc mass is placed on its out-root rather than requiring arc-active slots; equivalently every F-upset U satisfies

    ℓ(U) ≤ Σ_{e: out-root(e)∈U} M(e),

and symmetrically the in-root analogue. Indeed a maximum role chain in U has disjoint assigned mass slots, and any assigned out-root above its member belongs to U by upward closure. This is stronger than the separate principal-rectangle inequalities.

## 2. Supermodular global defect from nonloop mass

Let m_x be the diagonal loop mass and define for every F-upset U

    f(U)=ℓ(U)−Σ_{x∈U}m_x,

where ℓ(U) is its maximum role-chain weight. By the preceding all-loop theorem, ℓ is supermodular on upsets, and adding a root in any top-down extension has marginal at least m_x. Subtracting the modular loop measure leaves f supermodular and nondecreasing under inclusion. In particular

    0=f(empty) ≤ f(U) ≤ f(S)=M_nonloop,

where M_nonloop is the total mass of all positive nonloop critical arcs, by L's unrestricted telescoping identity. Thus the failure of loop valuation at ANY upset is bounded by the same global nonloop mass; it is not merely a bound on rectangular cuts.

For general real weights, the same endpoint-chain Hall network from the all-loop proof can saturate all root weights using the loop terminals plus one unrestricted auxiliary terminal of capacity M_nonloop. Indeed every antichain C satisfies w(C)≤ℓ(↑C)≤m_loop(↑C)+M_nonloop. Equivalently, every cut's root-demand shortfall after the loop-only terminal capacities is at most M_nonloop. Decomposing flow gives a loop-active family plus remaining F-chain paths of total *path mass* at most M_nonloop. This bound is on paths, not on total root mass of their visits; long paths may contain many roots. It is not a direct count lower bound in terms of M_nonloop alone.

## 3. Exact one-nonloop unit defect = one minimal upset unanimity term

Assume unit role weights and exactly one positive nonloop critical arc e=(u,v), necessarily of mass 1; all other positive critical arcs are loops. Then f(U) is integer and takes only 0,1. Its positive upsets are closed under intersection: if f(U)=f(V)=1 then supermodularity gives f(U∩V)≥2−f(U∪V)≥1. The stock itself is positive, and the lattice finite, so there is a unique smallest upset R* with f(R*)=1. Monotonicity gives the exact valuation

    ℓ(U)=Σ_{x∈U}m_x+1_{R*⊂U}

for every F-upset.

Let C*=min_F(R*), a true increasing role chain. Since f(R*)=1, any maximizing role chain C in R* must generate the whole R* as its upward closure: otherwise ↑C⊊R* has f=0, and ℓ(↑C)=m_loop(↑C)≤m_loop(R*) while C weighs m_loop(R*)+1, contradiction. The minimal elements C* of R* must then occur in C. No other member of R* can join them in an F-antichain since every such element is strictly above a minimal member. Thus C=C*, and

    |C*| = number of positive loop labels in R* + 1.

No member of C* is a positive loop root: removing such a minimal root keeps an upset, decreases ℓ by at most one, and decreases the loop sum by one, so the bonus would persist on a smaller upset, contradicting minimality.

We can exactly identify its bounding score extremes. For the principal score rectangle R(s,t)={s_x≥s,t_x≤t}, the critical formula gives f(R(s,t))=1 iff s≤u,v≤t, because there is precisely one nonloop arc. The minimal upset containment criterion also gives f(R(s,t))=1 iff s≤min_{x∈R*}s_x and max_{x∈R*}t_x≤t. Hence min s(R*)=u and max t(R*)=v. Their unique actual roots both lie in C* (a nonminimal root could not have that respective extreme). These are the nonloop's in- and out-roots. There may be other minimal boundary roots besides the two endpoints; they cannot be omitted a priori.

Any chosen actual z∈R* can serve as the terminal for the one additional F-chain in the flow decomposition: any residual deficient upset U has f(U)=1 and hence contains all R*. Add exactly one terminal of capacity one at z. The weighted Hall inequalities now hold for every upset's minimal antichain by this defect formula. The ordinary integral endpoint-chain matching for unit weights produces loop-active paths and one additional F-chain path ending at or below z. This is a sharper residual description than arbitrary rank partition.

It does NOT make that extra path active at the actual nonloop arc simultaneously. The preceding nonloop obstruction proves such active assignment impossible. Nor has the all-loop second-stage partner count been established for that additional path without nonlocal compensation. This is a structural reduction of the minimal residual, not a claimed closure of the one-nonloop plane-count subcase.

## 4. The higher-order unanimity decomposition is false in general

It is natural to ask whether with several nonloop arcs the upset value ℓ(U) is still a nonnegative sum of indicator terms 1_{R⊂U} over upset requirements R. This would be stronger than pairwise supermodularity and would extend the preceding one-bonus decomposition. It fails already on four actual roots, with unit weights:

    (a,b)=(65719,72978),(1570,33097),(30510,92411),(95196,67830).

Take role2=(d,a), with stage scores a,b-a,-b. The strict role orders are input [2,0,3,1] and output [1,2,0,3] (labels 0..3). Its positive critical arcs in rank coordinates (zero-based) are (0,2),(1,3),(3,0): two nonloops and one loop. The opposite-poset upsets as bit masks, with their ℓ value's Möbius coefficient on the inclusion lattice (coefficient h(U)=ℓ(U)-Σ_{V⊊U}h(V)), are

    mask 0:0, 2:1, 3:0, 6:0, 10:0, 7:1, 11:1, 14:1, 15:-1.

The full upset coefficient −1 is unavoidable because these inclusion indicators form a triangular basis uniquely under inclusion. This refutes nonnegative unanimity decomposition, not supermodularity or the actual direct count. It explains a genuine interaction of multiple nonloop residuals, and why simply stacking one-unit bonus mechanisms need not work.

## 5. Independent controls

The endpoint-rank assignment is checked directly in weighted integer layers: every root's ending layer interval is assigned to the exact output-sorted critical masses, and each resulting assigned output root's opposite-poset dominance is verified. The one-nonloop classification is checked against complete upset enumerations for each sampled unit role with exactly one nonloop; the checker verifies valuation, the meet-minimal root set, unique score extremes and boundary size/loop count identity. In separate samples many minimal boundary chains have more than the two arc endpoints, so the more general statement is necessary. Exact controls also replay the four-root negative Möbius coefficient.

The proofs use arbitrary real weights for Sections 1 and 2. Section 3 is specifically the unit single-nonloop case (or equivalent uniform rescaling, if all relevant role weights are scaled together); it does not assert a 0/1 defect for arbitrary heterogeneous real weights with one nonloop location.