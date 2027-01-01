# Four division algebras and actual ordinary-ball projective-plane contact geometry

## Main theorem
For A=R,C,H,O with real dimension a=1,2,4,8 define a fixed analytic support S in ordinary Euclidean R^{1+3a}, intrinsically of real dimension 2a. It is nonplanar and nonspherical. Its entire generalized supporting sphere/plane incidence admits the following exact elementary description.

* Every nonvertical affine line y=m x+b in A² maps to the full contact locus of one bounded ordinary Euclidean supporting sphere. Its physical image is a punctured round a-sphere; the rest of S lies strictly outside the supporting sphere.
* Every vertical line x=x_0 maps to the full contact locus of a generalized supporting plane; its physical image is an affine a-plane. All other chart points lie strictly outside the corresponding halfspace.
* Every supporting ordinary sphere with at least two chart contacts is uniquely one of the line-spheres above. Every supporting plane with any chart contact is uniquely, up to positive coefficient scaling, one of the vertical-line planes. Thus every pair of distinct sites on S shares exactly one generalized supporting sphere or plane, with the contact locus the corresponding affine line.

Consequently on every finite generic stock in S, all pairs (and singletons) are strict ordinary bounded ball traces. Conversely for any ambient stock sequence with weak probability limit absolutely continuous on S, each fixed r≥3 has o(n^r) distinct exact r-traces. This yields an exact 1-to-0 macroscopic phase on all four dimensions (intrinsic, ambient)=(2,4),(4,7),(8,13),(16,25), including the genuinely nonassociative octonionic case in standard rational Euclidean coordinates. It realizes the numerical equality cases of the conditional Hartshorne–Zak ambient-dimension bound. The complex Cayley-plane identification is not needed in, and is not claimed by, this packet. No unrestricted H(16,3) claim is made.

## 1. The only algebraic identities required
Use the standard Euclidean norm on the real unital normed algebras, with conjugation bar(u)=2 Re(u)−u and conjugation reversing products. Norm multiplicativity is all that is needed for the relevant inverse and adjoint identities, so no reassociation of a product of three octonions is made.

Here is a direct verification of those prerequisites in O. Write O=H⊕H with
  (a,b)(c,d)=(a c−bar(d)b, d a+b bar(c)),
  bar((a,b))=(bar(a),−b),   |(a,b)|²=|a|²+|b|².
Substitution proves conjugation reverses products. Expand the squared norm of the product using the associative quaternion norm. The cross terms are −2 Re(a c bar(b) d) and +2 Re(d a c bar(b)); they cancel by cyclicity of the real quaternion trace. The remaining terms give (|a|²+|b|²)(|c|²+|d|²). The real/complex/quaternion subalgebras satisfy the same properties.

For any norm-composition algebra above, left/right multiplication operators L_u,R_u are real linear and obey L_u^T L_u=R_u^T R_u=|u|²I by polarizing the norm. Applying this identity to u+t with real t and comparing the linear coefficients yields L_u^T=L_bar(u) and R_u^T=R_bar(u). For u≠0 these operators are invertible (scaled orthogonal). Hence
  <u v,w>=<v,bar(u)w>=<u,w bar(v)>,
  (w bar(u))u=|u|²w,   u(bar(u)w)=|u|²w.
The analogous two inverse identities with reversed bar(u),u order follow as well. Conjugation is a Euclidean isometry. These identities, proved without assuming associativity of O, justify each multiplication step below.

## 2. Standard rational Euclidean chart
Set D=1+|x|² and
  X(x,y)=(s,p,q,r)=(1/D−1/2, bar(x)/D, bar(y)/D, x bar(y)/D).
The first coordinate is real, the remaining three are identified with R^a by an orthonormal standard real basis. The metric in this section is literally the standard Euclidean one, with no hidden tensor weights. The map is rational in real coordinates (D>0). It is an analytic embedding: s+1/2 determines D, p and q recover x and y; the inverse is analytic on the image.

By direct norm composition,
  s²+|p|²=1/4,      ||X||²=1/4+|y|²/D.       (1)
The homogeneous norm lift multiplied by D is
  (D,(1−|x|²)/2,bar(x),bar(y),x bar(y),D/4+|y|²).
It is an invertible real linear coordinate change of
  M(x,y)=(1,x,y,|x|²,|y|²,x bar(y)).          (2)
