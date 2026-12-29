# C5 higher-threshold finite and joint refinements

The main deletion-dual h-polynomial theorem uses affine GP convex positions in R^4; the physical lift transfers the upper counts to all 3D balls and axis-aligned planar ellipses. The following are two exact consequences.

## Joint count at thresholds 3,4,5

For n>=14, put e=s2,R=binom(n,2)-e, W=s3-2e+2n, and X_j=sum_{missing pairs A}g_{A,j}. Prior exact four-cap identity:
s4=3e-5n+sum_A[2u_A-binom(u_A,2)+m2(A)], where u_A counts essential singleton deletions and m2(A) counts inclusion-minimal pair deletions. The simplicial dual K_A has dimension D=n-6, f=D+4-u vertices and binom(f,2)-m2 edges. Its h-polynomial gives g1=3-u and g2=binom(4-u,2)-m2, by expanding degree two. Since W=sum_A u_A, these imply

  X1 = 3R-W = 3binom(n,2)-e-s3-2n;
  X2 = 6binom(n,2)-e-7n-s3-s4.

The second identity uses 2u-binom(u,2)+binom(4-u,2)=6-u. Substitute the identities into the k=5 oriented-plane plus 2-simplicial lower-bound inequality:

   3s5 <= 20 binom(n,2)-51n+10-X4-2X3+2X2+X1.

Because n>=14, D>=8 and g3,g4 are nonnegative by the g-theorem. Dropping them yields the new joint budget

   3s5 + 3s3 + 2s4 <= 35 binom(n,2)-3e-67n+10.       (J1)

This is for one common stock. Its leading right coefficient is 35/2 n². It improves merely adding the separate counts; it does not assert simultaneous tightness. With the preceding independent-set/Gamma method, the associated normalized maximum physical omissions h3,h4,h5 satisfy

   3 Gamma(5/4)^4/(5h5^4) + 3 Gamma(3/2)^2/(3h3²)
        + 2 Gamma(4/3)^3/(4h4³) <= 35/2

for any fixed finite positive simultaneous subsequential limits, with infinite h_j terms dropped. All signs and GP can be preserved by one small perturbation for the entire finite trace union.

The control reads the exact 17-stock main replay and checks (J1), the two X identities, and the preceding sharper expression before dropping X3,X4 on every admissible stock. The stock-level output includes signed counts, not a claim they are all actual ball traces.

## Finite window 45<=n<=95, k in {5,6,8}

The monograph explicitly lists this window for comparing ellipse and ball families. The present argument improves the generic upper bound for both families jointly, not a separation between them. From the strongest single-k bound with R<=binom(n,2)-4n+10 define

 M(n,k)=floor([10(k-1)binom(n,2)-(5k²-5k+2)n
             +(k-2)(3k-5)(binom(n,2)-4n+10)+20]/6).

Then n-H(n,k)>=ceil(n I_q(ceil(kM/n))) where q=k-1 and I_q(m)=integral_0^1(1-t^q)^m dt. This holds for unrestricted balls/axis-aligned ellipses and thus for the corresponding restricted classes. For integer m>=0 the integration-by-parts/product formula is

    I_q(m)=prod_{j=1}^m (qj)/(qj+1).

The replay uses rigorous integer intervals at scale 10^30. If L/D<=I_q(j-1)<=U/D, multiply by qj/(qj+1) and use floor for the new L and ceiling for U. Starting L=U=D gives a certified interval for every m. Multiplying by integer n and applying ceil to both endpoints gives the exact integer result whenever they agree; the checker asserts agreement for every tested pair. It compares the same random-priority bound using the prior generic cap upper bound 2(k+2)^2 n², with m=k·2(k+2)^2 n. No claim is made that the latter was the strongest of all old finite estimates. All 153 (n,k) pairs improve the same-method prior bound by 4 to 8 labels.

Representative certified upper bounds on H:
  n=45: k5 <=37, k6 <=35, k8 <=32.
  n=60: k5 <=51, k6 <=48, k8 <=43.
  n=75: k5 <=64, k6 <=61, k8 <=55.
  n=95: k5 <=82, k6 <=78, k8 <=71.

There is no lower-bound construction or exact optimality asserted here. The unresolved finite family-by-family comparison remains open.