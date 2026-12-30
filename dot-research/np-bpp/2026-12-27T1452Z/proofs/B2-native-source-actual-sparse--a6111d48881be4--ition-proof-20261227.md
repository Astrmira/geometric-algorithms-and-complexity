# Sparse actual anchor acquisition for the global hybrid-game LP: projected circulation cuts and verifiable master dual

2026-12-27, NAV. Principled replacement for materializing all conditional anchor layers up front (the single fixed d15 n30 diagnostic reached its predeclared 120s cap before an optimum and made zero pins; no rerun made). Standard Benders/polyhedral separation principles, with explicit ordinary bounded circulations for two genuine conditional flow components and actual affine cut coefficients. The master remains a safe outer chart at every stage; a dual from even a sparse master is valid for original canonical exact targets. This is a way to acquire/use only needed actual anchors/cuts, not a guaranteed sparse/fast convergence theorem or change to the full-chart mathematical strength.

## 1. Master outer chart and delayed constraints

Use the previously audited global quadratic signed hybrid action game. Base moment coordinates z comprise actual target unary and pair masses p,Y; true original row local satisfying law lambda; full-variable phase matching edge marginals f and actual full-row provider marginals h with lower1/upper q_v=true maximum sign occurrence, f<=h and truth gating. (For arbitrary proper exact-five q_v may exceed3; for balanced5 exactly3.) All true canonical targets lift. Each actual anchor u has its two conditional layers: scaled matching/provider flows F^(u,b),G^(u,b), scaled local row states Lambda, with branch complement equalities (sum to base), actual phase marginals from p,Y, true provider inclusion F<=G, and optional state-provider allocation. All constraints affine linear in base z plus actual anchor coordinates.

Instead of initially installing all n such conditional layers, start with only the base chart P0; at any stage retain some full anchor layers and/or verified projected necessary inequalities on z. Its projected feasible region P_master is a SUPERSET of the full pair chart, so contains every genuine canonical exact target lift. It need not represent a true joint target law. Constraints may be added because they are independently valid, not because a numerical optimizer declares a source target impossible.

For the current physical pins, each candidate action a=(B,s) over actual newly pinned variables has its computed degree<=2 true hybrid-change polynomial G_a(z), linear functional of (p,Y) and constant, exactly correct on original exact target words. The adversary-side normalized mixture LP is

    maximize r over z in P_master, with r <= G_a(z)/|B| for all included actions a.

By ordinary finite minimax duality (simplex over per-mass action weights versus compact outer chart), its dual action multipliers form a normalized mixture with worst per-pinned-mass upper over this master. Equivalently use the earlier explicit robust dual LP. Any verified rational feasible dual certificate gives a sound upper on the actual signed hybrid pin rate against true canonical targets, EVEN if most anchor layers are omitted. In fact even action inequalities can be generated lazily: a solution using only a subset of candidate actions corresponds to that actual mixture, and omitted actions need not be considered to certify it. Optimizing over all actions improves the possible mixture; omitted anchor constraints make the adversary stronger. More included true cuts/actions can only reduce the adversary-side optimum. To test a missing action at a current z, evaluate its actual G_a/|B|; include if below the current r. For an explicit finite connected-block bank this can be streamed rather than all rows stored.

Thus need not always acquire the FULL chart: if the current sparse verified dual is already useful, return its genuine mixture immediately. If the current rate is too high, look for violated anchors/cuts as below. A numerical failed solve or absence of such certificate is UNKNOWN, not original NO. A certified empty outer chart suffices to exclude canonical exact targets (and hence source exact by separately proved canonicality), but don't infer such emptiness from heuristic anchor checks.

## 2. Exact separate conditional MATCHING decomposition by bounded circulation