No nonzero linear functional vanishes on (2): set x=0 and y=0 to isolate the constant, linear and norm-square coefficients, then set y=1 to isolate all cross-block coefficients. In particular no sphere or plane contains the support. Because the analytic chart is nondegenerate in both the affine and homogeneous norm-lift coordinates, affine and sphere-general-position full-size minors are generically nonzero for distinct finite samples (successively select points outside a proper affine span). These nonzero analytic/rational conditions have measure-zero bad sets and admit rational points densely.

## 3. One physical supporting sphere for each affine line
Use slope m∈A and intercept b∈A, both arbitrary and **ordered as y=m x+b**. Set
  C=((|m|²−|b|²)/2, −bar(b)m, bar(b), bar(m)),
  R²=(1+|m|²+|b|²)²/4.
Then for every x,y the exact ordinary Euclidean squared-power identity is
  ||X(x,y)−C||²−R² = |y−m x−b|²/D.       (3)

Proof: let h=|m|²+|b|². Squared center norm is h²/4+h, by multiplicative norm. Subtract R² and use (1); this contributes |y|²/D+h/2. The scalar cross term is −(|m|²−|b|²)(1/D−1/2), so after multiplying by D the combined slope/intercept squares are |m|²|x|²+|b|². The p cross term is +2<bar(x),bar(b)m>/D=2<m x,b>/D by the adjoint and conjugation identities of §1. The q cross term is −2<y,b>/D; the r cross term is −2<x bar(y),bar(m)>/D=−2<y,m x>/D because <x bar(y),bar(m)>=<bar(y),bar(x)bar(m)>=<y,m x>. These are precisely the terms of |y−m x−b|²/D. This proves (3) using only the explicitly bracketed products, including for O.

R²>0, and the supporting sphere has full contact exactly the graph y=m x+b; every other point is strictly outside.

If two distinct labels have x_1≠x_2, the unique slope solving both is
  m=((y_2−y_1) bar(x_2−x_1))/|x_2−x_1|²,
  b=y_1−m x_1.
The right inverse identity of §1 proves the slope equation and uniqueness (right multiplication by nonzero x_2−x_1 is invertible). For any finite generic stock all x_i are distinct and no third label lies on its pair line. These conditions are complements of finitely many proper real polynomial zero sets after clearing denominators; each individual triple condition is nontrivial (e.g. x=0,1,2 and y=0,0,1). Thus any given pair has all other labels strictly outside its sphere. Inflate R² by half the minimum positive power at outsiders, or any positive amount if no outsider: this yields a strict bounded ordinary-ball trace of exactly that pair. For rational stock coordinates the slope, center and inflated squared radius are rational in the stated standard physical metric. Singletons use small balls. This proves all-pair density one for generic finite stocks; generic rational stocks approximating any continuous chart probability density on a compact box exist by small rational perturbations.

## 4. The full round contact locus
On y=m x+b, conjugation and the left inverse identity give
  bar(y)=bar(x)bar(m)+bar(b),
  x bar(y)=|x|²bar(m)+x bar(b).
Thus on that affine graph the physical map is
  X=(s,p, p bar(m)+(s+1/2)bar(b),
                 bar(p)bar(b)+(1/2−s)bar(m)).
The pair (s,p) runs exactly over the radius-1/2 sphere in R^{a+1}, minus the one point (−1/2,0), by ordinary stereographic coordinates. Indeed s>-1/2, D=1/(s+1/2), and x=D bar(p); the constraint s²+|p|²=1/4 gives 1+|x|²=D.

The affine map on this (a+1)-space is a similarity with squared scale 1+|m|²+|b|². For a tangent difference (u,v), its squared norm is
  u²+|v|²+|v bar(m)+u bar(b)|²+|bar(v)bar(b)−u bar(m)|².
The two cross terms cancel: <v bar(m),bar(b)>=<v,bar(b)m> and <bar(v)bar(b),bar(m)>=<bar(v),bar(m)b>=<v,bar(b)m>. Hence the sum equals (1+|m|²+|b|²)(u²+|v|²). The contact image is therefore a punctured **round** a-sphere in an affine (a+1)-plane, of radius sqrt(1+|m|²+|b|²)/2, centered at (0,0,bar(b)/2,bar(m)/2). Its one missing endpoint is (−1/2,0,0,bar(m)), outside the chart. This is stronger than merely counting all generic pairs.

## 5. Rigidity: every supporting sphere or plane with multiple contacts
An ordinary bounded supporting sphere means a sphere with nonnegative power on all of S. Write its arbitrary center C=(c,c_p,c_q,c_r), radius R>0; set
  k=||C||²−R²+1/4,  m=bar(c_r),  b=bar(c_q),
  L=c_p+bar(b)m,  A=k+c−|m|²,  E=k−c−|b|².
