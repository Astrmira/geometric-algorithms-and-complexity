# Direct actual expected menu-risk LP: exact fixed-rate objective and full-box uniform barrier

2026-12-28. Addendum to B4 actual weighted sign-cancellation random-priority order theorem. Pure finite mathematics. For a fixed actual kernel direction bank and priority rates, there is a simpler DIRECT expected true-target risk objective, which bypasses coefficient-size cancellation for computing risk. A crucial uniform fractional obstruction explains why clever basis orders/rates alone do not produce a small certification LP on unconditioned native box. This is a method boundary, not true defect/solver lower. No new stocks.

## 1. Exact direct expected exclusion

Use verified actual real chart and actual first-column row menus from the ordered-basis proof (active direction has exactly two or three nonzero entries in a row; menu high pair or unique minority singleton). For actual row r, active columns C_r nonempty. Give positive rational priority rates α_t; sequential weighted random order gives first active t probability α_t/A_r, A_r=∑_{u∈C_r}α_u. Let menu M_rt be its allowed actual owners. For each material incidence i∈r define

p_ri = (∑_{t∈C_r:i not in M_rt} α_t)/A_r.

These are exact rational. For any true exact target x, exactly one selected owner per actual row. Therefore actual expected number b of rows whose random-order owner menu excludes their true owner is DIRECTLY

E_order b(x) = Risk(x) := ∑_{actual rows r}∑_{i∈r} p_ri x_i.

Physical row multiplicity preserved; for projected aliases incidence slots count. This does not need actual free-coordinate basis normalization, min nonzero coefficient, summand-cancellation estimates, or independence across rows. Any measured direction bank generating row menus as proved suffices. The earlier coefficient-cancellation theorem gives a STRUCTURAL upper on this exact expectation on Boolean true targets. Direct evaluation is exact, simpler for known basis/rates.

Maximize Risk(x) over any verified rational relaxation containing all true exact targets (full real box chart plus any proved valid cuts/pins/necessary semantic image). Denote exact rational upper B_max. It is an upper LP (not minimization). On YES, expected exclusions for any target ≤B_max. On same actual chart, previous Λ_w/2 sign-cancellation upper and this upper are both valid; can take min. Do NOT claim direct LP maximum always ≤Λ_w/2 on fractional relaxation: previous inequality proved only on Boolean true targets, and their fractional extensions can differ. In small controls direct LP often equal/tighter.

Now use proved robust signed parity-menu SDP: exactly2 bad parity constraints per row excluding true owner, unit signed SDP E≤8b+τ, physical legal trim after shared hyperplane yields E D≤sqrt(m_edge(8 E b+τ)), m_edge≤3N physical weights. Hence

E D ≤ sqrt(24 N B_max) + sqrt(3N τ) + finite precision slack.

For example B_max≤ε²N/1536, τ≤ε²N/192, rounding coupling cost≤εN/8 gives each term≤εN/8 and Markov success≥5/8 on YES (cap exact-rate draw negligible); verify actual legal D<εN, repeat to desired one-sided failure. Measured only. A large B_max is UNKNOWN; actual menu solver may work.

## 2. Uniform fractional obstruction and precise scope

On FULL unconditioned positive native real box, x_i=1/3 is feasible for EVERY proper ternary row system, regardless of YES/NO, actual basis or priority rates. Each menu has size≤2, so for each actual row, ∑_{i∈r}p_ri = 3−E|first menu|≥1. Hence Risk(1/3)≥N/3 and

**B_max≥N/3 on full unconditioned native real box for EVERY basis/rate bank.**

Thus direct upper LP on the bare box CANNOT give the small-risk threshold for any fixed gap ε≤1. This is not a lower bound on true target risk, actual hierarchy feasibility, actual near optimizer or complexity. It is a sharp reason to seek valid global constraints or verified semantic/pinned charts excluding uniform. If a projected chart counts only N_cons payload rows and uniform readouts remain feasible in its necessary relaxation, corresponding bound N_cons/3; if not, do not assert. Even if measured true word always compatible with sampled menus, its relaxation can still contain uniform fractional point. Earlier cancellation-LP upper is a different linear functional and not subject to this exact uniform-risk calculation; it may also be conservative. No panacea from selecting rate order alone.

## 3. Mechanical rate caps

For desired per-row/incidence rational risk caps γ_ri, enforce

∑_{t∈C_r:i not in M_rt} α_t ≤ γ_ri ∑_{s∈C_r} α_s.

Linear homogeneous inequalities in α for FIXED caps. Normalize ∑α=1, maximize common strictly positive lower q≤α_t. Positive feasible q certifies all chosen per-incidence caps, measurable rational rate bank. Then exact Risk LP under actual valid cuts uses computed p_ri (or conservative γ). No exponential order enumeration. Uniform cap cannot overcome full-box theorem; caps on selected materials in a semantic chart potentially useful. No claim arbitrary optimal rates jointly with cuts found by this feasibility step.

## 4. Same fixed controls only

Use already-frozen six planted N12 cube controls (seeds101,202,303,404,505,606), actual free basis dimensions2/3, exact all true words, all basis permutations. Sibling replay reconstructs exact direct coefficients for uniform and predeclared α_t=t+1 rate banks, compares direct Risk on EVERY true word to exact exhaustive Plackett–Luce weighted expected excluded rows, checks equality. Exact box maxima by same small-dimensional vertex enumeration. Uniform fractional risk=4=N/3 in all cases (all first menus size2 here). Uniform rate direct B_max=6 in all six, equal half previous local weighted cancellation upper12, sharper than unweighted incidence upper24/2. Fixed increasing direct Bmax32/5,8,8,8,8,81/10 respectively; earlier half weighted upper 37/5,8,8,8,8,81/10 (first case strict improvement). Planted word risk0 on all banks despite LP upper high. No retuning or new stocks, no generic low risk. This is honest quantitative evidence of uniform-relaxation limitation.