Fix a candidate common base point z, and one actual anchor u. Write w=p_u for branch b=1; use just branch1 unknown F, branch0 must be f-F. For v!=u put m_v=Y_uv, for v=u put m_u=w. Thus m_v is SCALED mass of y_v=1 in branch u=1, and w-m_v the bit0 mass; 0<=m_v<=w by base pair bounds. All expressions affine in base coordinates. We now eliminate the separate matching conditional constraints exactly, ignoring its coupling to provider variables for this first test. Required:
- each actual variable v has sum_r F_(v,r)=w, positive occurrence sum m_v, negative sum w-m_v;
- 0<=F_e<=f_e, so complementary branch nonnegative, and its same sign sums are p_v-m_v and 1-p_v-(w-m_v);
- each physical row's sum F<=w, complementary row sum f_row-F_row<=1-w, where f_row=sum_v f_(v,row)<=1.

Build one ordinary bounded circulation with nodes source s, sink t, actual sign-token nodes (v,+),(v,-), and original row nodes:
    s->(v,+) lower=upper=m_v;
    s->(v,-) lower=upper=w-m_v;
    sign-token->r on its actual literal occurrence [0,f_e];
    r->t lower L_r=max(0, f_row-(1-w)), upper w;
    t->s lower=upper=nw.
This is exactly feasible iff the separate matching conditional decomposition exists. Arc flows of token->row are F. Conversely any F obeying constraints extends to all other arcs by sums. Lower complement row cap correct, upper w; all base variable/sign sums given. Rows are distinct physical IDs. This remains valid with w=0 or1 and with zero sign masses; no ratio division or fabricated conditional law.

Thus each omitted anchor's matching projection can be separated by ordinary rational bounded circulation (or scaled integral flow after clearing denominators at a rational candidate), much smaller than all anchors simultaneously. Exact cuts below are on common p,Y,f variables only.

## 3. Exact separate conditional PROVIDER decomposition by bounded circulation

Similarly keep G=G^(u,1), other branch h-G. Let ell_e be the base TRUE literal mass of incidence e (p_v for positive, 1-p_v for negative); m_e the branch1 true literal mass (m_v for positive, w-m_v for negative). These use actual incidence signs. Let h_v=sum_r h_(v,r). Separate provider constraints are:
- each original row G sum exactly w (complement 1-w automatically because base row sum1);
- each variable branch1 total between w and q_v w, complement total h_v-G_v between1-w and q_v(1-w);
- 0<=G_e<=h_e and G_e<=m_e, complement h_e-G_e<=ell_e-m_e.

Encode in ordinary bounded circulation:
    s->r [w,w] for every row;
    r->v on each actual incidence with
       lower max(0, h_e-(ell_e-m_e)),
       upper min(h_e,m_e);
    v->t with
       lower max(w, h_v-q_v(1-w)),
       upper min(q_v w, h_v-(1-w));
    t->s [m_rows w,m_rows w].
If any interval lower>upper, already infeasible. Otherwise feasibility exactly equivalent to existence of separate conditional G,h-G satisfying those constraints. This includes true literal gating of BOTH branches, not merely upper for selected branch. Base row/var/sign conditions and scaled masses are as in the genuine chart. q_v actual true occurrence cap. Again zero branch mass works.

The full anchor chart ALSO requires F<=G in each corresponding branch and its actual conditional row laws (and any optional row-pattern provider allocations). Separate matching/provider feasibility is NOT sufficient for full joint conditional feasibility. We only use failures of these ordinary circulations as valid necessary exclusions, or their inequalities as a safe partial outer refinement. Do not infer a true joint anchor lift from both separate flow tests passing.

## 4. Explicit projected actual cuts from infeasible circulation

For any directed finite network with lower/upper bounds l_e<=u_e and flow conservation, every node set W must satisfy the Hoffman inequality

    sum_(e entering W) l_e <= sum_(e leaving W) u_e.                 (1)

This follows by summing conservation inside W. These inequalities together with proper intervals are also sufficient: subtract lower bounds and write node supply b_v=sum incoming l - sum outgoing l. Add supersource->v capacity b_v if b_v>0 and v->supersink capacity -b_v if negative. A max-flow must saturate total positive supply. For any W, required net residual supply l(in)-l(out) <= sum outgoing residual capacities u(out)-l(out), exactly (1); maxflow/mincut gives sufficiency and an actual violated set W on infeasibility. Thus (1) can be extracted from an ordinary real network cut, not an unverified learned equation.

