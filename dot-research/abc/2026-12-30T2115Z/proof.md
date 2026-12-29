# A4 angular-margin residual pairs — bipartiteness in a full neighborhood below the directed greedy threshold

The common-parent residual pair graph was proved triangle-free at angular margin \(\gamma_0=(\sqrt{19}-2)/6\) or more. This note derives a stronger **qualitative neighborhood theorem** near the previously established directed radial-greedy threshold \(\rho=(\sqrt{97}-5)/12\): all odd cycles, not just triangles, are impossible in the local residual graph in some entire left-neighborhood of \(\rho\). The proof is by finite-dimensional compactness and exact limiting geometry, including the directed radius-order constraints. An even four-cycle of residual pair witnesses can still occur arbitrarily close below \(\rho\), so the result does not wrongly assert that this graph must be acyclic.

The theorem is local and no claim of unrestricted angular-margin LP integrality at any new numerical threshold is made. It does give a conditional complete integer primal/dual certificate when the entire first residual target bank is independent.

## 1. Exact statement and model

Use the shared single-source angular model \(x_i=r_i v_i,\|v_i\|=1,r_i>0\), original stations \(p_i=v_i/r_i\), all labels simultaneously candidates and targets at unit costs. Every ordered pair obeys service or nonservice with normalized angular margin \(\gamma\):
\[
 v_i^\top v_j\ge r_j/(2r_i)+\gamma
       \quad\hbox{or}\quad
 v_i^\top v_j\le r_j/(2r_i)-\gamma .
\tag{1}
\]
Apply the standard angular dominance reduction, removing smaller-radius labels when their direction distance to a larger-or-equal-radius label is less than \(2\gamma\). At these high margins all distinct mutual service edges disappear: mutual service dot is at least \(1/2+\gamma\), giving separation less than \(2\gamma\). Every nonself edge in the reduced bank is one-way downward in radius.

Fix any parent label \(P\) of the reduced bank and any collection \(Q\) of residual stations not served by \(P\), pairwise neither in the actual directed relation. Its residual pair graph joins \(S,T\in Q\) if a reduced intermediary \(B\) served by \(P\) serves both. The earlier local theorem shows that for \(\gamma\ge\gamma_0\) such an intermediary serves at most two labels of \(Q\) and the pair graph is triangle-free.

**Theorem.** There exists \(\eta>0\), independent of dimension, radii and inventory sizes, such that for every valid reduced bank and every \(P,Q\) as above, the residual pair graph is bipartite whenever
\[
                     \rho-\eta<\gamma<\rho,\qquad
           \rho=(\sqrt{97}-5)/12=.40407148348\ldots .
\tag{2}
\]
At \(\gamma\ge\rho\) it has no edges by the residual-chain theorem. The present compactness proof establishes existence of a nonzero **entire margin interval**, not an explicit smallest numerical \(\eta\). At every sufficiently close strictly subcritical margin an actual residual four-cycle is possible.

## 2. Uniform bounds preventing an escaping odd-cycle sequence

Suppose otherwise. There would be a sequence of reduced banks with \(\gamma\to\rho\) from below and with odd cycles in their residual pair graphs. For sufficiently large sequence indices, \(\gamma\ge.4>\gamma_0\). Triangles are already excluded, so choose an odd cycle of length \(m\ge5\). Its labels are \(S_i\), with a candidate \(B_i\) served by \(P\) serving \(S_i,S_{i+1}\), where indices run cyclically modulo \(m\). The candidates \(B_i\) are distinct and serve no other chosen cycle labels, since each can serve at most two labels of \(Q\). No candidate \(B_i\) is itself a residual target, because \(P\) serves it.

Put
\[
  a_i=r_{B_i}/r_P,\qquad b_{i,j}=r_{S_j}/r_{B_i},
       \qquad W=2-2\gamma,\quad V=3-2\gamma,\quad l=1/2-\gamma.
\]
For every chosen pair the two angular margins and their common neither relation give
\[
 4\gamma+(1-a_i)(b_{i,i}+b_{i,i+1})/2
   \le\|v_{B_i}-v_P\|\ \|v_{S_i}+v_{S_{i+1}}\|
   \le\sqrt{(W-a_i)V}.
\tag{3}
\]
Here the positive edge \(P\to B_i\) implies \(v_P^\top v_{B_i}\ge\gamma+a_i/2\), and each residual edge gives \((v_{B_i}-v_P)^\top v_{S_j}\ge2\gamma+(1-a_i)b_{i,j}/2\). Since \(P\to B_i\) is one-way, \(0<a_i<1/2\) at the present margins.

