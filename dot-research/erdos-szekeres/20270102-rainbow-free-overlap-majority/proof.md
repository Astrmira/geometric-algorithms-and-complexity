# Rainbow-free three-score stocks: exact overlap criterion and majority transitivity

Color each unordered pair of distinct actual stage-injective zero-sum scores by its unique ordinary role r: the two coordinates r,r+1 increase together in one direction and the remaining coordinate decreases. Orient the pair in this majority-increasing direction. A rainbow triangle is a three-root stock whose three edges have different ordinary roles.

**Theorem.** In a rainbow-free stock, for any triple of arcs f_r=(input coordinate of p_r, output coordinate of q_r) with p_r→q_r ordinary role r (a loop is permitted), coordinate interval overlap alone implies actual lower and upper witnesses. Precisely set

    upper = (a_{p0},c_{p1},d_{p2}),
    lower = (a_{q2},c_{q0},d_{q1}).

If lower≤upper coordinatewise, some one of the three targets q0,q1,q2 dominates lower and some one of the three sources p0,p1,p2 is dominated by upper, possibly different roots. Both are actual stock roots. In particular for the true critical banks all compatible-overlap triples count in J and in V, and conversely every J or V triple has overlap. With K denoting the count using only coordinate interval overlap, this gives K=J=V on every rainbow-free stock. The result does not need the banks in its first assertion and does not give a general lower bound for K.

To prove the lower statement, coordinate overlap and forward endpoint comparability give

    q0 has c=l_c and a≥a_{p0}≥l_a;
    q1 has d=l_d and c≥c_{p1}≥l_c;
    q2 has a=l_a and d≥d_{p2}≥l_d,

where l=lower. If any two targets are the same root, their two equal-bound coordinates and the remaining inherited inequality make that common root a witness. Otherwise assume none of the three is a witness. Each must fail its sole as-yet-uncontrolled coordinate; distinct stage coordinates ensure the already inherited nontrivial coordinate comparison with the other target is strict. Relative to l, the three target sign vectors are exactly

    q0 : (+,0,−), q1 : (−,+,0), q2 : (0,−,+).

These comparisons force q0→q1 ordinary role 1, q1→q2 ordinary role 2, q2→q0 ordinary role 0, hence a rainbow triangle, contradiction. If one of the three targets already dominates lower there is nothing to prove.

Similarly forward endpoints give for u=upper

    p0 has a=u_a and c≤c_{q0}≤u_c;
    p1 has c=u_c and d≤d_{q1}≤u_d;
    p2 has d=u_d and a≤a_{q2}≤u_a.

If two sources coincide the common root is an upper witness. If no source is an upper witness, all are distinct and relative to u their sign vectors are (0,−,+),(+,0,−),(−,+,0) respectively. This is the same forced rainbow pattern. Thus there are actual lower and upper witnesses. Since each actual score has zero sum, summing their coordinate inequalities also gives Σ lower≤0≤Σ upper, the physical feasibility sum conditions. No artificial coordinate combination is being used as a witness.

The actual critical bank arcs have forward comparable endpoints or are loops (a positive mixed difference requires each entering endpoint already belongs to the threshold rectangle, giving the two endpoint inequalities). Hence the theorem applies to those banks.

**Majority orientation equivalence.** A rainbow triangle in this edge coloring is exactly a directed 3-cycle in the majority tournament. If a directed cycle had two same-colored edges, those form a directed ordinary chain in that role, forcing their endpoint pair to go forward in the same role, contrary to the cycle. Conversely if a three-colored triangle were transitively oriented, say x→y→z with x→z, the first two edges' two different ordinary roles share one increasing coordinate. This coordinate strictly increases from x to z. The third role is exactly the one whose missing/decreasing coordinate is that shared coordinate; the third color x→z is therefore impossible. This proves the equivalence even on three roots. A finite tournament has no directed 3-cycle iff it is transitive: if x→y and y→z but x not→z, these three form a cycle, so the arc order is transitive and total. Thus rainbow-free stocks admit a single total majority order with every increasing pair along that order increasing in exactly two coordinates. Relative to this majority order the three scalar permutations' inversion sets are a disjoint partition of all unordered pairs (the sole decreasing coordinate of each pair). This observation is independent of the count inequality.

## Exact deletion boundary and controls

Even this rainbow-free class does not support universal positive one-root deletion feedback. The native builds the eight-root, three-level cyclic monochromatic-join stock (joining in roles 0,1,2 successively). Its majority orientation is transitive; actual critical counts K=V=J=8. Every singleton deletion leaves J equal to eight. The stock initially has integer coordinates with strict score ranks; its explicit integer parabola perturbation (a,c,d)↦(M a,M c+a²,M d−a²) with M=1,000,000 preserves every score comparison and has no-three-collinear plane geometry, as verified by exact BigInt determinants. The perturbed stock is equally rainbow-free with K=V=J=8, all eight singleton-deletion losses zero. This is not an original count counterexample.

Native.js also checks 480 deterministic actual integer stocks, all 9,810 tested triangles for rainbow iff directed cycle, and all 102,795 coordinate-overlap triples of arbitrary (not just critical) forward ordinary arcs and loops. These include coincident-source/target cases, and all instances of failure of the indicated endpoint witnesses have genuine rainbow triangles as proved. In the 139 rainbow-free stocks, 6,600 arbitrary overlap triples all have both endpoint witnesses, and exact actual critical counts K=V=J match. Run 'node native.js'; native.json records exact results. These controls are not a proof of any unrestricted count inequality and the rainbow-free theorem does not itself close general rainbow-free J≥n.

