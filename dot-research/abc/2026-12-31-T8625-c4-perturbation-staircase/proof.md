# Exact worst-case staircase for circle palettes under near-uniform angular perturbation

**Theorem.** Let \(0\le\delta\le1/2\). Consider n distinct circle points that, after a common rotation, can be written in cyclic order as
\[
                   p_i=(i+\xi_i)/n\pmod1,\quad
                   |\xi_i|\le\delta
                   \quad(0\le i<n).
\]
Let \(F(P)\) be the true fractional SPD pair palette, \(E(P)\) the true integer strict SPD pair palette, and \(\nu(P)\) the maximum packing of pairwise disjoint actual nonadjacent-pair doubled-axis windows. Define
\[
 c(\delta)=
 \begin{cases}
 \displaystyle\frac{k}{k+1},\
       k=\left\lfloor\frac{1}{1-2\delta}\right\rfloor,&0\le\delta<1/2,\\
 1,&\delta=1/2.
 \end{cases}
 \tag{1}
\]
For every such stock \(F(P)\le n c(\delta)\), \(E(P)\le\lceil n c(\delta)\rceil\), and \(\nu(P)\le\lfloor n c(\delta)\rfloor\). For every fixed \(\delta\), these bounds are asymptotically exact even over **all sufficiently large n**, in the following sense:
\[
 \sup_P F(P)=n c(\delta)+O_\delta(1),\quad
 \sup_P E(P)=n c(\delta)+O_\delta(1),\quad
 \sup_P \nu(P)=n c(\delta)+O_\delta(1).
 \tag{2}
\]
There are infinitely many explicit stock sizes at which the fractional upper is exactly attained and the integer rounding formulas are exact. We do not assert exact finite-n attainment of every upper for every n. The normalized worst-case coefficient has a discontinuous staircase:
\[
 \begin{array}{c|c}
 0\le\delta<1/4 & 1/2\\
 1/4\le\delta<1/3 & 2/3\\
 1/3\le\delta<3/8 & 3/4\\
 3/8\le\delta<2/5 & 4/5\\
 \vdots & \vdots\\
 \delta=1/2 & 1
 \end{array}
\]
Here \(\delta\) is displacement measured in units of the regular angular spacing; thus the first sharp stability radius is \(1/(4n)\) turns, with strict inequality. Below that radius **every** stock has \(F=n/2\), \(E=\lceil n/2\rceil\), and \(\nu=\lfloor n/2\rfloor\). At the very boundary, the worst coefficient jumps from \(1/2\) to \(2/3\).

This is a physical circle theorem, not a theorem about arbitrary abstract intervals of similar widths. The proof uses the exact strict SPD direction criterion and the fractional rotation-map identity, and checks all guard/non-short cells through the genuine width constraints. The user-specified displacement bound is about circle angles, not Cartesian distance or general planar perturbations. We restrict to \(\delta\le1/2\) and distinct physical points; no claim is made past that radius.

## 1. Scale the angular circle to period n

Write the actual angular coordinates in units of regular spacing, \(x_i=i+\xi_i\), continued periodically with \(x_{i+n}=x_i+n\), and \(\xi_{i+n}=\xi_i\). For \(\delta<1/2\) this labeling is automatically strictly ordered; for \(\delta=1/2\) it is nondecreasing, and the assumed distinctness makes it strictly ordered. The true open Voronoi interval is \(V_i=(b_i,b_{i+1})\), where
\[
 b_i=i-1/2 + (\xi_{i-1}+\xi_i)/2.
\]
Its width \(b_{i+1}-b_i=1+(\xi_{i+1}-\xi_{i-1})/2\) is always at least \(1-\delta\). The two distinct allowed (nonadjacent) cells have true pair window \((\ell,r)\) in a periodic lift, where, writing \(s=i+j\in\mathbb Z\),
\[
 \ell=s-1+(X+Y)/2,\quad
 r=s+1+(Y+Z)/2,\quad
 X=\xi_{i-1}+\xi_{j-1},\ 
 Y=\xi_i+\xi_j,\ 
 Z=\xi_{i+1}+\xi_{j+1}.                              \tag{3}
\]
In particular \(X,Y,Z\in[-2\delta,2\delta]\). By the established exact physical circle criterion, these and their periodic copies are precisely the allowed nonadjacent-pair doubled-axis directions, scaled to period n.

Let \(f(x)\) be the lifted minimum upper endpoint \(r\) of any allowed pair interval with lower endpoint \(\ell\ge x\). It is monotone and degree n periodic: \(f(x+n)=f(x)+n\). The non-strict start comparison is necessary for the symbolic greedy axis immediately before x; the physical windows themselves are open. By the exact rotation-map theorem, if the mean displacement of this lift is \(v=\lim_h(f^h(x)-x)/h\), then
\[
                         F(P)=n/v.                  \tag{4}
\]
The integer cover and packing are its ceiling and floor. For completeness this mean exists because normalized states after the first step lie in the finite set of true pair upper endpoints; a periodic normalized orbit yields an integer number of turns per period, independent of start by monotonicity and periodicity. The exact relationship follows from the primitive greedy winding characterization and its fractional primal/dual cycle certificates.