In particular
\[
    0<a_i\le W-16\gamma^2/V,\qquad
    b_{i,i}+b_{i,i+1}\le
        \frac{2(\sqrt{W V}-4\gamma)}{1-a_i}.
\tag{4}
\]
Both upper bounds tend to zero as \(\gamma\to\rho\), because \(WV=16\gamma^2\) at \(\gamma=\rho\). For an explicit uniform cycle-length bound, for \(\gamma\ge.4\) the first quantity is \(<.037\). The sharper version of the second estimate, derived and proved decreasing in \(a_i\) in the prior residual-pair theorem, gives
\[
           b_{i,i}+b_{i,i+1}\le2(\sqrt{WV}-4\gamma)<.05.
\tag{5}
\]
The last two rational inequalities are checked at \(\gamma=.4\), where both upper bounds are largest. Thus every cycle target has \(r_{S_i}/r_P<.037(.05)=.00185\). Since it is not served by \(P\), (1) yields
\[
                v_P^\top v_{S_i}<-.4+.00185/2<-.399 .
\]
All chosen targets pairwise neither, so their mutual dots are at most \(l\le.1\). Therefore
\[
             m^2(.399)^2
              <\Big\|\sum_i v_{S_i}\Big\|^2
              \le m+m(m-1)(.1).
\]
It follows that \(m<16\) (equivalently \(m<.9/(.399^2-.1)<16\)). This bound is **uniform in both inventory size and ambient dimension**. Pass to a subsequence of constant odd length \(m\ge5\). There are finitely many pair statuses among these indexed labels, so also pass to a subsequence on which all those statuses are fixed. Their \((1+2m)\)-label Gram matrices belong to a compact cube and are PSD; a converging subsequence has a PSD unit-diagonal limit, represented by actual unit vectors in at most \(1+2m\) dimensions. No compactness of an unbounded ambient ambient point space or of the possibly divergent physical radii is assumed.

## 3. Exact limiting geometry and all relevant radial ratios

Write \(g=\rho\) and \(l_*=1/2-g\). We use the same symbols \(P,B_i,S_i\) for limit unit vectors in this section. By (4) all \(a_i,b_{i,i},b_{i,i+1}\) tend to zero. Their service constraints give
\[
       P^\top B_i\longrightarrow g,\quad
       P^\top S_i\longrightarrow -g,\quad
       B_i^\top S_i,\ B_i^\top S_{i+1}\longrightarrow g
\tag{6}
\]
along the sequence. To verify rather than assume each limit:
- \(P^\top B_i\ge\gamma+a_i/2\), while (3) implies \(\|B_i-P\|^2\ge16\gamma^2/V\), hence \(P^\top B_i\le1-8\gamma^2/V\to g\).
- \(P^\top S_j\le-\gamma+a_i b_{i,j}/2\to-g\) for a serving adjacent intermediary. Also \(B_i^\top S_j\ge\gamma+b_{i,j}/2\to g\).
- The sum in (3) of the two dot differences tends exactly to \(4g\), while each difference is at least \(2\gamma\). Each thus tends to \(2g\), forcing the two individual bounds in the previous bullet to be equalities in the limit.
- The pair cap lower dot
  \(v_{S_i}^\top v_{S_{i+1}}>4\gamma^2/(1-\gamma)-1\)
  tends to \(l_*\), equaling the upper neither-dot \(1/2-\gamma\). Thus
  \[
                 S_i^\top S_{i+1}=l_*
  \tag{7}
  \]
  exactly in the limit.

The radius ratio between every neighboring pair of targets tends to 1: by the neither alternative and the same cap lower,
\[
 \max(r_{S_i}/r_{S_{i+1}},r_{S_{i+1}}/r_{S_i})
     < \frac{1}{2(\gamma+4\gamma^2/(1-\gamma)-1)}\longrightarrow1.
\]
Because the chosen cycle length is bounded and constant on the subsequence, the ratio of **any two** of its target radii tends to 1. It follows from \(r_{S_i}/r_{B_i}\to0\) that also \(r_{S_j}/r_{B_i}\to0\) for every chosen \(j\). Each \(B_i\) fails to serve all other selected targets \(S_j\); their negative margins therefore imply the precise limiting cross inequalities
\[
             B_i^\top S_j\le -g\quad
                     (j\notin\{i,i+1\}).
\tag{8}
\]
In particular we have not replaced finite radial thresholds by zero on pairs whose radius ratios were uncontrolled.

