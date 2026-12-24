# 1411　同一临界分布上的实射影坐标只有两种关系

2026-12-24 UTC · 手册第 2 问 · [均匀化](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) · [条件期望分类](1410_a_markov_operator_preserving_projective_images_of_uniform_measure.md#main) · [English proof](#english)

<a id="main"></a>

## 1　有限多份坐标的联合分类

点侧资料 $\mathcal A$ 和线侧资料 $\mathcal B$ 有某个共同概率律，满足
$$
              \mathbb E[f g]\le\|f\|_{3/2}\|g\|_{3/2}                \tag{1}
$$
对所有有界非负的点侧函数 $f$ 和线侧函数 $g$ 成立。每份实关联坐标 $(X_i,Y_i)$ 中，$X_i$ 由点侧资料决定，$Y_i$ 由线侧资料决定，两边缘均无原子，且 $X_i^\top Y_i=0$ 几乎处处。

**定理。** 将有限多份这样的坐标按几乎处处由同一个射影变换对应的关系分组。每组各取一份，则得到的**各对点线坐标联合独立**，每对的分布为 1409 的射影均匀律。组内分别平衡到 $\mathbb E X_i X_i^\top=I/3$ 后，变换可取正交。

特别地，在两份均已平衡的坐标上，若 $\mathbb E\,h(X_i)k(X_j)\ne0$ 对某两个有界零均值函数成立，则两份坐标连同线侧必由同一个正交矩阵对应。允许资料中还有未记录的其他变量。

<a id="tilt"></a>

## 2　等号变换后的概率律

先将每一对用 [1409 定理 1](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) 化为旋转不变的 $\lambda_0$。固定一对 $X,Y$，沿用该篇的 $F_S,G_S,P_S$。乘密度
$$
                           F_S(X)G_S(Y)                            \tag{2}
$$
得到等价的概率律。新点侧与线侧的边缘相对于原边缘的密度分别为 $P_S(X),P_{S^{-1}}(Y)$，这里指的是**完整资料**。确实在 (1) 中对 $F_S$ 作任意有界点侧方向的双向变分，因其有正下界，等号迫使
$$
               \mathbb E[G_S(Y)\mid\mathcal A]=F_S(X)^{1/2}.
$$
线侧同理。将 $fF_S,gG_S$ 代入 (1) 即得新概率律仍满足 (1)。

还得到给定全部点侧资料后，$Y$ 仍均匀分布在 $X^\perp$ 上。因为上式与原均匀关联律的条件平均相同，而 $G_S$ 的线性张成在连续函数中稠密。后者只需在单位阵处对二次型倒数展开、极化，再用球面偶多项式稠密性。取可数稠密测试集可统一零测例外。另一方向也一样。

## 3　先比较两个点方向

考虑另一对 $X',Y'$。新律下它仍是无原子的关联律，所以由 1409，$X'$ 的新密度是某个 $P_T$。这就给出
$$
                 \mathbb E[P_S(X)\mid X']=P_T(X').
$$
交换两份坐标同样成立。[1410](1410_a_markov_operator_preserving_projective_images_of_uniform_measure.md#main) 给出正交对应或点方向独立。

若 $X'=[OX]$，给定全部线侧资料后，$X,X'$ 分别在 $Y^\perp,Y'^\perp$ 上均匀。故 $Y'=[OY]$。若 $X,X'$ 独立，则 (2) 不改变 $X'$ 的边缘，1409 进一步说明它不改变 $(X',Y')$ 的联合律。

<a id="joint"></a>

## 4　从逐对到任意联合分布

各组固定一份平衡代表。依次在任意不同的代表上作 (2)。每一步所用代表在该步之前仍为 $\lambda_0$。其余未用代表的联合关系中不会新出现几乎处处的正交对应，因为每次换律都等价于原律。故由第 3 节，每个未用代表的单份关联律始终不变。归纳得到
$$
                    \mathbb E\prod_i F_{S_i}(X_i)G_{S_i}(Y_i)=1      \tag{3}
$$
对任意一组正定矩阵成立。

作最后的测度辨认。对每个 $i$ 用 1409 第 3 节的集中核，将中心独立转到 $U_i(e_1,e_3)$。固定一个关联 $(x,y)$，用核在此关联的取值乘旋转群的 Haar 概率，得到 $U_i$ 上的概率律。其转动中心趋于 $(x,y)$。这是因为 $U_i^{-1}(x,y)$ 在该概率律下具有以 $(e_1,e_3)$ 为中心的集中核分布，且旋转保持距离。对任意连续的多关联测试函数，在 (3) 两端乘它在各转动中心上的值，再对独立旋转积分。右边给出它在乘积均匀律下的积分，左边由上述集中性和有界收敛给出它在实际联合律下的积分。两律相同。最后撤回各自的平衡换图即得定理。$\square$

该结论区分任意**固定**份数的坐标。它并未给出有限表上可区分实现的总数，更没有用弱收敛替代原表中小到某个尺度的行列式估计。

<a id="english"></a>

## English proof

Suppose a joint law of point and line data satisfies (1). Every real projective flag coordinate uses one direction from each side, with nonatomic marginals and orthogonality almost surely. For finitely many such coordinates group the ones related almost surely by a fixed projectivity. One representative per group gives jointly independent flags, each projectively uniform. Within a group, balancing reduces the correspondence to an orthogonal map.

Balance each flag by Note 1409. Multiplying the law by $F_S(X)G_S(Y)$ for one flag gives an equivalent probability. Its full marginal densities are $P_S(X)$ and $P_{S^{-1}}(Y)$ by differentiating (1) at the positive equality pair. Applying (1) to $fF_S,gG_S$ gives (1) under the new law. Also the conditional expectation of $G_S(Y)$ given all point data is $F_S(X)^{1/2}$. Reciprocal quadratics span a dense space by Taylor expansion and polarization. Consequently the conditional line is uniform on the pencil even given all point data. The reverse also holds.

For another flag the new point marginal must again be of the form (1) of Note 1410, by Note 1409. Reversing the two flags gives the hypothesis on both conditional operators. Thus the points are independent or orthogonally identical. In the latter case the uniform conditional point laws given full line data force the same correspondence on the lines. In the former case the second point marginal stays uniform after the first tilt, so the entire second flag stays uniform.

Apply the tilts successively to distinct representatives. Every unused flag retains its single uniform law, since an almost sure identification between unused flags cannot arise under an equivalent measure. This gives (3). Independently rotate a concentrating kernel for each factor as in Note 1409. For a fixed observed flag, weighting Haar rotations by the value of the rotated kernel at that flag makes the rotated center converge to the observed flag. Indeed the inverse-rotated observation has the original concentrating distribution. Multiply (3) by a continuous test of the rotated centers and average over all rotations. In the limit the actual law and the product law have the same integral for this test. This proves joint independence. No count of finite realizations follows from fixed-order convergence alone.
