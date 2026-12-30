# A2 same-count straight-wire residual rows via opposite vertical ramps

## 1. Result and what is still missing

This note is a same-count geometric transfer of a useful straight-wire lower-bound mechanism in main chapter 19-hardness.tex. It complements A2-same-count-mandatory-mark-baseline, which proves exact stability of the original mandatory-edge marked-row price M on the five templates. We do not assume that the old two consecutive-target residual rows at each ordinary station both survive a tie-breaking perturbation (in fact this is impossible for neighboring stations).

In the straight template T, there is an explicit infinitesimal displacement under which every ordinary live station has one particular original residual row whose entire helper set is unchanged. All these selected row columns have zero old nearest-mark dual charge. A nondistinguished column can pay at most one of these selected rows at its two endpoints, whereas a distinguished consecutive-live-site edge pays both endpoint rows. Alternately marking the selected rows therefore gives both original straight-run parity lower bounds, while preserving the old marked baseline. This is a directional full-column accounting, not the old per-local-part half-column inequality.

The result covers a purely straight run whenever all useful nondistinguished columns are charged to that run and the external port values are specified, as detailed in Section 5. It does not automatically compose with the old core duals: a useful edge from a marked ordinary station to a core might require capacity in that core's dual too. The four core interfaces and their same-count residual prices remain open.

## 2. Coordinates and the two actual right-target rows

Orient a straight template in its longitudinal direction, using positive x and tooth side positive y. Let
      B_i=(100i,-100),     T_i=(100i+50,65)
be the two live types; their cyclic linear order along the wire is
 ...,B_i,T_i,B_{i+1},T_{i+1},...
and the distinguished edges join consecutive occurrences.

For B_i choose the original target T_i (the tooth immediately to its right). For T_i choose the original target B_{i+1} (the bottom site immediately to its right). These are genuine old residual rows: no old mandatory neighbor strictly improves them. In translated coordinates at i=0 the exact strict helper lists are
 B_0 -> T_0:
   {(-100,100),(0,100),(0,200),(100,100),(100,200),(200,100),
    (-50,65),(50,65),(150,65)}.
 T_0 -> B_1:
   {(0,-200),(0,-100),(100,-200),(100,-100),(200,-200),(200,-100)}.
The live helper lists are thus exactly
      B_i : {T_{i-1},T_i,T_{i+1}},
      T_i : {B_i,B_{i+1},B_{i+2}}.
Both selected rows include the two incident distinguished edges. Each row has precisely one distinct old tied competitor other than the source: respectively B_{i+1} or T_{i+1}. These exact lists follow by enumerating lattice and tooth points at squared distance at most 29725 from the stated target, and are independently replayed below.

The original approach's two consecutive-target rows cannot both survive at every bottom source under a complete tie breaking: the two bottom sites B_i,B_{i+1} are tied at target T_i, so at least one source's row acquires its old lateral forced neighbor as a new improving helper. A similar tie appears between consecutive teeth toward their shared bottom target. The one-direction choice above avoids needing both incompatible choices.

## 3. Same-count ramp retaining all these strict row sets

For a finite straight run, including its required T neighborhoods, move live stations by the following infinitesimal vectors:
            B_i'=(100i,-100-epsilon i),
            T_i'=(100i+50,65+epsilon i).
Keep other ordinary sites fixed at this stage. Thus the two live chains have opposite vertical ramps. For each fixed finite run take epsilon>0 sufficiently small to preserve all old strict comparisons. The old tied competitor at B_i->T_i has exact squared-distance difference
       |B_{i+1}'-T_i'|^2 - |B_i'-T_i'|^2
       = 330 epsilon + (4i+1) epsilon^2 >0,
and similarly at T_i->B_{i+1},
       |T_{i+1}'-B_{i+1}'|^2 - |T_i'-B_{i+1}'|^2
       = 330 epsilon + (4i+3) epsilon^2 >0.
The source is therefore strictly closer than the only tied alternative in each selected row. No additional candidate appears, and every former strict helper remains. These selected helper sets survive arbitrary further sufficiently smaller perturbations, including a fully generic rational tie breaking. For a translated or rotated/reflected wire use the corresponding longitudinal index and tooth-side displacement direction. The ramps need not be periodic; their finite magnitudes are harmless because epsilon is chosen for the finite run.