There is an especially useful exact vector identity. At each bank set \(k_\gamma=4\gamma/V\). Equation (3) implies
\[
 \|v_{B_i}-v_P-k_\gamma(v_{S_i}+v_{S_{i+1}})\|^2
        \le W-16\gamma^2/V\longrightarrow0 .
\]
Thus in the Gram limit
\[
     B_i=P+k(S_i+S_{i+1}),\qquad
                  k=\frac{4g}{3-2g}=\frac{1-g}{2g}.
\tag{9}
\]
The equality for \(k\) follows from \((2-2g)(3-2g)=16g^2\); it also gives \(1-2kg=g\).

Decompose the limit targets about \(P\):
\[
 S_i=-gP+\sqrt{1-g^2}\,u_i,\qquad
     u_i\perp P,\quad\|u_i\|=1.
\]
Define
\[
  c=\frac{l_*-g^2}{1-g^2}<0,\qquad
  d=\sqrt{2+2c}=\frac{2g}{1-g},\qquad
  \beta=\frac g{1+g}.
\tag{10}
\]
All nonidentical tangents have dots at most \(c\), and neighboring cycle tangents have dot exactly \(c\), by (6)-(7). Equation (9) becomes
\[
             B_i=gP+\sqrt{1-g^2}\,\frac{u_i+u_{i+1}}d .
\tag{11}
\]
All geometry below follows from these exact identities.

## 4. Neighboring intermediate candidates must have been one-way, with diverging ratios

Consider adjacent intermediaries \(B_i,B_{i+1}\). After dominance they have no mutual service. Suppose their fixed subsequence status were neither. The limiting dot is then at most \(l_*\), since that is the larger possible common upper nonservice bound. By (10)-(11) this implies
\[
 \frac{1+2c+u_i^\top u_{i+2}}{2+2c}\le c,
 \qquad
                  u_i^\top u_{i+2}\le2c^2-1.
\]
But \(u_i^\top u_{i+1}=u_{i+1}^\top u_{i+2}=c\), so
\[
      \|u_i+u_{i+2}-2c u_{i+1}\|^2
                     \le 0 .
\]
Thus \(u_i+u_{i+2}=2c u_{i+1}\). Choose **any** other target index \(j\notin\{i,i+1,i+2\}\); it exists since \(m\ge5\). Its dot to each of \(u_i,u_{i+2}\) is at most \(c\), so
\[
       2c\,u_{i+1}^\top u_j
          =(u_i+u_{i+2})^\top u_j\le2c.
\]
Since \(c<0\), dividing reverses the inequality: \(u_{i+1}^\top u_j\ge1\), contradicting their common upper bound \(c<0\). Thus every adjacent intermediary pair must have actual one-way service on the chosen subsequence, not neither. This argument uses an arbitrary other target, not a regular arrangement or any equatorial assumption.

Let \(d_{2,i}=u_i^\top u_{i+2}\). The negative cross comparison \(B_i\not\to S_{i+2}\) has limiting dot bound (8). Inserting (11) yields
\[
           d_{2,i}\le d_2^*:=-\beta d-c .
\tag{12}
\]
The limiting adjacent intermediary dot is consequently at most
\[
        g^2+(1-g^2)\frac{1+2c+d_2^*}{2+2c}=g.
\tag{13}
\]
For the equality in (13), substitute \(d_2^*=-\beta d-c\) and \(d=2g/(1-g)\); the numerator \(1+c-\beta d=d^2/2-\beta d\) equals \(\beta d^2\). But their actual one-way status gives a service comparison, so their limit dot is at least \(g\). Therefore equality holds in (13) and hence in (12) for **every** index:
\[
                d_{2,i}=d_2^*,\qquad B_i^\top B_{i+1}=g.
\tag{14}
\]

The actual angular service constraint on each adjacent intermediary pair now proves its radius ratio tends to infinity: one-way means the larger serves the smaller, requiring
\[
 \frac{r_{\min(B_i,B_{i+1})}}{2r_{\max(B_i,B_{i+1})}}
     \le v_{B_i}^\top v_{B_{i+1}}-\gamma\longrightarrow0
\]
by (14). Positive radii imply the ratio diverges. This step is important: the angular positive threshold need not have tended to \(\gamma\) for arbitrary candidate pairs, but it does for these actual one-way edges because of the equality of their limiting dot.

## 5. Contradictions for every odd cycle length