## 2. A universal comparison lift and the staircase

For an allowed interval in (3) with \(\ell\ge x\), the bound \(X\le2\delta\) implies \(Y\ge2(x-s+1)-2\delta\). Since \(Y\le2\delta\), necessarily \(s\ge x+1-2\delta\). Also \(Y\ge-2\delta\) and \(Z\ge-2\delta\). Hence
\[
 r\ge\max(s+1-2\delta,\, x+2-2\delta)
 \ge \max(\lceil x+1-2\delta\rceil+1-2\delta,\,
                  x+2-2\delta).
\]
This reasoning relaxes all actual correlations between the three displacement sums; it does **not** assume the relaxed choice can be realized as cells in every stock. It is only a universal lower bound on forward displacement.

Put \(t=1-2\delta\in[0,1]\), and define
\[
                  G_t(x)=\max(x+1+t,\,\lceil x+t\rceil+t).
                  \tag{5}
\]
We have \(f(x)\ge G_t(x)\) for every real x, and \(G_t\) is nondecreasing with \(G_t(x+1)=G_t(x)+1\). Consequently \(f^h(x)\ge G_t^h(x)\) by induction. The rotation speed \(v\) in (4) is at least the mean step displacement of \(G_t\).

For \(t=0\), \(G_0(x)=x+1\) (since \(\lceil x\rceil\le x+1\)). Its speed is one. For \(0<t\le1\) write \(x=a+u\), \(a\in\mathbb Z\), \(0\le u<1\). Direct evaluation of the ceiling gives the exact phase reset law
\[
 G_t(a+u)=
 \begin{cases}
  a+u+1+t,&u\le1-t,\\
  a+2+t,&u>1-t .
 \end{cases}                                           \tag{6}
\]
At equality \(u=1-t\), the first branch gives the integer \(a+2\); using a reset there instead would be wrong.

Set \(k=\lfloor1/t\rfloor\). If \(t=1/k\), the normalized orbit \(0,t,2t,\ldots,(k-1)t,0\) advances by the same amount \(1+t\) at every step, for speed \(1+1/k\). If \(1/(k+1)<t<1/k\), the normalized orbit starting at t is \(t,2t,\ldots,k t,t\). The first \(k-1\) steps add \(1+t\); the last starts at phase \(k t>1-t\), so its increment is \(2+t-k t\). The k-step displacement is therefore
\[
 (k-1)(1+t)+(2+t-k t)=k+1 .
\]
Again the speed is \(1+1/k\). This includes k=1, and both exact endpoint and open-interval cases. Every other start has the same speed: use monotonicity and the degree-one relation to bracket its iterates between two integer translates of a fixed periodic orbit, so their per-step mean displacements have the same limit.

Hence \(v\ge1+1/k\) for \(t>0\), and \(v\ge1\) for \(t=0\). Substitution in (4) gives exactly the upper (1), including rounding for the two integer quantities. For \(\delta<1/4\) this is \(F\le n/2\). The universal lower \(F\ge n/2\) follows for every circle stock by counting its \(n(n-3)/2\) nonadjacent pairs: any strict nonround metric selects at most \(n-3\) diagonals (a noncrossing family). Alternatively, advancing both boundary indices of any starting allowed pair gives \(f^n(x)\le x+2n\) at that lower sum, and hence mean displacement \(v\le2\). Thus in the first phase all stocks have exact \(F=n/2\), proving uniform stability.

## 3. A reusable explicit separated sum basis

We require cyclic integer templates with a positive spacing between selected indices, and with all residues representable by sums of **two distinct** selected indices. The following elementary construction was also used in the large-winding family and is recalled here so there is no hidden existence assumption.

For integer \(d\ge2\) take
\[
 L=8d+1,\quad M=6d+1,\quad m=17M,\quad N_0=Lm .
\]
Partition \(\mathbb Z_{N_0}\) into m blocks of length L; write the block index as \(17u+r\), \(0\le u<M,0\le r<17\). Let \(B_1=\{0,1,3\},B_2=\{8,9,11\}\) and \(A=\mathbb Z_{17}\setminus(B_1\cup B_2)\). For each \(j=1,2\), \(A+B_j=\mathbb Z_{17}\): otherwise a reflected triple would lie in \(B_1\cup B_2\), hence in one group because each triple has span three and the inter-group gaps are at least five. The reflection has cyclic gap sequence \((2,1,14)\), different from any cyclic rotation of \((1,2,14)\), a contradiction.

