# 1952　从两组离散仿射关系得到完整的一阶相容性

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [近邻](1951_three_nearby_references_detect_noncollinear_rates.md#main) · [插值](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) · [三步传递](1953_reading_the_opposite_mark_along_a_three_step_path.md#main) · [有限核验](../experiments/handbook_20261223/reversible_marks_and_changing_polynomial_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　要在三个独立方向上相容

在 [1951](1951_three_nearby_references_detect_noncollinear_rates.md#main) 的假设下，**另要求**两式在原邻域为 $C^3$ 且三阶导数也有温和上界。仍用 $R=XF,T=YG$ 表示变化率，下标为旗。在长 $m^{-5/8}$ 的横格和斜率格上取 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 的平衡块。令 $d$ 表示三个自由变量 $(x,s,b)$ 的微分，关联式给 $dy=s\,dx+x\,ds+db$。

**定理。** 可保留 $m^{4-o(1)}$ 面旗，在每个块中给每个点、每条行分别指定有温和上界的 $k\times 2$ 矩阵 $U_p,V_i$，使每面余旗满足
$$
        U_p\binom{dx}{s\,dx+x\,ds+db}
          \simeq F_x\,dx+F_s\,ds+F_b\,db+F_v V_i\binom{ds}{db}.    \tag{1}
$$
$\simeq$ 表示各系数之差可忽略，偏导在本旗真实输入取值。乘以逆导数即得 $G$ 的反向公式。矩阵在同块同一顶点上共用，跨块可不同。

两类星上先只能得到 (1) 在 $X,Y$ 方向的结论。第三个方向用混合偏导给出。关键是证明由离散值插出的斜率确实等于各自公式算出的导数。

<a id="fit"></a>

## 2　选择仿射近似

写 $t=m^{3/8}$。按横格切每条行，按斜率格切每个点。两种副本各至多 $O(m^{4+o(1)}/t)$ 个，每个副本至多 $O(t)$ 面旗。设给定旗数为 $n=m^{4-o(1)}$。选 $K=m^{o(1)}$ 充分大，忽略度数小于 $t/K$ 的副本，代价 $o(n)$，两侧都从原旗计数。

由 [1951](1951_three_nearby_references_detect_noncollinear_rates.md#main) 可选合格门槛 $R_0$，使 $\|\Delta\|\ge e^{-R_0}$ 的三元组数在每侧均为 $o(nt^2/K^2)$。具体地，对每个固定 $j$ 用 $\exp(-MD^j)$ 得固定幂节省，再让 $j$ 充分慢地趋向无穷并令 $R_0=MD^j\le L$。以下凡从每个固定温和下界下的幂次节省转成统一可忽略误差，只用这一对角选择，不要求变动门槛后仍有固定幂节省。

在每个长副本内均匀取两相异参照项。期望至多 $o(n)$ 个第三项与它们组成上述坏三元组。固定一次选择。由于间距至少 $1/m$，通过两项作仿射插值，删去坏第三项后有
$$
       R_{pi}\simeq U_{p,0}+s_i U_{p,1},\qquad
       T_{pi}\simeq V_{i,0}-x_p V_{i,1}.                           \tag{2}
$$
两套选择分别作出，再取共同留下的旗。矩阵以两列组成，范数温和。所选参照项此后无需保留。为在后面的读取中重算 (2)，同一副本内**任意**两面余旗均可作输入，误差只多乘 $O(m)$。

<a id="derivative"></a>

## 3　何时可以对离散吻合求导

先在固定行 $i$ 考虑每面旗自己的函数
$$
       \mathcal T_e(z)=(YG_e)(z,s_i,b_i,F_e(z,s_i,b_i,v_i)).
$$
在实际 $x_p$，它与 $T_e$ 之差可忽略。需要证明删去 $o(n)$ 面旗后
$$
                \mathcal T_e'(x_p)\simeq -V_{i,1}.                 \tag{3}
$$

这里须注意正则性。[1951](1951_three_nearby_references_detect_noncollinear_rates.md#main) 的 $C^2$ 界给 $\mathcal T_e$ 的一阶界，未直接给二阶界。这正是第 1 节要求三阶界的原因。多项式平移满足所需的局部条件，只要相应多项式的非常数系数有温和上界。

若对某个固定温和下界，有完整主幂的旗在 (3) 中的误差至少达到这个下界，便可如下反解。只留这些旗，按平衡块处理。在同一行任给两个带标记的已知点，先连线求 $(s_i,b_i)$，再用其中一点的 $G$ 读 $v_i$。用两点的 $T$ 重算 (2) 的 $V$。对目标旗取违反量最大的一个分量，求
$$
                   \mathcal T_e(z)-V_{i,0}+zV_{i,1}=0              \tag{4}
$$
的这个分量。真实横坐标处残差可忽略，一阶导数绝对值有温和下界，二阶导数有温和上界。若输入有可忽略误差，重算的 $V$ 与固定的 $V$ 仍相差可忽略，导数下界可减半。由 [1951 第 4 节](1951_three_nearby_references_detect_noncollinear_rates.md#read) 的一维论证可短读 $x_p$，进而读 $y_p$ 和 $F_e$ 给出的 $u_p$。导数的图可由极限定义用固定个局部量词表示。

反过来，两条已知带标记行求交，再从一条用 $F$ 给该点的标记。因此具备 [1949 推论第二项](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#read) 的全部规则，没有额外用组，矛盾。对每个固定温和下界均排除完整主幂，按第 2 节对角选择即得 (3)。对偶地，固定点令
$$
 \mathcal R_e(t')=(XF_e)(x_p,t',y_p-t'x_p,G_e(x_p,t',y_p-t'x_p,u_p)).
$$
有 $\mathcal R_e'(s_i)\simeq U_{p,1}$。这次从同一斜率格的两条带标记行出发。实际 $b_i$ 与 $y_p-s_ix_p$ 的差为 $O(\tau)$，二、三阶界足以吸收。

<a id="mixed"></a>

## 4　第三个方向

固定 $v$，在局部互逆的精确函数上写 $\bar T=(YG)(x,s,b,F(x,s,b,v))$。由 $YF+F_v\bar T=0$ 和 $XY=YX-\partial_b$，
$$
        F_b+F_v(-X\bar T)=Y(XF)+(XF)_v\bar T .
$$
左边在旗上等于 $F_b+F_v V_{i,1}$ 至可忽略误差。右边正是固定 $u$ 时 $\mathcal R_e$ 的导数，仍只差可忽略误差。故 $U_{p,1}\simeq F_b+F_v V_{i,1}$。这给出 (1) 在 $\partial_b$ 上的等式。式 (2) 给出 $X$ 上的等式，及由 $YF+F_v\bar T=0$ 得到的 $Y$ 上的等式。三个方向组成条件数有界的基，结论成立。$\square$

---

<a id="english"></a>

# First-order compatibility from two discrete affine fits

Use the setting of [1951](1951_three_nearby_references_detect_noncollinear_rates.md#english), with the **additional assumption** that the two maps are $C^3$ with moderate third derivative bounds on the indicated neighborhoods. Use balanced boxes of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english) at $t=m^{3/8}$, so abscissa and slope intervals have length $m^{-5/8}$.

**Theorem.** One can retain $m^{4-o(1)}$ flags and assign moderately bounded $k\times2$ matrices $U_p,V_i$ to the vertices in each box so that, coefficientwise up to negligible errors,
$$
       U_p\binom{dx}{s\,dx+x\,ds+db}
          \simeq F_x\,dx+F_s\,ds+F_b\,db+F_v V_i\binom{ds}{db}.
$$
Derivatives are at the true inputs. The inverse derivative gives the reverse formula for $G$. Matrices are common at a vertex within a box and may differ across boxes.

**Proof.** Cut each row by abscissa and each pencil by slope. There are at most $m^{4+o(1)}/t$ copies on each side. With $n=m^{4-o(1)}$ original flags, choose $K=m^{o(1)}$ large enough that copies of size below $t/K$ cost $o(n)$, using original degrees on both sides. By 1951 the triple count with $\|\Delta\|\ge e^{-R_0}$ is $o(nt^2/K^2)$ on each side for some admissible $R_0$. Indeed apply the power saving at each fixed $\exp(-MD^j)$, then take $j$ increasing sufficiently slowly that $R_0=MD^j\le L$ and the claimed little-oh holds. No uniform power saving at the moving threshold is needed.

Choose a uniform pair of distinct references in each long copy. The expected total number of bad third entries is $o(n)$. Fix choices and interpolate through each pair. Separation gives
$$
       R_{pi}\simeq U_{p,0}+s_i U_{p,1},\qquad
       T_{pi}\simeq V_{i,0}-x_p V_{i,1}.
$$
Intersect the surviving sets from both sides. The two columns of each matrix are moderately bounded. The original references can now be forgotten since any two surviving entries in the same copy reproduce the fit within negligible error by separation.

At fixed row $i$ each flag has its own function
$$
       \mathcal T_e(z)=(YG_e)(z,s_i,b_i,F_e(z,s_i,b_i,v_i)).
$$
Its value at $x_p$ differs negligibly from $T_e$. We claim that after $o(n)$ further deletions $\mathcal T_e'(x_p)\simeq -V_{i,1}$. Otherwise consider full exponent of failures at some fixed moderate lower bound. Within a balanced box join any two known marked points of a row, read $v_i$ by $G$ at one, then reproduce $V$ from their two values of $T$. For the target solve one component of
$$
                  \mathcal T_e(z)-V_{i,0}+zV_{i,1}=0
$$
choosing a component with moderately bounded below derivative at the true coordinate. Residuals there are negligible and second derivatives are moderately bounded by the extra third derivative hypothesis. Negligible input errors preserve these estimates up to halving the derivative bound. The one-dimensional isolated-root argument of [1951](1951_three_nearby_references_detect_noncollinear_rates.md#english) reads $x_p$, hence $y_p$ and $u_p$ via $F_e$. Fixed-order derivatives have short graphs by their limit definitions. Conversely two known marked rows give their intersection and its mark by $F$. This contradicts the second reading consequence of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english). Use the same slow diagonal as above to conclude the claim. Dually at a fixed point,
$$
 \mathcal R_e(t')=(XF_e)(x_p,t',y_p-t'x_p,G_e(x_p,t',y_p-t'x_p,u_p))
$$
has $\mathcal R_e'(s_i)\simeq U_{p,1}$. The discrepancy between $b_i$ and $y_p-s_i x_p$ is absorbed by the derivative bounds.

Finally put $\bar T=(YG)(x,s,b,F(x,s,b,v))$ with $v$ fixed. From $YF+F_v\bar T=0$ and $XY=YX-\partial_b$ we get
$$
            F_b+F_v(-X\bar T)=Y(XF)+(XF)_v\bar T .
$$
At the flag the left side is $F_b+F_v V_{i,1}$ up to negligible error. The right side agrees with $\mathcal R_e'(s_i)$ to the same accuracy. This supplies the $\partial_b$ direction. The two affine fits give the other two directions $X,Y$, using the inverse identity for $Y$. These form a uniformly conditioned basis, proving the theorem. $\square$
