# A4 directed high-margin theorem — Exact threshold of the radial greedy algorithm

The strengthened residual-chain theorem gives global integer and LP price equality for shared-source directed service at normalized angular margin
\[
                    \rho'=(\sqrt{97}-5)/12\simeq.4040714835.
\]
This note proves that \(\rho'\) is not just a sufficient bound for a loose geometric estimate: it is the **exact universal guarantee threshold for the specific dominance-reduced largest-remaining-radius greedy algorithm** used in that theorem. At every smaller positive margin the algorithm can return a nonoptimal cover on a true four-station three-dimensional instance. The fractional and integral optimum of the counterexample still coincide, so this proves no analogous lower bound on the full directed LP-integrality threshold.

## 1. Model and algorithm

Every nonzero original station is both candidate and target, the source is the origin, and all candidates cost one. Use the inverted vectors \(x_i=r_i v_i\) with \(r_i>0,\|v_i\|=1\), so the original positions are \(p_i=v_i/r_i\). Service \(i\to j\) means \(v_i^\top v_j>r_j/(2r_i)\). Every directed comparison is at normalized angular margin at least \(\gamma>0\), meaning it is either at least its threshold plus \(\gamma\) or at most its threshold minus \(\gamma\).

The radial algorithm first removes a smaller-radius label (both candidate and target) when its unit direction is at Euclidean distance **strictly less than \(2\gamma\)** from a direction of at least as large a radius. The preceding result proves this exact dominance reduction preserves both prices. After exhausting such pairs, the algorithm repeatedly selects the largest remaining radius and removes every target served by that candidate. The companion residual-chain theorem proves its integral covering optimality for every shared directed inventory at \(\gamma\ge\rho'\); the proof there includes primal and LP dual of equal cost and allows all legal tie choices.

## 2. Exact strict subthreshold counterexample family

Fix any \(0<\gamma<\rho'\). The equivalent strict scalar condition is
\[
 6\gamma^2+5\gamma-3<0
       \quad\Longleftrightarrow\quad
 \gamma^2<\frac{(1-\gamma)(1.5-\gamma)}4.
\tag{1}
\]
Choose three perpendicular unit axes \(m,n,e\). First choose \(c>\gamma\) sufficiently close to \(\gamma\), with \(c<1/2\); put
\[
                    a=\sqrt{(1-c)/2},\qquad b=\sqrt{(1+c)/2}.
\]
By the strictness of (1) we can then choose \(z>0\) such that
\[
                       z^2<3/4-\gamma/2,\qquad az>\gamma .
\tag{2}
\]
Define four unit directions
\[
   v_P=-am+bn,\quad v_B=am+bn,\qquad
   v_{S_1}=zm+\sqrt{1-z^2}\,e,\quad
   v_{S_2}=zm-\sqrt{1-z^2}\,e.
\tag{3}
\]
Their relevant dot products are
\[
 v_P^\top v_B=c,\quad
 v_B^\top v_{S_i}=az,\quad
 v_P^\top v_{S_i}=-az,\quad
 v_{S_1}^\top v_{S_2}=2z^2-1<1/2-\gamma.
\tag{4}
\]
Give the first two stations strictly decreasing inverted radii and the last two equal radii \(r_P\gg r_B\gg r_{S_1}=r_{S_2}>0\). More rigorously, pick \(r_B/r_P>0\) smaller than \(2(c-\gamma)\) and \(r_S/r_B>0\) smaller than \(2(az-\gamma)\), and shrink both if needed to make every reverse threshold greater than 1 plus \(\gamma\). Then (4) yields the exact directed table
\[
                \begin{pmatrix}
                1&1&0&0\\
                0&1&1&1\\
                0&0&1&0\\
                0&0&0&1
                \end{pmatrix}
\tag{5}
\]
in order \(P,B,S_1,S_2\), with every nonself comparison at **strictly larger** margin than \(\gamma\). The reverse large-threshold comparisons are automatically nonservice, and the equal-radius bottom pair is nonservice in both directions by (4). All self margins are \(1/2>\gamma\).

No pair of points is removed by the algorithm's dominance reduction. Indeed \(c<1/2\) gives \(\|v_P-v_B\|^2>1\); \(az<\sqrt{(1/2)(3/4)}=\sqrt{3/8}\) by (2), so \(\|v_B-v_{S_i}\|^2>2-2\sqrt{3/8}>.77\); the \(P,S_i\) pairs are farther still. The squared distance of \(S_1,S_2\) is \(4(1-z^2)>1+2\gamma>1\). Because \(\gamma<\rho'<.405\), the reduction threshold \(4\gamma^2<.6561\) is strictly below every one of these squared distances. Thus all four original stations survive every version of the dominance preprocessing. No equality tie needs to be resolved to obtain the failure.

The greedy algorithm must first select the unique largest-radius candidate \(P\), deleting \(P,B\), then select both \(S_1,S_2\), since neither serves the other. Its cost is 3, irrespective of tie order of the last two. The true optimum is exactly 2: \(P,B\) cover everything; no single candidate covers all four stations. The LP dual putting weight 1 on target \(P\) and target \(S_1\), zero on the others, is feasible because no column in (5) serves both of them. Therefore the LP optimum is also 2.

In particular the theorem's threshold is **exact for the specified greedy strategy**: for every \(\gamma<\rho'\) a failure instance exists, whereas the residual-chain theorem proves success at \(\rho'\) and above. The example does not contradict the possibility of a more sophisticated directed covering procedure being exact at lower margins, nor does it settle the optimal margin for LP integrality itself.

All conditions in the construction are strict, including the noncollapse distances. Hence the unit directions and positive radii can be approximated by rational unit directions and rational radii (e.g. rational circle parameters), giving true rational original stations with every sign unchanged and margin still at least \(\gamma\). No incipient zero radius or an infinite ratio is needed; the inequalities allow finite radii for every fixed strictly subcritical \(\gamma\).

## 3. Literal rational example close to the critical value

Use the rational circle parametrization
\[
                  (C(t),D(t))=((1-t^2)/(1+t^2),\,2t/(1+t^2)).
\]
Set \((b,a)=(C(2970426/10^7),D(2970426/10^7))\), \((z,h)=(C(3863074/10^7),D(3863074/10^7))\). In the standard coordinate axes, the four directions are
\[
          (-a,0,b),\ (a,0,b),\ (z,h,0),\ (z,-h,0),
\]
with inverted radii \((10^{12},10^6,1,1)\). Take \(\gamma=4039/10000=.4039\), very close below \(\rho'\).

The actual minimum angular margin over all ordered comparisons is the exact fraction
\[
 \frac{666873182671147670511547839}{1650921780552904658976904322}
 >.4039 .
\]
The minimum squared separation of two distinct unit directions is
\[
 \frac{931509222857033507673978322}{781647012291398657866989161}
 >4(.4039)^2 .
\]
Independent literal BigInt replay verifies all 16 ordered angular comparisons and all 16 corresponding original-space squared-distance signs, all 12 ordered nonself separation checks, and the exact table (5). Exhaustive checking of all 15 nonempty candidate subsets gives integer optimum 2; direct primal and dual constraint checks give LP optimum 2. The actual algorithm selects \(P,S_1,S_2\), cost 3.

The rational example therefore supplies a negative side certificate adjacent to the previously verified positive side example (margin greater than .405) where residual chains are harmless. This fully resolves the algorithmic threshold in the stated model while preserving the distinction from the larger A4 directed LP-integrality frontier.
