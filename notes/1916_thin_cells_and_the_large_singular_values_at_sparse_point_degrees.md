# 1916　沿斜率切细长格，控制稀疏点度下的大奇异值

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [原六次矩](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) · [末端压缩](1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) · [有限核验](../experiments/handbook_20261223/thin_cells_terminal_projections_and_path_information.py) · [English proof](#english)

<a id="main"></a>

## 1　从六次矩中分出小特征值

取 $\mathbb F=\mathbb R$ 或 $\mathbb C$，$e=\dim_{\mathbb R}\mathbb F$，$m\ge2$，$u=m^{-1/e}$。简单二部图的点 $(x,y)$、行 $(s,b)$ 坐标模有固定上界。在旗集 $E$ 上要求

* $|y-sx-b|\le u^2$；
* 同点的 $s$、同行的 $x$ 在每个半径 $u$ 的球中各至多有 $g$ 项；
* 不同点标号至多有 $D$ 条共同邻行。

允许标号有相同坐标，$D,g\ge1$。以行为第一下标、点为第二下标取复矩阵 $T$，支撑在 $E$，条目模至多 $1/m$。记 $z_k$ 为 $TT^*$ 第 $k$ 大特征值，缺项补零。设每点至多有 $C_0gma$ 条邻行，$1/m\le a\le1$。记
$$
            L_a=1+\ln(1/a),\qquad H=g^4D\,|E|/m^4 .
$$

**定理。** 常数只依赖坐标上界及 $C_0$。有
$$
   \boxed{\quad z_k\le Cg^2/m+
        C\left(\frac{g^3 D\, |E|\,aL_a^2}{m^4 k}\right)^{1/3},
       \qquad z_k\le C(H/k)^{1/3} .\quad}                         \tag{1}
$$
第二个估计无需点度的额外条件。特别地，
$$
                 \sum_k \sigma_k(T)^6\le C H\log(2m).             \tag{2}
$$
若全部旗取权 $1/m$，长度六的闭游走数（从点出发，允许回退）至多 $C g^4 D |E|m^2\log(2m)$。相对 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main)，带宽要求从 $u$ 收紧到 $u^2$，对数从三次减到一次。弱网的早段满足更强的精度。第一式中的 $1/m$ 尺度须单列，只有较大的特征值才得到点度比例的收益。

<a id="plates"></a>

## 2　两条横截线只共用常数个细长格

固定 $1/m\le\lambda\le a$。将证
$$
 TT^*=U+V,\qquad \|U\|_{\rm op}\le Cg^2\lambda,\qquad
       \|V\|_{\rm HS}^2\le
                 C\frac{gD\, |E|}{m^4}\frac{aL_a^2}{\lambda}.        \tag{3}
$$
在 $\mathbb R^e$ 将容纳全部斜率的固定立方体二进等分，至末层边长 $\delta_0$ 满足 $\lambda\le\delta_0^e<2^e\lambda$。格子按半开约定分配标号，闭包相交称相邻，允许相同。每个有序行对取两格首次不相邻的那层，其余放在末层近邻项。每层用完整的有序格对 $(I,J)$，一格只配常数个格。末层近邻项每块都是 $T_I T_J^*$，下标表示行限制。由行长至多 $Cgm$、同点每格至多 $Cgm\lambda$ 条邻行，$\|T_I\|_{\rm op}\le Cg\sqrt\lambda$。近邻项整体的算子范数至多 $Cg^2\lambda$。

其余各层写 $\delta$ 为格边长，$\theta=\delta^e$，$\mu=\min(\theta,a)$。令
$$
    \lambda_\theta=\frac{\lambda}{L_a}\sqrt{\mu/a},\qquad
             R=\frac{\mu}{m\lambda_\theta},\qquad r=R^{1/e}.          \tag{4}
$$
有 $\mu/m\le\lambda_\theta\le\mu$，由 $a L_a\le1$ 及 $\mu\ge\lambda$ 即得。故 $u\le r\le1$。对每一对 $(I,J)$ 另选 $s_0$，使两格内斜率离它都至多 $C\delta$，跨格两斜率相距至少 $\delta$。按
$$
                         (x,\, y-s_0 x)
$$
在两个因子分别用边长 $r,\delta r$ 的立方格，称乘积格为 $A$。对每条行 $i$，每遇有邻点的格作一个副本 $(A,i)$。

1. 每行至多有 $C/R$ 个副本。沿一个横格的纵向变化加上误差为 $O(\delta r)$，因为 $u^2\le\delta r$。
2. 每个副本包含至多 $CgmR$ 面旗，由横格内的间距条件即得。
3. 跨格的两条行至多共用常数个乘积格。若都到达同一格，两行的仿射函数在该横格任一点处相差 $O(\delta r)$。两斜率之差的模至少为 $\delta$，故横格在交点横坐标的 $O(r)$ 邻域内。每个这样的横格只遇常数个纵格。

