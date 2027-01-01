# A3 one single bad edge already permits tied residual price divergence, even with compulsory spanning tree

This sharpens the minimal number of actual residual defects in the divergence mechanism. For fixed cycle rank β=2, even with full compulsory nearest set F a tree and unique unrestricted/plane length optima, **q=1** open-lune and strong-Gabriel defect suffices for unbounded plane residual ratio (the zero-defect case is plane already). It also realizes the new global visibility bottleneck at asymptotically exact price: (C−W0)/R_vis→1.

## Exact family

Remove far station r from a3-defect-deficit-two-tie-divergence, leaving six rational sites
a=(0,0), b=(0,1), d=(2ε/(1+ε²),2ε²/(1+ε²)),
c=(−ε,ε²/4), t=(ε/10,3), u=(5ε/2,ε²)
for sufficiently small positive rational ε. All nearest comparisons among the remaining points from the old proof are unchanged: b tied exactly to a,d (both distance1), all other nearest choices unique. F={ac,du,ab,db,bt} on six vertices is a spanning tree. This is not the old five-site divergence whose compulsory graph had a cycle.

Now the unrestricted residual optimum is precisely {ad,cd}. Old local x-distance orders show F+ad navigates all local pairs among a,c,d,u along c-a-d-u (increasing x, y corrections higher order). Toward b, local chain goes inward to a or d and then b; toward t, a,d have b, u improves via d, c uses the added edge cd. In fact the top distance excess of c over a is −(3/10)ε²+ε⁴/16, u excess −(1/4)ε²+ε⁴, d excess −(42/5)ε²/(1+ε²). Thus c→t has exactly one local improving helper d; external choices only b,t. Sources b,t progress to all bottom points through a,d or b by strict vertical gap. Therefore G_U=F+{ad,cd} serves every ordered row.

Every graph pays F; row a→d needs ad or au (all other candidates farther to d than a), with ad uniquely cheaper (length∼2ε vs au∼(5/2)ε). Row c→t needs cd, cb or ct, with cd uniquely cheapest (∼3ε vs external≥1 in limit). These demands use distinct edges. Hence G_U attains separate minimum-price lower bounds, is unique, and β=7−6+1=2.

The only open-lune defective edge is cd, witnessed by a (ac∼ε and ad∼2ε both <cd∼3ε). It is also strong-Gabriel defective by d(c,a)^2+d(a,d)^2∼5ε²<9ε². Edge ad is even strong Gabriel: c is farther from d than ad, u farther from a than ad, b,t far; each excluded from closed diameter disk. Every F edge strong Gabriel because selected nearest by an endpoint. Thus q_RNG=q_Gab=1 and Δ=3. (This complements, not improves, the earlier minimum-Δ2 theorem.)

## Mandatory plane substitute and exact optimum

cd properly crosses compulsory ab by opposite x signs and positive crossing height O(ε²), hence no plane graph contains cd. Row c→t now needs cb or ct, unique cheapest cb. Row a→d still requires ad or au, unique cheapest ad. Graph F+{ad,cb} actually plane: local ac and ad lie on opposite x sides from a; ad shares d with db, du; cb in x≤0 shares c with ac and b with ab/db/bt; positive-x low/high edges disjoint from cb; upper bt starts b and rises. Strictly navigating: all local rows by ac,ad,du chain; c→t uses b, other rows as above. Unique C by two separate exact row minima.

Consequently U−W0=|ad|+|cd|∼5ε, C−W0=|ad|+|cb|→1, residual ratio∼1/(5ε), fixed β=2, q=1. Moreover R_vis, the global max shortest F-visible improving helper for an F-unpaid row, is exactly |cb| for small ε: critical c→t has cheapest F-visible helper cb (cd blocked), and plane optimum itself supplies all unpaid rows using only ad, cb of maximum length cb. Thus (C−W0)/R_vis→1. The arbitrary-tie β=1 bound excludes divergence at lower cycle rank; zero strong-Gabriel bad edges implies G=P0 already plane. This is minimal β and minimal positive defect count simultaneously, not a claim about a unique geometric obstruction family.

## Native exact controls

check.js uses exact rational scaled coordinates inherited from the earlier seven-site bank, with all seven K=10,20,32,64,100,1000,10000 exact nearest ties and no collinear triples, explicit q_RNG=q_Gab=1 and F tree. Exhausts all 2^10 nonforced-edge subsets per bank, using integer-square-root length intervals denominator1e9 for unique U and C. 7,168 masks; 4,032 strict feasible U, 252 plane feasible; all 4,025 and 245 respective competitors strictly longer; 210 original U rows. Explicit shortest F-visible helper enumeration confirms R_vis=|cb| all seven stocks. Positive ε sufficiently small for GP follows from old polynomial numerator argument. All proof statements use exact geometry and strict comparisons, not floating extrapolation.