This construction is compatible with the old T nearest-mark baseline: that dual survives *any* sufficiently small perturbation in a pure straight T neighborhood, as proved separately. On a full assembled stock, core-first displacement signs can be preserved by taking the ramp on a smaller scale, but the core residual rows themselves still need a separate analysis.

## 4. Shared-column accounting for the selected rows

The original nearest-neighbor graph of the T template has no edge between the bottom lattice (y<=-100) and the upper tooth/lattice stock (y>=65): bottom sites have axial nearest neighbors of length at most 100, upper teeth and row-100 sites have shorter mutual nearest distances, and other upper lattice sites use axial steps. Every helper in either selected right-target row lies on the opposite side of this split from the source. Thus such a source-helper pair is neither an old mandatory edge nor a pair of common neighbors of any old nearest target. Its column cannot pay any old nearest mark after a small perturbation. The residual row weights in this construction therefore share capacities with the earlier mandatory-mark baseline without competition on these columns.

From the live helper lists in Section 2:
* each distinguished edge between consecutive live sites appears at both endpoints' chosen rows;
* a nondistinguished live-live edge appears in at most one endpoint's chosen row. The only additional live pairs are the rightward skip B_i T_{i+1} (appears only at B_i) and T_i B_{i+2} (appears only at T_i);
* a pair with a nonlive endpoint can occur only in its live endpoint's selected row, because this subsystem chooses no row at nonlive sources.
This exact directed incidence property allows full residual cost to be assigned to its unique selected-row owner rather than an a priori half to each live endpoint. It is the reason that just one row per live station suffices for the straight parity inequalities.

## 5. The pure straight-run parity lower bounds

Consider g consecutive ordinary live sites and two incident boundary ports with variables a,b in [0,1]. Let W be the sum of all distinguished edge weights along the run including the ports, plus the weights of nondistinguished columns that can pay any selected row of the run, each counted once. These are the full charges to this pure run; if another part also uses such a column, it must not be counted twice later.

Give weight one to the selected rows at alternate positions starting with the first, zero to the others. Because of the exact incidence property, every nondistinguished column has total selected-row charge <=1, all internal distinguished columns are charged exactly once, and the outer ports are charged according to the parity of their ordinary endpoint. This is a valid residual dual summation simultaneously with the old nearest marked dual (their charged columns are disjoint). Apply the same argument with complementary positions.

For odd g=2k+1, the first parity has k+1 rows and charges both ports; the complementary parity has k rows and charges neither. Since W itself includes both ports, this gives exactly
                  W >= max(k+1,k+a+b)
                    = k+1+(a+b-1)_+.
For even g=2k, the first parity charges only the left port and the second only the right, giving W>=k+max(a,b). These are the same straight-path prices as the previous alternating block argument. The usual original cover by consecutive distinguished edges is still feasible for all old strict rows at ordinary sites after a small perturbation, so the ordinary straight part does not lose its matching-based cost merely from tie resolution.

For embedding this summation into the full A2 drawing, a nondistinguished column from an ordinary selected row to a nearby core may already need capacity in a core inequality. The finite core neighborhoods near the cuts must therefore be checked with this directional column accounting (zero remaining residual capacity on a column already used with weight one), not with the old symmetric half-column rule. No full integer-price transfer is inferred here.

## 6. Independent exact physical controls

The replay constructs actual translated T lattice/tooth stocks for straight lengths g=1,2,3,7,15,31,64,101 with generous halo. It computes exact nearest sets and all common-nearest-target pairs, verifies the actual complete strict helper lists of both chosen rows and that their only tied competitor has linear coefficient +330 under the ramp. It checks every selected candidate column is neither forced nor a common-nearest pair, independently of the analytic split argument. It verifies all live-to-live directional incidences and actual alternating parity column capacities, including the boundary port parity on both even and odd run lengths.

All eight stocks pass: 3,931 actual sites and exact nearest calculations, 398 selected rows, 2,985 strict candidate and zero-mark-charge checks, 398 unique tie derivative controls, 14,053 nondistinguished and 390 distinguished live-edge incidence controls, and sixteen actual parity-capacity certificates. The replay checks rows near the selected run as well as the surrounding halo; no full core price or new complexity result is claimed.
