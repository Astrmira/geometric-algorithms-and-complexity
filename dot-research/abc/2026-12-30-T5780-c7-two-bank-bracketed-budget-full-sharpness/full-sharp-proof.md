# Full sharpness of the central-gap bound, including repeated owners and arbitrary offset rises, drops or ties

This addendum uses the same stationary owner bank and rational internal/end donors from the accompanying proof. It establishes sharpness of the entire inequality (1), rather than only its distinct-owner ascending case.

Fix \(t\ge1\) and arbitrary positive integers \(m_0,\ldots,m_{t-1}\); put \(M=\sum_i m_i\). Prescribe one of the three relations \(<,>,=\) between the offsets of each consecutive distinct middle owner \(i,i+1\). Let \(d\) be the number of these \(t-1\) prescribed relations that are not strict ascents. There exists a rational degree-at-most-three bank on
\[
 N=2M+1+d
\]
labels, realizing \(M\) genuine central equal-width forward marks with these owner multiplicities and exact adjacent offset relations, a single common positive shift, and retained donors at every designated endpoint. Each owner has strict wins in both banks before and after all the marks. In its middle owner sequence the nonincrease count is \(D=M-t+d\), so
\[
 M+t+1+D=N.
\]
This proves the sharpened budget is best possible for every such discrete parameter set; arbitrary numerical values of the offsets are not prescribed.

## 1. Stationary middle bank and gap layouts

Use the \(t\) owner cubics \(r_i\), middle switch times \(c_j\) and \(\epsilon=1/(10t)\) from the main proof. For each ascending relation \(i\to i+1\), use precisely the shared donor occupying its switch window \((c_{i+1}-\epsilon,c_{i+1}+\epsilon)\) constructed in the main proof. The last selected owner \(i\) run ends at the left endpoint of this donor window, and the first selected owner \(i+1\) run begins at its right endpoint.

For each prescribed strict drop or tie, instead place two private quadratic wells: the first on owner \(i\) in \((c_{i+1}-3\epsilon,c_{i+1}-2\epsilon)\), the second on owner \(i+1\) in \((c_{i+1}+2\epsilon,c_{i+1}+3\epsilon)\). Each is its own owner plus the product of the two endpoint factors, hence it wins exactly on that interval and is strictly above the base minimum elsewhere. The last selected run of owner \(i\) ends at the left endpoint of the first well; the first selected run of owner \(i+1\) begins at the right endpoint of the second. Between them their underlying owner switch at \(c_{i+1}\) is unmarked. These windows are separated from all neighboring switch windows since \(\epsilon=1/(10t)\). The two end wells use the same rational intervals in the main proof.

Every owner now has an ordinary stationary interval \((a_i,b_i)\) strictly between the designated left and right donor windows. To realize \(m_i\) marked runs of this owner, divide \([a_i,b_i]\) into \(4(m_i-1)+1\) equal positive-length rational subintervals. For each block of four consecutive subintervals preceding the final one, use, in order:
1. one designated owner run;
2. one private quadratic well on this owner;
3. an unmarked owner run;
4. a different private quadratic well on this owner.
Use the last subinterval as the final designated owner run. Every inserted donor is above the base minimum outside its own interval, and every donor interval is disjoint from all other donor intervals. Hence these are genuine strict windows throughout their interiors, with ordinary exactly-two-label switches at their designated endpoints. The total extra wells for repeated owners are \(2(M-t)\), and a nonascending distinct-owner boundary uses one more donor than an ascending boundary. Counting \(t\) owners, \(t+1+d\) boundary/end donors and \(2(M-t)\) extra wells gives exactly \(N=2M+1+d\).

## 2. Stationary rates permitting arbitrary offset relations

For every designated switch \(u\to v\) at time \(x\), let
\[
 J_{uv}=r_u'(x)-r_v'(x)>0 .
\]
We assign a preliminary rate \(C_i\) and a correction rate \(E_i\) to every label, satisfying
\[
 C_v-C_u=J_{uv},\qquad E_v=E_u                           \tag{2}
\]
at every designated endpoint. Start the first owner with \(C_0=E_0=0\).

For each ascending distinct-owner boundary with shared donor \(k\), set
\[
 C_k=C_i+J_{ik},\quad C_{i+1}=C_k+J_{k,i+1},\quad
 E_k=E_i,\quad E_{i+1}=E_i.
\]
This forces the positive owner rate increment. At each distinct-owner strict drop there is no shared donor imposing a stationarity equation between owners: set \(C_{i+1}=C_i-1\) and \(E_{i+1}=E_i\). At each distinct-owner desired tie set \(C_{i+1}=C_i\) and \(E_{i+1}=E_i-1/2\).

All remaining donors have exactly one designated endpoint: every private end well, split switch well, and repeated-owner well borders only one designated run, with the run on its other side unmarked. For such a donor, its known owner's rate and the single derivative drop uniquely determine its rate \(C_k\) by (2), and set \(E_k=E_i\). There is no consistency cycle. Unmarked endpoints impose no equation. This proves (2) for the entire selected family, including any number of consecutive repeats of one owner.

For small rational \(h>0\) replace the rates by \(C_i(h)=C_i+h^2 E_i\). By (2) the stationarity equations remain exact for all \(h\). Define
\[
 g_i(h)=r_i'+C_i(h),\quad
 p_i=r_i-(h/2)g_i(h),\quad
 \delta_i=h C_i(h)+(h^3/2)A_i,
\]
where \(A_i\) is the cubic coefficient. The aligned new bank is exactly \(r_i+(h/2)g_i(h)\) by the same cubic Taylor identity as in the main proof. These are \(O(h)\) perturbations and their designated boundary ties persist exactly, so the complete ordinary runs and the outside owner wins persist for sufficiently small \(h\), with real equal widths, same common shift and disjoint closed combined spans.

For the distinct base owners, \(A_{i+1}-A_i=1\). Their adjacent offset difference is
\[
 \delta_{i+1}-\delta_i
 =h(C_{i+1}-C_i)+h^3(E_{i+1}-E_i+1/2).
\]
For an ascent it is strictly positive; for a drop it is \(-h+h^3/2<0\) for \(0<h<1\); for a tie it vanishes identically. Repeated marks of the same owner have exactly equal offsets. Thus every prescribed relation is achieved, including true ties, rather than only a limit of distinct offsets.

Every original strict outside branch sample persists by taking the common \(h\) smaller if necessary. This proves the full claimed sharpness.

## 3. Replay

Run python check-full-sharp.py. It constructs the complete rational bank and actual old/new perturbations for all profiles of three owner multiplicities in \(\{1,2\}^3\), all nine adjacent relation patterns in \(\{<,>,=\}^2\), as well as the listed single-owner, two-owner and larger mixed-profile controls. It verifies every derivative drop and strict outsider sign at all stationary designated endpoints and both rate equations. It bounds the small perturbation by the exact Bernstein margins on every whole designated interval and the exact positive outside-sample gaps, including the correction term \(h^3 E_i/2\). It selects a strictly smaller positive dyadic \(h\), verifies the actual shifted-new coefficient identity, and directly checks the actual old and new winner intervals by exact Bernstein values, strict ordinary switch identities, equal widths, disjoint combined spans, both-bank strict outside witnesses and all prescribed offset comparisons (equalities included). Finally it verifies \(D=M-t+d\) and \(N=M+t+1+D\) in every bank.
