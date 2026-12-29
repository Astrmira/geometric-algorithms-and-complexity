# 2010　从一份读数锥得到同时控制全部测试的微分约束

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两种选锥](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) · [对数微分读数](2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　把向量的表示固定为等式

令 $\Lambda$ 为未知的公共实参数，$z=z(\Lambda)\in\mathbb R^D$ 为已知的定次单项式列，含一。考察任意一组线性形式 $T$。假设在实际点可以选预先列出的 $u_i\in\mathbb R^D$，满足
$$
     z=\sum_{i=1}^a \alpha_i u_i,\qquad
        \alpha_i>0,\qquad
               |Tz|=\sum_{i=1}^a\alpha_i|Tu_i|                    \tag{1}
$$
对组内所有 $T$ 同时成立。线性形式的系数可以依赖标号，但对 $\Lambda$ 微分时固定。

**引理。** 可以用至多 $2D$ 个关于 $\Lambda$ 的预选多项式 $\Phi_i$ 施加约束
$$
                   |d\Phi_i(X)|\le |\Phi_i|                         \tag{2}
$$
使所有满足约束的变化 $X$ 都有 $|d(Tz)(X)|\le |Tz|$，包括 $Tz=0$ 时。每个 $\Phi_i$ 是单项式列的线性组合。可以对给定方案先列出它们，无须知道真实正系数。方案只用至多 $D$ 个生成元的下标。

**证明。** 在 (1) 中删到所用的 $u_i$ 线性无关。若有相关，按一条线性关系改变正系数，到其中至少一个首次为零，其他仍非负。任意给定 $T$ 在这些向量上的值没有严格反号，故删减保持第二个等式。给保留列选一组可逆行子式，用对应的 $z$ 分量求得 $a\le D$ 个线性组合 $\alpha_i(\Lambda)$。它们在实际处取原来的正数。将这些函数及
$$
                    z-\sum_i\alpha_i(\Lambda)u_i
$$
的各坐标一起列为 $\Phi_i$。后者在实际处为零，(2) 迫使它们的微分也是零。因此 $dz(X)=\sum_i d\alpha_i(X)u_i$，用三角不等式和 (1) 即得。$\square$

<a id="two"></a>

## 2　两端的测试可以放在同一个变化体内

在 [1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#main) 的有限工作表上，给定两类测试，均为 $\Lambda$ 上的多项式，单项次数和 $\Lambda$ 的维数固定。

* 第一类的系数只依赖一份 $t$ 维投影，依赖是有界次多项式。每项检验可用不同的多项式模板，只须模板总表已预选。
* 第二类可以逐标号任取系数，只用 $\Lambda$ 中 $c$ 个给定参数。还允许先作预选的定次代入，即使用的单项式列来自 $c$ 个多项式函数的值。

任意给定的有限张这样的测试表可以一起处理。单张表内的测试数量只影响后选的分辨率。下面对两类各一张叙述。

**定理。** 给定 $p>\max(t,c)$ 和小常数 $\eta,\xi>0$。可预选子表与门槛，$R_j\le R/2,\ \sum R_j^p\le\xi R^p$。若目标没有子表达标，则可以选一份定长的预选多项式表 $\Phi$，使除去至多 $\eta K$ 个目标标号后，两类中所有相关测试 $T(\Lambda)$ 都满足
$$
          |d T(X)|\le |T|\qquad
        \left(X\in\mathcal K=\{X:|d\Phi_i(X)|\le|\Phi_i|,\ \forall i\}\right).
                                                                         \tag{3}
$$
$\Phi$ 的长度和各项次数不依赖 $\eta,\xi$、分辨率或原来单张表内的测试数量。可以附加 $\Lambda$ 各个坐标函数，保证 $\mathcal K$ 有界。若有更多固定批次的此类条件，可取所有表的并。也可在下一批检验中使用前一批已经预列的离散选择。

**证明。** 对第一类用 [1976 第 3 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common)，在全部投影代表和测试定义的同号锥上选取生成元。对实际选择，投影检验除去少量例外后，在保留标号上仍有 (1)。对第二类按 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones)，用 $c$ 个参数的单项式列，单锥的冲突表直接去掉。代入多项式后对原 $\Lambda$ 求导仍适用第 1 节。两份方案分别用引理，取并得 (3)。投影门槛和锥门槛先选到使两次剔除各损失至多 $\eta K/2$，再增大各自的分辨率。费用分别有严格余量 $p-t,p-c$，可以满足所给的 $\xi$。两份方案作笛卡尔积只增加预选表的数量。$\square$

<a id="test"></a>

## 3　反过来检验某个目标读数

设 $\ell_1,\ldots,\ell_b$ 是已知的有理函数，允许用前几轮选定的预选方案，均在实际 $\Lambda$ 处有定义。令
$$
              \mathcal K'=\mathcal K\cap\bigcap_j\ker d\ell_j .
$$
对各个标号可指定一份 $Z_x(\Lambda)$，为关于 $\Lambda$ 的有界复杂度已知有理式。若在所用标号上
$$
                 Z_x\ne0,\qquad
              \max_{X\in\mathcal K'}|dZ_x(X)|\le L|Z_x|              \tag{4}
$$
其中 $L$ 固定，则以任意新增指数 $p>b$ 可读 $|Z_x|$，至固定倍数及有界个共同正单位。$\ell_j$ 无须是坐标，数目才进入预算。

确实，把 $\ell_j(\Lambda)$ 的实际值 $\theta_j$ 作为公共参数，在 [2009](2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) 中使用 $\Phi_i$ 及实际等式 $\ell_j-\theta_j=0$。由该篇式 (3) 及 (4)，各 $|Z_x|$ 可用 $|\Phi_i|$ 的有界有理次幂，乘以关于标号和 $\theta$ 的多项式系数比的根来估计。每个非零 $|\Phi_i|$ 自身只是一份未知的共同正单位。按 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 选锥即得。只要所用公式的复杂度有界，不要求 $\ell_j$ 共同确定 $\Lambda$。

若多批检验固定，可同时列出一定数量的这类读法。未能用任一读法的标号，对每一批所选的 $\ell_j$ 都有一个在相应 $\mathcal K'$ 中使 $|dZ_x(X)|>L|Z_x|$ 的方向。下标、方向可以随标号变化，体 $\mathcal K$ 则在所有保留标号上相同。

---

<a id="english"></a>

## One reading cone gives differential constraints for all its tests

Let $z(\Lambda)\in\mathbb R^D$ be a bounded-degree monomial column containing one. Suppose at the actual common parameters we have (1) with preselected generators $u_i$, simultaneously for all the linear tests $T$ of interest. The test coefficients can depend on labels and are held fixed under differentiation.

**Lemma.** At most $2D$ preselected linear combinations $\Phi_i$ of the monomials suffice so that (2) implies $|d(Tz)(X)|\le|Tz|$ for every test, including zeros. No actual positive coefficients need to be supplied.

**Proof.** Reduce to linearly independent used generators by moving the positive coefficients along a dependence until a first zero. No strict opposite signs occur at any test, so the remaining representation still satisfies (1). On a nonsingular set of rows solve for the coefficients as linear functions $\alpha_i(\Lambda)$ of the corresponding entries of $z$. List these and all coordinates of $z-\sum_i\alpha_i(\Lambda)u_i$. The latter vanish and hence their differentials vanish on (2). Now $dz(X)=\sum_i d\alpha_i(X)u_i$ and the triangle inequality with (1) proves the assertion. $\square$

**Two batches.** In the setting of Note 1976 take one list of polynomial tests in $\Lambda$ with coefficients depending polynomially on a $t$-dimensional projection and another with arbitrary label coefficients using only $c$ parameters. The latter can be formed by polynomial substitution of $c$ fixed functions of $\Lambda$. Individual degrees and dimensions are bounded. For $p>\max(t,c)$ and any $\eta,\xi>0$, preselect sublists with $R_j\le R/2$ and $\sum R_j^p\le\xi R^p$. Unless a subthreshold is met, outside $\eta K$ target labels one preselected list $\Phi$ ensures (3) for all tests simultaneously. Its length and degrees are independent of the two tolerances, resolutions and the original list lengths. Add the coordinates of $\Lambda$ to ensure boundedness.

Indeed for the first batch use the common sign cone at projection representatives from Note 1976, Section 3, transferring the sign property outside the projection exceptions. For the second use the parameter cones of its Section 4 and discard the actual conflict list. Substitution preserves the differential implication by the chain rule. Use the lemma twice and take the union. Choose threshold constants for losses at most $\eta K/2$ each, then resolutions sufficiently large by the strict exponent slack. Combining discrete choices multiplies only the number of preselected schemes. Boundedly many successive batches may use earlier discrete choices. $\square$

**Reading a new value.** Take $b$ preselected rational functions $\ell_j$ defined at the actual parameters. In the intersection $\mathcal K'$ with their differential kernels suppose a label-dependent known rational function $Z_x(\Lambda)$ satisfies (4) with a fixed $L$. Supply $\theta_j=\ell_j(\Lambda)$ as common parameters. Apply Note 2009 to $\Phi_i$ and the exact equalities $\ell_j-\theta_j=0$. Each nonzero $|\Phi_i|$ is itself a common unit. The remaining polynomial coefficient ratios involve only the label and $\theta$, and can be read by Note 1976 at additional exponent $p>b$. For any fixed collection of such reading attempts, at a label missed by all of them each corresponding kernel intersection admits a variation with $|dZ_x(X)|>L|Z_x|$. The variation may depend on the label and the choice, while the initial body $\mathcal K$ is common.