For any such sphere, direct expansion and completion of the y-square using §1 yields
  D (||X−C||²−R²)=|y−m x−b|² + A|x|²−2<bar(x),L>+E.     (4)
For clarity, before completing the square the y terms are |y|²−2<y,m x+b>, and x terms are (k+c)|x|²−2<bar(x),c_p>+(k−c). Subtracting |m x+b|² produces the displayed residual. This establishes (4) independently of the special center above.

The sphere supports iff the scalar quadratic residual in x is globally nonnegative, because y is unrestricted and can equal m x+b. A globally nonnegative quadratic of the form A|x|²−2<bar(x),L>+E either has no zero, exactly one zero (A>0 and zero minimum), or is identically zero. Negative A or A=0 with nonzero L is impossible. Consequently two contacts require the residual to be identically zero and y=m x+b. The equalities A=E=0,L=0 force the center and radius of §3 uniquely (solve k+c=|m|², k−c=|b|² for k,c). If it touches only one point, no uniqueness is claimed.

For a nonzero generalized supporting plane f(X)=c+αs+<p,P>+<q,Q>+<r,W>, the product D f has no y² term and its y-linear coefficient is bar(Q)+bar(W)x by §1. Nonnegativity for all y forces Q=W=0, first from x=0 and then from x=1. The remaining function of x is
  (c−α/2)|x|²+<bar(x),P>+(c+α/2).
If it vanishes anywhere, the same nonnegative residual argument gives a positive scalar times |x−x_0|² for a unique finite x_0. The identically-zero case would make f=0 identically in the ambient affine space by §2 and is excluded. Conversely this residual is representable by the displayed coefficients, giving exactly one supporting plane up to positive scale, with contact x=x_0. Its image is an affine a-plane since s,p,D fixed and (q,r) are a real-linear injective function of freely variable y.

Combining §3–5, any pair with x distinct has exactly one supporting ordinary sphere and no supporting plane; pair with same x but distinct y has exactly one supporting plane and no ordinary sphere. This describes all generalized supporting pair contacts on the whole unbounded chart. A finite generic stock has only nonvertical pairs, so no generalized-plane degeneracy is used in its actual ordinary ball witnesses.

## 6. The upper sparse phase
Apply the ordinary-trace analytic tangent principle in the published T14320 packet, §2: existence of one r-tuple whose homogeneous lift tangent spans fill the complete ambient linear space forces every area-AC weak limiting measure on this analytic chart to have o(n^r) distinct exact r-traces. We can check this directly for r=3 using (2), without any complex Cayley or Jordan theorem.

At (0,0), the radial vector and x,y derivatives span the constant and both linear blocks. At (1,0), the real x derivative adds the |x|² coordinate modulo those, and the full y derivatives add the entire cross block x bar(y) (derivative is bar(δy)). At (0,1), the real y derivative adds |y|². These blocks span dimension 3+3a=d+2, exactly. Adding arbitrary extra sites gives the same full-span test for every fixed r≥3. Thus any ambient finite-stock sequence weakly converging to a probability absolutely continuous on the chart S has vanishing normalized exact triple and higher trace count; the small finite stocks are not required to lie on S. Combined with §3 for chart stocks, the claimed macroscopic density phase is sharp.

## 7. Independent controls and limitations
control.py works with explicit Cayley–Dickson integer multiplication, including direct rational standard squared-distance calculations independent of the cleared-denominator power identity, all pair slopes, all exact strict inflation values, affine and homogeneous rank checks modulo two primes, joint tangent rank at the three stated sites, and the round contact similarity Gram equality at each witness. Arbitrary centers are independently checked against the completed square identity (4). The fixed raw bank contains integer x,y, numerator slope/intercept, denominator and strict radius-inflation value for each pair. No complex Jordan calculation is used. Reassemble the raw parts in manifest order and run python3 control.py verify < raw.json; the default mode additionally regenerates the raw data with the deterministic seeds.

The first three associative constructions also arise in the published T14325 packet with m=3 as instances of the higher rank-one projector phase. The above is independent and genuinely extends to O. The number 16/25 in the theorem is a proven real dimension equality compatible with the fourth Severi case; identifying the complex Zariski closure with the homogeneous Cayley plane requires a separate algebraic argument, and no nonassociative matrix multiplication is assumed here.