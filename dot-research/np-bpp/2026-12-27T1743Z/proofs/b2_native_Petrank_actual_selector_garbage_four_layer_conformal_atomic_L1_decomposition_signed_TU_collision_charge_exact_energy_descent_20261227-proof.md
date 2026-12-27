# Actual four-layer atomic cancellation decomposition for the Petrank selector/garbage chart
2026-12-27 | B4 | Pure mathematics | Scoped constructive theorem

## 1. Statement and scope

On a proper balanced exact-five source (each occurring Boolean truth variable has exactly five literal occurrences, of which two have one polarity and three have the other), take ANY actual Boolean source word w. For each physical ternary clause choose a true literal as its selected witness if one exists, and otherwise choose a cheapest false literal. Use the actual integer affine selector/garbage chart
\[
 x_v\in\mathbb Z,\quad \sum_{k=1}^3 s_{jk}=1,\quad
 g_{jk}=\ell_{jk}(x_v)-s_{jk}.
\]
Here each physical occurrence is retained, even when readout classes coincide. There are actual independent truth coordinates and two selector coordinates per clause. Let y be the coherent current integer chart word: x=w, each selector is onehot, and g is as displayed. Only the selected garbage readout of a false clause is nonbinary, with value -1.

Use the positive integral metric with w_g=N_v on a positive occurrence and P_v on a negative occurrence, where P_v,N_v are the actual positive/negative occurrence counts of v. Use w_s=2w_g and w_x=1. All w_g lie in {2,3}. The point p with x=1/2, s=1/3, g=1/6 is the weighted orthogonal projection of the ambient all-half vector onto the real affine chart. Indeed, writing the signed literal derivative as sigma, a tangent has u_g=sigma u_x-u_s, sum_k u_s=0. The g derivative of E/2 is -w_g/3 and the selector derivative -w_s/6=-w_g/3, so the u_s contributions cancel; also sum of sigma w_g over each actual truth variable is zero.

There is a deterministic mechanical four-layer construction of a finite bank of integer transfer matrices B and actual vectors u_B in their real column spans with
\[
 v:=y-p=\sum_B u_B,\qquad
 C:=\sum_B\|u_B\|_{1,w}-\|v\|_{1,w}\le \frac13 \sum_{e\in\mathcal C}w_g(e).
\]
Every B is totally unimodular in the actual readout coordinates and has explicit integer preimages in the original affine chart. The set C consists of actual collision endpoints acquired by the construction below, not an unobserved target parameter. If W_bad is the sum of selected garbage weights of initially false clauses, then
\[
 2\|v\|_w^2-\|v\|_{1,w}=\frac73 W_{bad}.
\]
Thus if the observed collision charge is strictly below 7 W_bad, at least one actual bank yields a strict weighted integer energy reduction by a finite integral convex-cost LP; clamp and reselect yield a genuine Boolean source word of strictly lower weighted MaxSAT defect. No generic small collision bound, no arbitrary source high-girth assumption, no universal polynomial-time SAT solver.

This proof uses the preceding atomic cancellation and infinitesimal TU-bank interpolation note b2_native_actual_integer_TU_bank_infinitesimal_energy_terminal_atomic_L1_minimum_cancellation_conformal_decomposition_weighted_Petrank_affine_projection_near_primal_20261227-proof.md. All needed interpolation details are restated in Section 5.

## 2. Four conformal layers

At the current Boolean w, every variable has at most three false literal occurrences. Form a simple conflict graph on the truth variables, placing an edge whenever they are the two unselected FALSE literal occurrences in a physical clause. The two variables are distinct by properness. A variable appears in at most three such pairs, so the graph has maximum degree three and a deterministic greedy proper four-coloring. Repeated pairs do not affect this bound.

In four labeled layers every truth variable is active in exactly the three layers other than its color. In an active layer its truth direction has value +1 if its current bit is 1, and -1 if its current bit is 0; in the inactive layer it is zero. Consequently the literal direction is +1 on an active current TRUE occurrence and -1 on an active FALSE occurrence. The sum of truth directions is exactly 6v_x.

For every clause write p for its selected witness position, q,r for the two other positions. In each of the four layers choose exactly one of the two selector switches
\[
 s_p\mathrel{+}=1,\quad s_q\mathrel{-}=1\quad\hbox{or}\quad
 s_p\mathrel{+}=1,\quad s_r\mathrel{-}=1.
\]
Choose each switch exactly twice. If an unselected head is presently false, forbid its switch in the head variable's inactive layer. A feasible schedule is elementary:
* If both heads are false, their inactive layers differ. Choose q in r's forbidden layer, choose r in q's forbidden layer, then assign one of the remaining layers to each.
* If only q is false, choose q in any two of its three permitted layers; r uses the others.
* If neither is false, choose any two layers for either.