第三条使合回副本时能保留式 (4) 中的 $\mu$。若直接使用边长 $r$ 的正方格，只能保证 $O(1/\theta)$ 个共同格。

<a id="spectrum"></a>

## 3　在每对斜率格内截断

在本格对内令 $K_I$ 以 $(A,i)$ 为行，以点为列，对应的旗权取 $T$ 的条目除以 $\sqrt R$。用 $A_I$ 以系数 $\sqrt R$ 合回每一行的副本，则 $T_I=A_I K_I$，$\|A_I\|_{\rm op}\le C$。$J$ 同理。记 $E_I$ 为落在 $I$ 中的旗。$K_I^*K_I$ 的对角元至多 $Cg\mu/(mR)=Cg\lambda_\theta$。非对角部分 $F_I$ 满足
$$
                     \|F_I\|_{\rm HS}^2\le
                         C Dg\, |E_I|/(m^3 R).                      \tag{5}
$$
每面旗至多配 $CgmR$ 个同副本的邻点，每一乘积模至多 $1/(m^2R)$，相异两点至多同在 $D$ 个副本，用 Cauchy 即得。

由奇异值乘积界（分别截去两个因子的前 $j-1$ 项）及算术几何平均，
$$
  \sigma_{2j-1}(K_I K_J^*)\le \sigma_j(K_I)\sigma_j(K_J)
          \le Cg\lambda_\theta+
                  \tfrac12(\sigma_j(F_I)+\sigma_j(F_J)).
$$
将奇异值截到 $Cg\lambda_\theta$，余项 $W$ 的 Hilbert–Schmidt 范数平方至多 $C Dg (|E_I|+|E_J|)/(m^3R)$。原乘积按点格 $A$ 分块对角，可在各块内截断，故余项也只在同点格间有条目。合回时小项算子范数为 $O(g\lambda_\theta)$。每对原行只有常数个共同点格，逐项 Cauchy 给出
$$
    \|A_I W A_J^*\|_{\rm HS}^2\le C R^2\|W\|_{\rm HS}^2
           \le C\frac{Dg(|E_I|+|E_J|)}{m^4}\frac{\mu}{\lambda_\theta}.
$$

每层小项用块的有界邻接求算子范数，再对层求和。余项在原行对上支撑互不相交，可直接相加平方范数。因
$$
       \sum_\theta \sqrt\mu\le C\sqrt a\,L_a,\qquad
       \sum_\theta\lambda_\theta\le C\lambda,\qquad
       \sum_\theta\mu/\lambda_\theta\le C aL_a^2/\lambda ,
$$
得到 (3)。

## 4　从分解到有序特征值

由行列和，$z_1\le Cg^2a$。当 $z_k>C_1g^2/m$ 时，取 $\lambda=z_k/(C_1g^2)$，$C_1$ 充分大，满足 (3) 的范围，且 $\|U\|_{\rm op}\le z_k/2$。所以 $k z_k^2/4\le\|V\|_{\rm HS}^2$，代入得 (1) 首式。取 $a=1$ 时点度条件由斜率窗覆盖自动成立。对 $z_k\le C_1g^2/m$ 用 $kz_k\le\operatorname{tr}(TT^*)\le |E|/m^2$，得到第二式。最后，小特征值的立方和由该迹估计至多为 $CH$，大特征值在每个二进档至多贡献 $CH$，共有 $O(\log(2m))$ 档。这证明 (2)。$\square$

---

<a id="english"></a>

## Thin cells along the slope and large singular values with sparse point degrees

Let $\mathbb F$ be real or complex of real dimension $e$, $m\ge2$, $u=m^{-1/e}$. Consider a simple bipartite graph with bounded point coordinates $(x,y)$ and line coordinates $(s,b)$. Its flags $E$ have $|y-sx-b|\le u^2$. In every ball of radius $u$ there are at most $g$ incident slopes at a point or incident abscissae on a line. Two distinct point labels have at most $D$ common lines. Labels may share coordinates and $g,D\ge1$. A complex matrix $T$, with lines indexing rows and points indexing columns, is supported on $E$ with entry moduli at most $1/m$. Let $z_k$ be the decreasing eigenvalues of $TT^*$, padded by zeros.

**Theorem.** Suppose each point has degree at most $C_0gma$ for $1/m\le a\le1$. With $L_a=1+\ln(1/a)$ and $H=g^4 D |E|/m^4$,
$$
  z_k\le Cg^2/m+C\big(g^3D |E|a L_a^2/(m^4 k)\big)^{1/3},
  \qquad z_k\le C(H/k)^{1/3},\qquad
             \sum_k\sigma_k(T)^6\le C H\log(2m).
$$
Constants depend only on $C_0$ and the coordinate bound. The last two bounds need no extra point degree condition. For weights $1/m$ the number of closed walks of length six starting at a point, including backtracking, is at most $C g^4 D |E|m^2\log(2m)$. The narrower incidence tolerance improves the cubic logarithm in [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) to a single logarithm. The point degree gain applies above the scale $1/m$.