At the exact root, the rational-radical constants in (10),(12) satisfy
\[
 -.080487<c<-.080486,\qquad -.309782<d_2^*<-.309781.
\]
For \(m\ge9\), all target tangents have off-diagonal dots at most \(c\), and the \(m\) unordered cyclic offset-two pairs have the sharper value \(d_2^*\). Thus
\[
       \Big\|\sum_i u_i\Big\|^2
               \le m[1+(m-3)c+2d_2^*]<0 .
\]
The last strict bound holds already at \(m=9\) and decreases as \(m\) grows, since \(c<0\). This excludes all odd lengths nine and above.

It remains to treat \(m=5,7\). Orient successive comparisons of adjacent intermediary radii along the odd cycle. Their actual values are distinct on the chosen subsequence, with the direction of each comparison fixed. The signs cannot alternate all the way around an odd cycle. Thus there is a fixed index \(i\) at which two consecutive comparisons have the same direction: either \(r_{B_i}>r_{B_{i+1}}>r_{B_{i+2}}\) or the reverse along the subsequence. The ratio of the first and third intermediary radii then tends to infinity by the product of the two ratios just proved. This does not require all intermediary radii to have a common limiting scale.

Write \(d_3=u_i^\top u_{i+3}\). By (11),(14),
\[
 B_i^\top B_{i+2}
 =g^2+(1-g^2)\frac{c+2d_2^*+d_3}{2+2c}
 \le g^2+(1-g^2)\frac{2c+2d_2^*}{2+2c}<g,
\tag{15}
\]
because \(d_3\le c\) and the last expression is about \(-.19185703\). Thus this fixed pair cannot have one-way status along the subsequence: service would require limit dot at least \(g\). Mutual service is already impossible by reduction. They must be neither. Since their radius ratio diverges, the actual negative comparison in the larger-to-smaller direction gives limiting dot at most \(-g\) (the half-ratio term tends to zero). Therefore (15) forces
\[
 d_3\le d_3^*:=-\frac{g}{1-g}(2+2c)-c-2d_2^*
                         \simeq-.54690924.
\tag{16}
\]

For \(m=5\), offset three is offset minus two. Thus \(d_3=d_2^*\), contrary to \(d_3^*<d_2^*\). For \(m=7\), the seven distance-one pairs have dot \(c\), the seven distance-two pairs have dot \(d_2^*\), and every other pair has dot at most \(c\); one particular distance-three pair now has upper bound \(d_3^*\). Therefore
\[
      \Big\|\sum_i u_i\Big\|^2
       \le 7[1+4c+2d_2^*]+2(d_3^*-c)<0
\]
(the final bound is approximately \(-.52341052\)). Contradiction.

All numerical limit signs just used are certified by the companion rational interval calculation: bracket \(g\) on \([.4040714834,.4040714835]\) by the exact signs of \(6g^2+5g-3\); evaluate the rational definitions (10),(12),(16) using \(d=2g/(1-g)\). The exact interval output, enclosed by the readable decimals below, gives
\[
 \begin{array}{c|c}
 \text{quantity}&\text{enclosing interval}\\\hline
 c&[-.080487,-.080486]\\
 d_2^*&[-.309782,-.309781]\\
 d_3^*&[-.546910,-.546909]\\
 \text{far-intermediary dot upper in (15)}&[-.191858,-.191857]\\
 1+6c+2d_2^*&[-.102483,-.102482]\\
 7(1+4c+2d_2^*)+2(d_3^*-c)&[-.523411,-.523410]
 \end{array}
\]
Every strict sign and comparison is preserved. These interval evaluations use rational endpoints and elementary interval multiplication and division, without trigonometric numerical sampling.

Thus no fixed odd cycle length is possible in the hypothesized Gram-limit sequence. The uniform length bound in section 2 rules out an escaping cycle length, and the subsequence argument rules out arbitrarily close subcritical failures. This proves the existence assertion (2). It does not assign the largest possible such neighborhood or prove that all \(\gamma\) between \(\gamma_0\) and \(\rho\) have bipartite residual graphs.

## 6. Even residual cycles actually survive arbitrarily close below \(\rho\)

This ensures that the conclusion is a meaningful bipartite restriction and not a disguised claim that the residual graph has no cycles.