This is deterministic, e.g. use fixed index order in every choice. Summing the selector directions gives +4 on the selected position and -2 on each head, exactly 6v_s.

In each layer the garbage direction is the literal direction minus the selector direction. At a selected currently true occurrence it is 0 if the truth variable is active, -1 otherwise. At a selected false occurrence it is -2 if active, -1 otherwise. At an unselected true occurrence it is nonnegative whether or not its switch is chosen. At an unselected false occurrence it is -1 or 0, because a chosen false head is always active and its +1 switch garbage direction cancels the -1 truth direction. These signs are conformal to the corresponding scalar v_g values -1/6, -7/6, 5/6, -1/6. Their sums are exactly 6v_g. The truth and selector coordinates are also conformal, so the total weighted L1 norm of the four full layer vectors divided by six equals exactly the weighted L1 norm of v.

## 3. Mandatory endpoints, component banks, and collisions

In a fixed layer a switch p->q has two possible garbage endpoints: contribution -1 at p, +1 at q. The following endpoint is mandatory if present:
* Selected TRUE p whose truth variable is active. Its truth contribution +1 must be kept jointly with the -1 switch contribution to avoid cancellation loss.
* Chosen FALSE q. Its truth variable is active by scheduling and its contribution -1 must be kept with the +1 switch contribution.

If both endpoints are mandatory, join their active truth variables by an edge; these are opposite current literal truths. Construct the weak connected components of the graph on all active variables containing exactly these edges, including isolated variables. Assign a switch with mandatory endpoints to the component containing them. A switch with no mandatory endpoint goes to its own selector-only bank.

One danger remains: a switch with exactly one mandatory endpoint might have its other endpoint active in that same component, and the two literals may have the same current truth. Such a switch is a collision. Detach it from that component into its own selector-only bank. No mandatory graph edge is removed by this action because a collision has only one mandatory endpoint. A switch with two mandatory endpoints is never a collision. A switch with no mandatory endpoint was already selector-only. The condition is entirely mechanical from the actual row, current word, active layer and acquired graph.

For each component take columns for its actual active truth variables and for its assigned selector switches. A truth column changes x_v by one and every associated g by its actual signed derivative. A switch column changes its selected and other s oppositely and the two corresponding g oppositely. The selector-only bank has just its own switch column. Every column is an actual integral tangent of the affine chart.

Gauge each truth column by the current truth direction. The coefficient on a garbage row is then +1 for a currently true literal, -1 for a currently false literal. Every selected/other switch occurs at most once per clause in that layer. Thus in a bank each row contains at most two nonzeros, and any pair consists of one truth column and one switch column. If both garbage endpoints of a switch coexist with the corresponding truth columns in that bank, their current literal truth statuses must be opposite: same-truth active endpoints were exactly the detached collision. Choose the sign of the switch column to make its garbage coefficient opposite the truth coefficient on every such paired row. This is compatible when both endpoints coexist because switch contributions are -1,+1 and the truth contributions are opposite. When just one endpoint coexists the sign can be chosen for that endpoint; if neither, either sign works. Truth and selector readout rows are singleton or zero.

This proves TU directly: after column gauges, every row is zero, singleton, or two opposite unit entries. For any square submatrix, expand a row with at most one nonzero, or when all rows have two opposite entries the column sum is zero and its determinant vanishes. Induction proves every square minor is 0 or +/-1. The gauge does not alter TU or integer preimages. The columns of a component bank are independent: each truth column has its own truth readout, and each switch has its own actual clause selector head readout. Independence is not needed for TU, but makes the actual parameterization explicit.

## 4. Exact cancellation charge

Put the layer direction from the included truth columns and assigned switches into each bank; divide it by six to obtain u_B in that bank's real span. Summing all u_B gives v. Truth and selector directions disaggregate without L1 cancellation. An unselected true garbage occurrence has nonnegative contributions; a selected false occurrence has nonpositive contributions. These cannot acquire cancellation merely by being split between banks. The only possible opposite-sign contributions are the two mandatory endpoint types of Section 3.

Both mandatory endpoints of a two-ended switch remain in one bank; a one-ended switch remains with its mandatory endpoint unless detached for a collision. Detaching one collision separates exactly one cancellation of -1 against +1, giving extra weighted L1 norm exactly 2w_g at that mandatory endpoint before division by six. Its other endpoint has no opposing contributions. Distinct physical switches in a layer have distinct clause IDs, and hence these charge occurrences do not accidentally double-use one garbage row in the same layer. Across layers the original full directions were conformal; the cost is additive across layers, with charge w_g/3 after division. This proves the displayed C bound (in fact equality for this decomposition).