**Proof.** For $1/m\le\lambda\le a$ we prove
$$
  TT^*=U+V,\qquad \|U\|_{\rm op}\le Cg^2\lambda,\qquad
  \|V\|_{\rm HS}^2\le C gD |E| aL_a^2/(m^4\lambda).
$$
Subdivide a fixed slope cube dyadically down to side $\delta_0$ with $\lambda\le\delta_0^e<2^e\lambda$. Use half-open cells and call cells adjacent when their closures meet, including equality. Assign each ordered line pair at the first scale with nonadjacent cells. Unassigned pairs form a last-scale neighbor term. Every scale consists of whole ordered cell pairs $(I,J)$ with bounded adjacency. On the last scale each row restriction $T_I$ has norm at most $Cg\sqrt\lambda$ by the row and column sums. Thus the neighbor term has norm at most $Cg^2\lambda$.

At each other scale with side $\delta$ put $\theta=\delta^e$, $\mu=\min(\theta,a)$ and
$$
    \lambda_\theta=\lambda\sqrt{\mu/a}/L_a,\qquad
        R=\mu/(m\lambda_\theta),\qquad r=R^{1/e}.
$$
Since $aL_a\le1$ and $\mu\ge\lambda$, we have $\mu/m\le\lambda_\theta\le\mu$ and $u\le r\le1$. For each cell pair take $s_0$ within $C\delta$ of all its slopes. Cross slopes are at least $\delta$ apart. Partition points in the coordinates $(x,y-s_0x)$ using product cells $A$ of side lengths $r,\delta r$ in the two factors. A line has $O(1/R)$ occupied copies $(A,i)$ since over one horizontal cell its sheared variation including errors is $O(\delta r)$ by $u^2\le\delta r$. Each copy contains at most $CgmR$ flags. Two cross lines share only $O(1)$ cells. Their affine functions differ by $O(\delta r)$ throughout any shared horizontal cell, which then lies within $O(r)$ of the abscissa of their intersection. This last bound avoids the loss $1/\theta$ from square cells.

Let $K_I$ have row indices $(A,i)$ and point columns, with each flag entry divided by $\sqrt R$. Combine copies with weight $\sqrt R$ by $A_I$, so $T_I=A_I K_I$ and $\|A_I\|_{\rm op}\le C$. Use the same construction for $J$. The diagonal entries of $K_I^*K_I$ are at most $Cg\mu/(mR)=Cg\lambda_\theta$. Its off-diagonal part $F_I$ has
$$
          \|F_I\|_{\rm HS}^2\le CDg |E_I|/(m^3 R)
$$
where $E_I$ denotes flags in $I$. Each flag pairs with at most $CgmR$ other points on the same copy, products have modulus at most $1/(m^2R)$ and each distinct point pair uses at most $D$ copies. Apply Cauchy–Schwarz.

Approximating both factors by their leading $j-1$ terms gives the singular value product inequality. Thus
$$
 \sigma_{2j-1}(K_I K_J^*)\le \sigma_j(K_I)\sigma_j(K_J)
       \le Cg\lambda_\theta+\tfrac12(\sigma_j(F_I)+\sigma_j(F_J)).
$$
Clip the singular values at $Cg\lambda_\theta$. The remainder $W$ has squared Hilbert–Schmidt norm at most $CDg(|E_I|+|E_J|)/(m^3 R)$. The product is block diagonal by point cells. Clipping within these blocks preserves that support. On recombining copies the small part has norm $O(g\lambda_\theta)$ and bounded common cell count gives
$$
 \|A_I W A_J^*\|_{\rm HS}^2\le CR^2\|W\|_{\rm HS}^2
    \le CDg (|E_I|+|E_J|)\mu/(m^4\lambda_\theta).
$$
Sum the small norms using bounded block adjacency at each scale. The remainders have disjoint supports on original line pairs, so their squared norms add. The decomposition follows from $\sum_\theta\sqrt\mu\le C\sqrt a L_a$, hence $\sum_\theta\lambda_\theta\le C\lambda$ and $\sum_\theta\mu/\lambda_\theta\le CaL_a^2/\lambda$.

Row and column sums give $z_1\le Cg^2 a$. For $z_k>C_1g^2/m$, take $\lambda=z_k/(C_1g^2)$ with $C_1$ sufficiently large. Then $kz_k^2/4\le\|V\|_{\rm HS}^2$, giving the first estimate. Use $a=1$, available by the slope windows, and $kz_k\le\operatorname{tr}(TT^*)\le |E|/m^2$ below the threshold for the second estimate. The small eigenvalues contribute at most $CH$ to the sum of cubes by the trace bound. Each of the $O(\log(2m))$ remaining dyadic bands contributes at most $CH$. $\square$