The bounds in §§2–3 are affine or maxima/minima of explicit affine expressions in common base z. At the current candidate rational point z0, if a single interval fails or Hoffman W fails, for every lower bound in the violation choose an affine piece achieving its MAX at z0, and for every upper choose an affine piece achieving its MIN at z0. For an affine bound use its sole piece. These selected pieces ell_e(z),upp_e(z) obey ell_e(z)<=actual lower(z) and upp_e(z)>=actual upper(z) at ALL z, and equality at z0. Hence every feasible true projection of the corresponding conditional layer must satisfy the actual linear inequality

    sum_(e entering W) ell_e(z) <= sum_(e leaving W) upp_e(z),

or the single-interval analogue. It is violated at z0 with the actual deficit. This is a globally sound projected cut on the base coordinates, independent of all other omitted anchors, since it is just a weakening of a necessary flow conservation bound valid for any feasible conditional branch. No nonlinear extrapolation from one numerical solution. The certificate consists of actual network cut node IDs, active affine pieces (chosen exact at tested rational point; ties arbitrary), and their exact linear inequality/violation. At a tentative floating point one can use it to select useful pieces and then check the actual inequality as valid (the active pieces themselves need not truly be active globally); only claim an exact violation with rational arithmetic. A heuristic choice of adding an entire independently valid anchor layer is always safe, even if the numerical violation was ambiguous.

These are new global chart acquisition cuts about pair-anchor correlations across actual matching/provider neighborhoods. One test may involve a huge original row support; its coefficient formula is still a direct actual flow cut. No generic small cut support guarantee.

## 5. Joint anchor/row feasibility, exact Farkas projection, and safe generation loop

After the two separate circulations, additional cheap true tests can check conditional local row splits independently at each original row (tiny finite LP over seven actual satisfying pattern weights, Lambda^1 between zero and base lambda, branch mass w, scaled singleton marginals m, complement automatic). This does not require introducing global n-by-m row state variables up front. Infeasible local splits or any full anchor joint incompatibility can be separated by a generic exact rational Farkas certificate.

Specifically write the full one-anchor layer (both branches or one and complement) as M x<=b(z), C x=d(z), including nonnegativity of x explicitly among inequalities, with matrices independent of common z and affine RHS. Since the full system is an ordinary finite rational LP of size O(n+m) for each anchor (bounded original occurrences), at a rational candidate z0 solve its feasibility exactly if desired. If infeasible, find lambda>=0, mu free with M^T lambda+C^T mu=0 and lambda^T b(z0)+mu^T d(z0)<0 by the standard linear alternatives; verify these equalities/signs and deficit exactly. For any z admitting an actual layer witness, multiplying true constraints gives the necessary projected inequality

    lambda^T b(z)+mu^T d(z)>=0.

Append this globally valid base cut. Exact infeasible proof with rational multipliers is required for a claimed Farkas exclusion; an ambiguous numerical report may instead trigger adding that whole independently valid anchor layer (no claim of prior exact exclusion). This gives an exact mathematical alternative to storing all layers at once, without demanding a strong new oracle. It also allows constraints coupling F<=G and row distributions that the separate circulation tests do not capture.