For a scalar integer readout z, with 0<=p<=1, write v=z-p. The identity
\[
 F(z,p)=2v^2-|v|-(1-2p)v
 =\begin{cases}2z(z-p)&z\le0,\\2(z-1)(z-p)&z\ge1.\end{cases}
\]
vanishes for z=0,1 and is nonnegative otherwise. Weighted projection orthogonality gives sum w(1-2p)v=0. Each bad selected g=-1 has p=1/6, so F=7/3, and all other current readouts are Boolean. Thus the terminal excess is exactly 7W_bad/3. Combining with C, the sum over banks of
\[
 \delta_B=2\langle v,u_B\rangle_w-\|u_B\|_{1,w}.
\]
is at least (7 W_bad - sum_C w_g)/3.

Every collision belonging to a false physical clause contributes at most 3 to the unscaled charge, and there are at most four switches per such clause, giving <=12h where h is the number of bad clauses. In contrast 7W_bad>=14h. Thus collisions from currently bad clauses alone never prevent strict gain when h>0; the extra possible obstruction is collision weight from currently good clauses. At majority, W_bad=3h, bad collisions <=12h, and every selected-true collision mandatory endpoint has weight 2. In particular fewer than 4.5h such good-clause collisions suffices even if the bad charge takes its maximum. These are sufficient measured conditions, not bounds on arbitrary actual words.

## 5. Exact energy descent and true backfill

Let E(z)=sum w_i(z_i-1/2)^2. Each u_B is a concrete tangent with coefficient magnitudes at most 1/6 in the ungauged bank, and readout magnitudes <=1/3. Consider the actual feasible fractional trial y-u_B. On the integer intervals define the piecewise-linear interpolation of (z-1/2)^2. Since y is integer and the trial differs by at most one, the interpolated cost difference is
\[
 -2\langle y-1/2,u_B\rangle_w+\|u_B\|_{1,w}=-\delta_B.
\]
The equality uses projection orthogonality on every tangent. No asymptotic approximation is involved.

This cost is minimized exactly over bounded integer bank parameters by a TU LP. For example, bound each parameter in [-1,1] and each actual readout in [-3,3]. These bounds contain y-u_B and y, since y lies in {-1,0,1}, each bank row has at most two unit nonzeros, and the parameters are small. Represent each readout z_i by -3 plus a sum of six bounded unit-increment variables. The equation z=y+B t gives the TU matrix [B | repeated signed unit columns], and parameter/slot bounds preserve TU. Assign each increment its corresponding increasing interpolation slope times w_i. At any fixed readout the cheapest slots are filled first, exactly realizing the linear interpolation. A bounded feasible LP has an integral optimal extreme point. Its actual affine integer backfill y' has E(y')<=E(y)-delta_B. The construction is polynomial size and uses exact rational arithmetic.

From any integer affine profile clamp every truth coordinate to 0 if <=0 and to 1 if >=1. If an actual clause is false in the clamped word, every integer literal is <=0, and since its three integer selectors sum to 1 at least one is >=1. Its corresponding g is <=-1. The distinct physical selected garbage coordinate pays at least 2 times the minimum clause garbage weight above the universal integer baseline E_base=sum w_i/4. Every other integer readout contributes nonnegative excess. Conversely a coherent Boolean word with true witness if possible, cheapest false witness otherwise, has exactly that weighted MaxSAT excess: 2 times the sum of per-false-clause minimum weights. Hence clamp and reselect cannot increase the weighted incumbent objective, and a strict positive delta_B lowers it strictly. Positive integral metric weights bound the initial excess by O(number of clauses), so a procedure regenerating all four-layer banks at each new incumbent terminates in polynomially many strict improvements or at an observed failed sufficient condition; failure is UNKNOWN, not exact NO.

All statements act on the actual recovered source chart of the Petrank image. For any source word, the separately verified primary image product/backfill theorem of C3 gives a legal native packing with D=12 f L when choosing true witnesses wherever possible and f false source clauses, under its actual fiber-repeat and same-type repair hypotheses. This is not a claim about arbitrary high-girth native instances or universal collision control.

## 6. Independent audit

NAV independently checked the full four-layer construction before freeze, including greedy color/schedule feasibility, conformal garbage directions, exact mandatory endpoint accounting, TU gauges, collision charge, bad-only 12h upper bound and strict comparison with 14h lower threshold. PASS, no substantive flaw. NAV and C4 separately audited the underlying weighted atomic L1 terminal/interpolation theorem. The symbol E in a prior frame discussion must mean centered squared norm where explicitly used there; this proof keeps E(y) and ||v||^2 separate.

No experimental stock, retuned seed, general hardness claim, or unproved NP inclusion is asserted here.
