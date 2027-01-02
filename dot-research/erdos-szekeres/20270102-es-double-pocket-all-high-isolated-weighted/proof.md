# All-high-isolated central-middle double pockets: exact all-size mass bound

## Statement

Actual same-side internal one-defect expanded pin with low finite outer anchors a,b and interior order p, nonempty left high pocket, q, nonempty right high pocket, r; p,q,r fee1, high fees arbitrary integers≥2, true pinned G_ab≤2, margins H_pq≤3,H_qr≤3,H_pr≤4. Normalize a=(0,0), b=(1,0), strictly above side. Assume p is M source, q M middle, r M sink, and **all high labels are M-isolated** (no incoming or outgoing middle comparison). Then total high weight≤1/2. This settles the entire all-high-isolated role subfamily, not arbitrary mixed sources/sinks/middles/isolates.

Use the established middle-poset, R/L edge types, two-phase exact rank words and nested product Kraft instruments cited in earlier packets. Let global h_i=H_ai+H_ib−4. By singleton pinned score, t_i≥h_i−1. M is the strict incomparable-pair order in two-pole (x/y,(1−x)/y) coordinates; R/L are compatible pairs. Along original i<j, R strictly increases both two-pole coordinates, L strictly decreases both, so each type is transitive separately. An M chain's original triples are cups when H_ab≤4: a cap triple would extend by a,b to a forbidden five-cap.

## 1. The low M chain and possible low words

Since q middle, any predecessor/successor in M must respectively be p/r (high isolates have no M edges). Thus p M q M r and p M r. In particular q lies strictly below chord pr by the M-chain cup property.

q has exactly W1=V,W2=H from its two mandatory heads and h_q≤2. p is the first interior source, so its updates use only V, with at least one in phase1; h_p≤2 and the possibilities are (V,empty), (VV,empty), (V,V). r is last interior sink, so its words only H, mandatory in phase2; possibilities are (empty,H),(empty,HH),(H,H). These statements follow directly from the true projective phase recurrences; see the prior central-middle source/sink obstruction.

All high labels are compatible with both p and r. For any high i, types p→i and i→r cannot both be R or both L, since their strict coordinatewise nesting transitivity would make p→r that same compatible type, contradictory to p M r. Thus one of the two types is L, the other R.

## 2. If either p's phase2 or r's phase1 is empty

If W2_p is empty, p→i compatible separation cannot be R and hence is L for all highs. If W1_r is empty, i→r cannot be L and is R for all highs. By the preceding opposite-type constraint either hypothesis forces **p→every high L; every high→r R**. In particular every high lies strictly above chord pr because m_pi>l_p>m_pr (the latter from p M r). All high pairs are nested relative to actual anchors p,r: if two of these upper points plus p,r formed a convex quadruple, adding q on the lower side would yield a convex five with extremes p,r, forbidden by H_pr≤4. The usual strict same-side triangle nesting criterion gives the stated compatibility in the local p,r projective chart.

Denote by H^X the endpoint ranks of X consisting only of all highs and p,r (q omitted; the actual geometry unchanged), and let h_i^X=H^X_pi+H^X_ir−4. We prove the global-rank extra-two property h_i≥h_i^X+2.

For the left endpoint:
* Any longest local cup p→i begins with an L edge, whose slope exceeds l_p=m_ap. Prepending a gives an actual cup a→p→…→i one edge longer.
* Any longest local cap p→i can have p replaced by a without losing edges. If it consists of one edge this is immediate. Otherwise write its first two edges p→u→v with u,v high. All high pairs are globally compatible. If u→v were L, then u,v,r would be a strict cap turn because v→r R. Local nesting of u,v relative p,r forbids a convex square containing p,r; hence p,u,v must be a strict cup (otherwise p,u,v,r forms a cap). This contradicts the chosen cap. Therefore u→v is R, with slope below rho_u<0<l_u=m_au, so replacing p→u by a→u preserves the cap turn. All later edges unchanged.
Consequently H_ai≥H^X_pi+1 (the true full rank may additionally use other points, which only helps).

For the right endpoint:
* Append b to any longest local cup i→r, because its last edge u→r is R, below rho_r=m_rb.
* For any longest local cap i→r, replace r by b without losing edges. The one-edge case is immediate. If its penultimate edge v→u were R, then p,v,u forms a cap because p→v L. Nesting relative p,r forces v,u,r to be a strict cup, contrary to the chosen cap. Thus v→u L, whose slope is greater than l_u>0>rho_u=m_ub, so replacement preserves the last cap turn.
Thus H_ib≥H^X_ir+1.

Together the exact full singleton bound gives t_i≥h_i−1≥h_i^X+1. Use nested product Kraft for actual high stock X with anchors p,r (proved earlier, arbitrary high count): sum_i 2^(−h_i^X)≤1. Hence sum_i 2^(−t_i)≤(1/2) sum_i2^(−h_i^X)≤1/2.

All eight word-shape combinations having either empty W2_p or empty W1_r (nine total minus the both-nonempty combination) are covered by this rank argument. It does not assume the local stock remains legal under some label shift; only true local anchored ranks and their ordinary product Kraft are used.

## 3. The remaining word combination

If neither of the above words is empty, the only possibilities are p words (V,V) and r words (H,H). q words are (V,H). Their full actual prefix rectangles are exactly the three different quarter squares V×V, V×H, H×H in the unit dyadic square. They need not in general be pairwise separated as M labels, but here they are literally disjoint from their shown prefixes.

Every high is M-isolated, hence compatible with all three lows and with all other highs. Actual compatible prefix separation in one of the two full phases makes its full rank rectangle disjoint from every low rectangle and from every other high rectangle. Thus total high rank area ≤1/4 in the residual H×V quarter. A high's true singleton cost satisfies t_i≥h_i−1, hence weight ≤2·2^(−h_i), twice its actual raw rank rectangle area. Summing gives high mass≤1/2. This final case needs no extra anchored extension.

## 4. Exact native controls

62 genuine integer GP parent pins: 4 seven-point and 28 eight-point configurations independently stretched from necessary signs, plus 30 twelve-point high-only thin-clone extensions. Actual low margins, all high isolation and low q-middle roles, full coupled word lengths, and two-sided original/local anchor rank inequalities independently recomputed. 604 extra actual anchored-rank checks, 620 greedily minimized feasible pinned price tables, every high mass≤1/2; 540 attain equality. All tested fixtures exercised Section 2 (L/R high geometry); the both-nonempty word case in Section 3 is analytic, not claimed to have a fixture in this bank.