For \(\gamma<\rho\) sufficiently close to \(\rho\), choose \(p>\gamma\) close to it and tangent correlation \(c'\) just below \((1/2-\gamma-p^2)/(1-p^2)\). By continuity from the strict-subcritical inequality, choose them so that \(d=\sqrt{2+2c'}\) and \(q=d/2\) obey \(q>(\gamma+p^2)/(1-p^2)\), so the intended cross positive dot is strictly above \(\gamma\). Set \(\beta'=(\gamma-p^2)/(1-p^2)>0\). Choose an opposite-pair target tangent correlation \(c_2'\) in the interval
\[
     2(1+c')\beta'-1-2c'
                  < c_2'<-\beta'd-c'.
\tag{17}
\]
At \(p=\gamma\) the interval length is \(d[d(1/2-\beta')-\beta']>0\) precisely because \(q>\gamma/(1-\gamma)\) on the strict-subcritical side. Small perturbations preserve positivity. At the limit its value tends to \(d_2^*\).

Four tangent unit directions with adjacent dot \(c'\) and opposite dot \(c_2'\) have a PSD circulant Gram realization in dimension four: the weights
\[
     (1+2c'+c_2')/4,\quad (1-c_2')/2,\quad
     (1-2c'+c_2')/4
\]
are positive near the root and sum to one, using the constant mode, combined first harmonic cosine/sine pair, and alternating mode. Take a unit axis \(P\) perpendicular to these directions, and set
\[
     S_i=-pP+\sqrt{1-p^2}u_i,\qquad
     B_i=pP+\sqrt{1-p^2}\,(u_i+u_{i+1})/d.
\]
All \(S_i\) pairs are neither with their common bottom radius; \(B_i\) serve their two adjacent targets with slack and do not serve the other two by the upper end of (17). Adjacent intermediaries have dot strictly greater than \(\gamma\) by the lower end of (17); assign intermediaries alternating very large and much smaller radii so that these adjacencies become one-way from large to small. Disjoint intermediary pairs have dot tending to the negative expression in (15), strictly below \(1/2-\gamma\); their identical same-parity radii permit neither. Choose the top radius much larger than all intermediary radii, and the bottom radius much smaller than all intermediary radii, preserving every required angular margin by the strict slack. The top serves all intermediaries and no bottom targets. Their genuine residual pair graph is exactly the even cycle of length four.

A literal rational five-dimensional bank already at **margin .404** appears in the replay. It uses rational stereographic unit parameters close to the above construction, inverted radii \(10^{20}\) (top), alternating \(10^{10},10^5\) (intermediaries), and 1 for all four bottom labels. All 81 exact ordered dot margins and the corresponding original-space comparison signs pass; all 72 nonself dominance-separation checks pass. Its true residual pair graph is exactly the four-cycle. The original integer and LP prices both equal 3 (top plus a matching of two pairs), verified by exhaustive testing of the 511 nonempty integral subsets and literal primal/dual constraints. Thus the residual bipartiteness phenomenon remains nontrivial arbitrarily close below \(\rho\).

## 7. Conditional LP consequence when the entire first residual target bank is independent

In a reduced bank at the margins of (2), let \(P\) be a largest-radius station. It is mandatory because all nonself service goes strictly downward. Suppose additionally that **all** targets not served by \(P\) are pairwise neither; take them as \(Q\). Every candidate originally covered by \(P\) covers at most two labels of \(Q\), whose pair graph is bipartite by the theorem. Each candidate in \(Q\) serves only itself among \(Q\); hence every residual target has a singleton candidate, and each other useful residual column represents an edge or a singleton of this bipartite graph.

Let \(M\) be a maximum matching of the residual pair graph. Choose an actual witness candidate for each matching edge and the self candidate for every unmatched vertex. This covers \(Q\) at cost \(|Q|-|M|\). By the standard bipartite matching/vertex-cover theorem, the graph has a vertex cover of size \(|M|\); its complement is an independent vertex set of size \(|Q|-|M|\). Unit LP dual weights on those vertices are feasible against every residual pair or singleton column. Thus the residual integral and LP prices are equal, and adding \(P\) with unit primal and dual weight gives an exact covering certificate on this entire type of bank. No other candidate can serve \(P\), so that added dual entry does not interfere with the residual constraints. Original dominated labels can be restored using the recorded row/column implications.

This is a conditional complete domination certificate, not a claim that every reduced residual target inventory is independent. General directed angular-margin LP integrality below \(\rho\) remains open; arbitrary interactions between different parent residual sets are not settled by the common-parent theorem.

## 8. Exact independent replay

The companion BigInt replay checks the rational root bracket, the exact limiting inequalities for \(c,d_2^*,d_3^*\), the far-intermediary dot and mean-sum bounds, the uniform \(m<16\) numerical constants, and the literal rational even-cycle geometry with all angle/original distance tests and primal/dual/subset certificates. The absence of odd cycles in some near-critical interval follows from the compactness proof above, not a finite numerical search or any assertion that the actual odd-cycle parameters are generic.