Algorithm schematic:
1. Start with base chart, measured actual pin action bank (or subset), no conditional layers installed. Solve current adversary LP / verify actual robust dual. If acceptable rate achieved, stop with that actual mixture, sound even with missing layers/actions.
2. At an exact master candidate with rate too high, check candidate actions not yet installed if desired (true quadratic evaluation over their actual state), add violated action inequalities. For omitted anchors use the separate matching/provider circulations and cheap row splits; append any actual violated projected cut(s).
3. If those pass, check selected/all remaining full joint anchor feasibility LPs. Append certified Farkas cuts or entire violated anchor layers. A stall or resource cap is UNKNOWN, not a claim full optimum.
4. If every missing action inequality holds at an EXACT master optimum and every omitted anchor is fully jointly feasible there, then that very common base point extends to the full original chart: anchor layers' private conditional coordinates independent of each other given base. It is a full feasible adversary point, while the master optimal upper applies to full. Thus equal optimal value certified. If using only separate tests, this full-optimality conclusion is NOT justified.
5. To guarantee termination of a finite exact full-layer version, if no decisive useful upper yet pick a truly violated full anchor and add its entire layer; each anchor added at most once, at most n additions, plus finite candidate action additions. Exact full LP remains polynomial in explicit bank size, as already proved. This is a possible fallback, not a promise of improved worst-case over the original full formulation. Pure projected cut generation may need many cuts; no universal small cut/anchor set or numerical convergence rate.

Certified rational rate upper from a tentative numeric master solve is available as in predeclared diagnostic: with bounded common/layer variables z_i in [0,1], chosen nonnegative action weights, any exact rounded rational chart inequality multipliers lambda>=0 and equality mu give upper on its affine objective c0+c^T z by
    c0+b^T lambda+d^T mu+sum_i max(c_i-(A^T lambda+C^T mu)_i,0).
This follows directly from true chart constraints and bounds; no reliance on numeric strong duality. Normalize per-mass/action weights appropriately. It is safe even if residual large, in which case likely not useful. Exponentially large denominators or arithmetic overflow not ignored; exact rational arithmetic or verified integer accumulation. All previously frozen signed hybrid physical comparison and budget proofs apply to the actually chosen robust action mixture.

## 6. Real nonlocal strict projected anchor cut and scope of sparse method

Use the genuine refined S1/S0, U,V exact-five source family in previous global-pair proof. There are 3m variables S=S1 union S0, 2m actual positive P_S rows involving only S, with one S1 and two S0 each. Base pair/row law from mixture of two actual satisfying words (bad all S/U1, good only S1/U1 with S0,V0) admits base fractional matching/provider flows. In the conditional branch u=1 for any S0 anchor u, w=1/2 and all S variables have positive phase mass m_v=1/2 (perfect pair correlation in that mixture). Their positive sign tokens can connect only to the 2m actual P_S rows. Thus the separate conditional matching circulation already infeasible: source demand from these S positive tokens 3m/2 into total conditional row capacity m. The actual projected cut is simply

    sum_(v in S) m_v <= 2m w.

This is a global conditional Hall inequality involving common p_u,Y_uv only, obtained by the true network cut (or directly summing row cap), not requiring any explicit anchor flow columns. At the displayed mixture it is violated by m/2. Base unconditional Hall upper already attained in that mixture; hence this is a strict new conditional cut, not duplicate base row marginals. The physical type-sign construction and growing logarithmic SOURCE girth, connectedness, and easy explicit satisfying words are independently established in the previous note. This is a genuine nonlocal cut strength control, not a claim of difficult source or beneficial near rate.

Conversely the previous universal NAE pair point on balanced proper SOURCE Berge girth>=4 has verified FULL conditional matching/provider/local row lifts for EVERY anchor, so no such projected necessary cut from this chart can exclude it. Therefore the strong initial rate and adaptive signed prefix barriers defined for that chart remain limitations even with perfect sparse separation. New stronger original target constraints (e.g. separate existence-only min-majority unique-owner witness chart, if jointly applicable) or signed later compensation needed for additional strength; algorithmic column/cut acquisition alone cannot manufacture it.

The previous fixed n30 d15 full-anchor diagnostic timed out at initial 120s, no numerical optimum, no dual, zero pins; this proof does not rerun or shrink it, and no performance improvement is asserted from the theoretical alternative. It supplies a principled actual master/cut acquisition route and verifiable dual stopping condition, not empirically tuned anchors or a universally successful sparse scheme. No NP inclusion.