Pick one index \(a_{17u+r}=(17u+r)L+X\) per block, assigning \(X=d+u\) in A, \(X=d\) in \(B_1\), and \(X=7d\) in \(B_2\). Selected indices have cyclic separation at least \(2d+1\). Their set S is a complete distinct two-sum basis: write any target residue \(s=s_0+Ls_1\) with \(0\le s_0<L\) and choose \(z=s_0\) if \(s_0\ge4d\), else \(z=s_0+L\). Then \(4d\le z\le12d\). Choose B-type constant \(d\) if \(z\le8d\), else \(7d\), making the A-type offset \(z-X_B\in[d,7d]\). This fixes its u. The target block-sum residue is \(s_1-(z-s_0)/L\bmod m\). Its low residue mod17 has a representation \(r+r'\) with \(r\in A,r'\in B_j\); accounting for the carry of \(r+r'\) fixes the remaining high digit modulo M, which is in \(0,\ldots,M-1\). The resulting two picked indices sum to s modulo \(N_0\) and are distinct because the types differ. This is an explicit finite integer construction with both carries included. Every translate of S is another complete distinct sum basis.

## 4. Saturating each finite resonance by actual short cells

Fix integer \(k\ge2\) and take
\[
           \delta_k=(k-1)/(2k),\qquad w=1+1/k.
\]
Choose \(d\ge2k\) in section 3 and use \(n=N_0\) for this template stock. For each \(j=0,\ldots,k-1\), let \(S_j=S+3j\pmod n\). These are disjoint sets, and their union has minimum cyclic index gap at least three: inside a group of translates the gaps are three, and across consecutive S indices at least \(2d+1-3(k-1)\ge k+4\). In particular the index neighborhoods \(\{i-1,i,i+1\}\) of all selected short centers are disjoint, even at the wrap.

Assign the actual point displacements for each \(i\in S_j\) by
\[
   \xi_{i-1}=\delta_k,\qquad
   \xi_i=j/k-\delta_k,\qquad
   \xi_{i+1}=-\delta_k.
   \tag{7}
\]
Set all remaining displacements to zero. The middle value belongs to \([-\delta_k,\delta_k]\) because \(j/k\le(k-1)/k=2\delta_k\), and there are no conflicting assignments. Since \(\delta_k<1/2\), all actual ordered points are strictly distinct. Each designated short cell has exact minimum possible width \(1-\delta_k=w/2\), and its actual lower Voronoi boundary is
\[
               b_i=i-1/2+j/(2k).
\]
For two distinct short centers from the same translated set \(S_j\), their actual nonadjacent pair window thus has lower endpoint \(i+i'-1+j/k\) and exact length \(w\) in scaled units. Since \(S_j\) is a complete distinct two-sum basis modulo n, for every integer residue r and every phase \(j/k\) the true allowed-pair family has a window starting at \(r+j/k\) and of length w. There is no adjacency exception: even the closest two designated centers have index distance at least three.

Every actual Voronoi cell in the stock, designated or not, has width at least \(1-\delta_k\) by section 1. Consequently **all** true pair windows have length at least w. For every \(x\in (1/k)\mathbb Z\), including its periodic lifts, the exact greedy map f therefore equals \(x+w\): a physical short window starts exactly at x and attains this minimum, and no admissible later interval can end earlier. Since \(w=(k+1)/k\), this lattice is invariant under f, and its rotation speed is w. By (4),
\[
             F(P)=\frac{n}{w}=\frac{k}{k+1}n.
\]
The integer palette and packing have the asserted ceiling and floor. This construction is an infinite family by letting d grow while k stays fixed. It uses the additive basis on the **index modulus n**, not on an unrelated physical subgrid. The remaining cases of arbitrary \(\delta<1/2\) with \(k=\lfloor1/(1-2\delta)\rfloor\) follow because \(\delta\ge\delta_k\), so the same resonance stock is permissible under the larger displacement. For k=1 regular stocks already attain the universal coefficient.

At the limiting threshold \(\delta=1/2\) choose one separated sum basis S (with cyclic gap at least five) and for each short center i put \(\xi_{i-1}=1/2,\xi_i=0,\xi_{i+1}=-1/2\), all other points zero. This is still a **distinct** physical stock: within each assigned triple the neighboring gaps are \(1/2\), and between neighborhoods a \(+1/2\) displacement is never followed immediately by a \(-1/2\) displacement. All gaps are strictly positive at the cyclic wrap too. Each short cell has width \(1/2\), lower boundary \(i-1/2+1/4=i-1/4\). Distinct short pairs cover all half-integer lower endpoints with length one because S is a complete distinct sum basis. Every true pair window has length at least one. Hence \(f(x)=x+1\) on the invariant lattice \(\mathbb Z+1/2\), and \(F=E=\nu=n\). This directly handles the endpoint without relying on fictitious coinciding points or a limit argument.

## 5. Every sufficiently large n: a finite-template lower with bounded error

The preceding exact resonance instances used the special index modulus \(N_0\) of the explicit sum basis. To prove the stronger asymptotic statement (2) for every large integer n, fix k (or the one-type construction for \(\delta=1/2\)), and fix one template length \(N_0\) with the above cyclic displacements and designated short-center residue sets. It is a constant depending only on k. Repeat this displacement template in the first \(B=\lfloor n/N_0\rfloor\) complete blocks of indices, and fill the remaining \(r=n-BN_0\) indices with displacement zero. This gives a distinct ordered physical stock: at finite k all gaps are positive by the strict amplitude bound; at \(\delta=1/2\) the zero filler and the template's allowed cyclic transitions avoid consecutive \(+1/2,-1/2\) at the junctions. Any designated short center in one of the interior blocks with labels \(1,\ldots,B-2\) has both neighboring assignments from the repeated template, even when it is at a template-block boundary.

Here we do **not** claim a complete distinct sum basis modulo n for the repeated/truncated template. Instead we prove a sufficiently long *non-wrapping* block of physical short-window starts. For every integer \(s=s_0+N_0 s_1\) with \(0\le s_0<N_0\) and \(3\le s_1\le B-2\), and each type j, choose two distinct template residues \(a,b\in S_j\) whose sum is \(s_0+\kappa N_0\) for \(\kappa\in\{0,1\}\), using the template sum basis. Choose interior block labels \(u,v\in[1,B-2]\) with \(u+v=s_1-\kappa\). This is always possible since \(s_1-\kappa\)\(\in[2,B-2]\subset[2,2B-4]\), the full achievable sum interval of those integer labels. The actual indices \(a+uN_0,b+vN_0\) are distinct designated short centers with sum exactly s, not merely modulo a guessed modulus. They are nonadjacent (the repeated template spacing applies even across adjacent full blocks). Their actual true pair window has exactly the same lower phase as in section 4 and length w.

Thus for the finite resonance the entire lattice \((1/k)\mathbb Z\) of starts in the half-open interval \([3N_0-1,(B-1)N_0-1)\) is physically available from actual nonadjacent pairs. At \(\delta=1/2\) the analogous starts are on the half-integer lattice in \([3N_0-1/2,(B-1)N_0-1/2)\) and \(w=1\). In either case choose consecutive starts separated by exactly w, with enough room that the final end is within that interval. Their short open windows are mutually disjoint even after reducing modulo the full physical period n, because this interval is strictly inside \([0,n)\) for large B. This gives an actual packing of at least
\[
 \left\lfloor\frac{(B-4)N_0}{w}\right\rfloor
      \ \ge\ \frac{n}{w}-\frac{5N_0}{w}-1 .
\]
All other physical pair requests can only increase the packing or palette; we used no unphysical guard intervals to prove lower bounds. Since a physical packing lower-bounds both the fractional and integer palette, the upper and lower agree up to a constant depending only on the fixed displacement bound. This proves (2) for every sufficiently large n, while preserving the stronger exact attainment assertions only for the special complete-template moduli.

## 6. A compact threshold witness and interpretation

The first jump already has a small periodic physical witness. Use the repeated five-point offset pattern \((-1/4,-1/4,-1/4,+1/4,+1/4)\) in units of regular spacing, repeated k times with k≥3. Its base Voronoi partition, rotated and multiplied by 4, has boundaries \((0,3,7,12,17)\) in period 20. Each pair of base types (even the same type) is realizable as a nonadjacent actual pair for every shift of the lifted base block-sum: fixing the target block sum leaves k possible first block labels, and at most two of them violate nonadjacency (one possible residue difference modulo 5 and an equation \(2u=c\pmod{k}\)). The base absolute-window successor therefore uses precisely the 15 unordered-with-repetition sums of those 5 cells in periodic lifts. Its exact orbit is \(0\mapsto6\mapsto14\mapsto20\), verified by checking all 15 possible starts and upper endpoints. Thus this physical \(n=5k\) stock has \(F=E=\nu=3k\), already strictly above the regular lower for k≥3. Section 4, not this modest witness, establishes the sharp worst coefficient \(2/3\) at the threshold.

The staircase is caused by a phase reset of a *universal* scalar relaxation; each discontinuous step is actually attained by a separated number-theoretic basis of short windows. It is a worst-case perturbation statement. Nothing here asserts that iid near-uniform random displacements reach the worst staircase, or that generic smooth oval or off-circle perturbations obey it. Those are distinct stochastic/physical questions, and no contrast with the radius-distortion instability of arbitrary thin-window stocks is contradicted: near-uniform point displacement is a much stronger global assumption.
