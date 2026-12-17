# 272　两个二次坐标给出的平面弱网下界

2026-12-17 · [English proof](#english) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [投影引理](265_projecting_flat_queries_and_quadratic_moments.md#transfer)

后续[四指标构造](293_four_direction_indices_in_planar_weak_nets.md#main)把一般下界提高到 $\Omega(R(\log R)^4/(\log\log R)^3)$。本篇在受控横向速度的等差列模型中仍给出紧阶。

<a id="main"></a>

## 1　结论

记 $f_2(R)$ 为平面有限非空点集对任意凸集的弱 $1/R$ 网的最坏最小大小。刺点可任取。对充分大的实数 $R$，

$$
             \boxed{f_2(R)=\Omega\left(R\,
              \frac{(\log R)^3}{(\log\log R)^2}\right).}              \tag{1}
$$

可以用与右侧同阶的一般位置整数样本和有限批凸多边形证明此界。精确阶仍开放。

[笔记 266](266_limits_of_quadratic_grid_replacement.md) 中的平面映射有一个线性坐标。现在两个坐标都允许二次项。一条线弯出其切线的程度，由切向量和二次项的行列式控制。我们让行列式中的主项抵消，余项含三个可独立变化的因子。同时，两条切线的斜率差必须足够大，才能用它们约束其余各条线。这两个要求由下述平方差恒等式同时满足。

## 2　格点与曲线

固定整数 $h\ge4$。令
$$
   L=1+\lfloor\log_2 h\rfloor,\quad D=h^3 L,\quad q=2D,\quad
   M=4 h q,\quad G=[q]_0\times [M]_0^{4h},\quad N=q M^{4h},
$$
其中 $[n]_0=\{0,\ldots,n-1\}$。除第零坐标外，四组坐标记为 $r_i,x_i,y_j,z_k$，指标均从 $1$ 至 $h$。用相应的单位向量记
$$
 u=u_{ijkt}=e_0+e_{r_i}+t(e_{x_i}+e_{y_j}+e_{z_k}),
 \qquad t\in\{1,2,4,\ldots,2^{L-1}\}.                                \tag{2}
$$
每个方向取所有 $P_\ell=\{b+n u:0\le n<q,\ n\in\mathbb Z\}\subset G$，其中 $b_0=0$。起点唯一。四个变化的非零编号坐标各保留至少 $3/4$ 的起点，故每个方向至少有 $N/(4q)$ 条线。

以下小参数依次选取。令
$$
 J=h+5,\quad a_j=\eta^{-Jj},\quad A_i=\eta^{Jh+5+i},\quad
 \gamma_k=\theta^k,\quad 0<\eta,\theta<1 .
$$
先考虑线性形式
$$
 S_0=\sum_i(x_i+A_i r_i),\qquad W_0=\sum_i i x_i+\sum_j a_j y_j .
$$
取附近一般位置的线性形式 $S,W$。再令
$$
 Q_\nu=\left(\sum_j a_j^\nu y_j-\sum_i i^\nu x_i\right)
                         \sum_k\gamma_k z_k \quad(\nu=1,2),
 \qquad F=(S+\rho Q_1,W+\rho Q_2).
$$
对网格外接长方体中的任意实点 $p$，记
$$
 s_u=dF_1(p)u,\quad w_u=dF_2(p)u,\quad m_u=w_u/s_u,\qquad
 \Delta_u=s_u Q_2(u)-w_u Q_1(u).
$$
若暂用 $S_0,W_0$ 并在导数中置 $\rho=0$，则
$$
 s_u=t+A_i,\quad w_u=t(a_j+i),\qquad
 \Delta_u=A_i(a_j^2-i^2)\gamma_k t^2.                              \tag{3}
$$
这是因为 $(a_j+i)(a_j-i)=a_j^2-i^2$。特别地，尽管 $A_i$ 很小，同一 $j$ 内不同 $i$ 的斜率差仍至少接近一。

给定充分小的 $\eta$ 后，可使下列估计对所有 $p,u$ 成立：
$$
 \tfrac12 t\le s_u\le 2t,\quad |m_u-a_j-i|\le1/10,\quad
 \tfrac12\le\frac{\Delta_u}{A_i a_j^2\gamma_k t^2}\le2 .             \tag{4}
$$
确实，$A_i a_h\to0$。先在 $\rho=0$ 时将 $S,W$ 取在足够小的开邻域内，行列式估计可除去 $\gamma_k$，故此步不依赖 $\theta$。可同时要求不同方向斜率不同，且线性投影满足[笔记 265 引理 2](265_projecting_flat_queries_and_quadratic_moments.md#transfer)，在各样本点及平行线之间也不发生合并。再选 $\theta$，最后选 $\rho>0$ 足够小。紧性保证 (4) 以及不同方向斜率差的正下界对整个长方体一致成立。该下界可取线性投影时最小差的一半。

## 3　同一点所需标记的总量

记 $C_\ell=\operatorname{conv} F(P_\ell)$。进一步减小 $\rho$ 后，同方向的 $C_\ell$ 两两不交，且若某点 $Z$ 属于至少三个 $C_\ell$，相关原线段都通过同一点 $p$。理由如下。在线性投影中，三条线共点时至多有两个不同原像。于是其中两条在原空间相交。把全部两线交点作为单点空间加入投影引理，任意第三条经过该投影交点的线都得含同一原像，因为单点和直线的余维和为 $3>2$。投影在每条线上单射，故该点也在原线段内。有限多个空的二重、三重紧集交在小扰动下仍为空。最后固定两条相交的原线即可统一所有三元组的交点。

对每个 $Z$，要在各 $P_\ell$ 中分别标记一些点，使每个像凸包含 $Z$ 的子集都含该线的标记。未命中的线不用标记。若只涉及至多两条线，全部标记即可。其余情形取上述共同点 $p$，写 $(U,V)=(Z-F(p))/\rho$。沿 $p+\lambda u$ 计步，$|\lambda|\le q$，步距一，无须 $\lambda$ 为整数。任一表示 $Z$ 的凸组合中，$\lambda^2$ 的均值恒为
$$
    T_u=\frac{V-m_u U}{\Delta_u/s_u}
        =\frac{s_u V-w_u U}{\Delta_u}\in[0,q^2].                    \tag{5}
$$
这是将二次展开沿切线消元的精确等式。故标记 $|\lambda|\le\sqrt{T_u}$ 的点足够，每条线至多标记 $1+2\sqrt{T_u}$ 个。

**三轮选择。** 只考虑含 $Z$ 的整凸包。各轮均在上轮保留的每组内独立进行。若出现的指标值不足三个则全保留。每条被舍去的线均满足 $T_u<1/4$，只需至多一个标记。下文 $O_h$ 可依赖 $h$ 及由 $h$ 确定的 $q$。估计用到
$$
 E_u:=\Delta_u/s_u\in
 [A_i a_j^2\gamma_k t/4,\,4 A_i a_j^2\gamma_k t].
$$
取两条参考线 $u_1,u_2$，残差 $V-m_u U$ 可由其残差按斜率作仿射插值，系数为 $(m_{u_2}-m_u)/(m_{u_2}-m_{u_1})$ 以及一减此数。每个参考残差至多 $q^2 E_{u_b}$。

1. 保留最大的两个 $k$，各任选一条参考线。固定 $\eta,S,W$ 后插值系数一致有界。其余 $k$ 的 $T_u=O_{h,\eta,S,W}(\theta)$。
2. 固定 $k$，保留最小的两个 $j_1<j_2$，各任选一条参考线。对 $j>j_2$，斜率差分母至少 $a_{j_2}/2$，系数均为 $O(a_j/a_{j_2})$。故
   $$
     T_u=O_h\left(\frac{A_1}{A_h}\frac{a_{j_2}}{a_j}\right)
          =O_h(\eta^{J-h+1}).
   $$
3. 固定 $k,j$，保留最大的两个 $i$，各任选一条参考线。分母至少 $4/5$，系数均为 $O_h(1)$，被舍去的 $T_u=O_h(\eta)$。

先按第 2、3 轮选小 $\eta$，再选 $S,W$，按第 1 轮选小 $\theta$，最后选小 $\rho$。上面的界对所有可能的 $Z$ 同时成立。

**每个保留三元组的求和。** 至多剩八组 $(i,j,k)$。固定一组，(2) 对 $t$ 仿射，故 (5) 的第二个分子形如 $c+b t$。令 $H=A_i a_j^2\gamma_k$。若 $c=b=0$ 则全为零。舍开满足 $|c|/2\le |b|t\le 2|c|$ 的至多三个值，各付 $\sqrt{T_u}\le q$。若还有值，令 $t_0$ 为其最小者。由 (4)、(5)，
$$
 |c|+|b|t_0\le3|c+b t_0|\le6H t_0^2 q^2 .
$$
所以其余 $t$ 满足 $T_u\le12q^2 t_0/t$。二进求和得每组 $\sum\sqrt{T_u}\le(3+\sqrt{12}/(1-2^{-1/2}))q<15q$。总标记数至多 $D+2\cdot8\cdot15q<256q$。

## 4　计数

每条线取每个 $q/2$ 元子集的像凸包作查询。对任一横截集 $X$，每条线上全部标记的并集至少有 $q/2$ 个点，否则其补集中还有一个没有被刺中的子集。故
$$
           256q |X|\ \ge\ \frac{DN}{4q}\frac q2,\qquad
           |X|\ge N/4096 .
$$
单份门槛倒数 $R_h=2N/q=2M^{4h}$ 满足 $\log R_h\sim16h\log h$。给定 $R_h\le R<R_{h+1}$，用 $\lfloor R/R_h\rfloor$ 份相互远离的拷贝。指定查询仍重，每个刺点至多服务一份。由 $q=\Theta((\log R)^3/(\log\log R)^2)$ 得 (1)。同[笔记 263 §4](263_planar_weak_nets_by_separated_bending.md#count)，对有限查询族保持所有空交的小扰动及缩放可使样本一般位置且为整数。每点给 $2/q$ 的分数权，也得到分数刺穿预算 $R$ 下至少为 $\Omega((\log R)^3/(\log\log R)^2)$ 的积分间隙。

<a id="english"></a>

## A planar weak-net lower bound from two quadratic coordinates

**Theorem.** For all sufficiently large $R$, some set of $O(R\log^3 R/(\log\log R)^2)$ integer points in general position in the plane requires a weak $1/R$-net of size $\Omega(R\log^3 R/(\log\log R)^2)$. This holds already for finitely many prescribed convex polygons.

**Construction.** Fix $h\ge4$, let $L=1+\lfloor\log_2 h\rfloor$, $D=h^3L$, $q=2D$, $M=4hq$, and use the grid $G=\{0,\ldots,q-1\}\times\{0,\ldots,M-1\}^{4h}$ of size $N=qM^{4h}$. Write the four blocks after coordinate zero as $r,x,y,z$. Take the $D$ directions (2), with $1\le i,j,k\le h$ and dyadic $1\le t\le h$. In each direction use all $q$-term progressions $P_\ell$ in $G$ starting at coordinate zero equal to zero. Their starting points are unique and at least $(3/4)^4 N/q>N/(4q)$ choices are available in each direction.

Put $J=h+5$, $a_j=\eta^{-Jj}$, $A_i=\eta^{Jh+5+i}$ and $\gamma_k=\theta^k$. Use
$$
 F=(S+\rho Q_1,W+\rho Q_2),\qquad
 Q_\nu=\left(\sum_j a_j^\nu y_j-\sum_i i^\nu x_i\right)\sum_k\gamma_k z_k ,
$$
where $S,W$ are generic linear forms close to $S_0=\sum_i(x_i+A_i r_i)$ and $W_0=\sum_i i x_i+\sum_j a_j y_j$. For a direction $u$ and a point $p$ in the grid box, put $(s_u,w_u)=dF(p)u$, $m_u=w_u/s_u$ and $\Delta_u=s_u Q_2(u)-w_u Q_1(u)$. At $S_0,W_0,\rho=0$ the identity
$$
          (t+A_i)Q_2(u)-t(a_j+i)Q_1(u)=A_i(a_j^2-i^2)\gamma_k t^2
$$
allows three independent scales while keeping the slopes for different $i$ within each $j$ separated. We can enforce
$$
 t/2\le s_u\le2t,\qquad |m_u-a_j-i|\le1/10,\qquad
 \tfrac12 H t^2\le\Delta_u\le2H t^2,\qquad H=A_i a_j^2\gamma_k.      \tag{6}
$$
Choose $\eta$ sufficiently small, using $A_i a_h=o(1)$ as $\eta\to0$ for fixed $h$. At $\rho=0$ the conditions on $S,W$ are independent of $\theta$ after dividing the determinant by $\gamma_k$. Choose $S,W$ in this open neighborhood also giving distinct slopes to distinct directions. After choosing $\theta$ sufficiently small, take $\rho>0$ sufficiently small. Compactness gives (6) uniformly in $p$, with slope separations at least half their positive minimum for the linear map.

**Incidence.** Use the [generic projection lemma](265_projecting_flat_queries_and_quadratic_moments.md#english) for the original lines, the grid points, and all pairwise intersection points of the original lines. The linear map separates parallel lines. If three projected segments concur, the three preimages on the supporting lines take at most two distinct values. Two therefore agree at an original intersection point. The remaining line must have the same preimage since the codimensions of a point and a line in the target sum to three. Injectivity on each line puts the preimage in all three segments. By taking $\rho$ smaller we preserve all empty pair and triple intersections of the finitely many compact hulls. Thus any point $Z$ in at least three full hulls $\operatorname{conv}F(P_\ell)$ has a common original point $p$ on the corresponding segments, by fixing two of the original lines. At most one hull per direction contains $Z$.

**Replacement.** We mark grid points separately on each incident progression so that every subset whose image hull contains $Z$ includes a mark. With at most two incident progressions, mark them in full. Otherwise write $(U,V)=(Z-F(p))/\rho$. In the parameterization $p+\lambda u$, the grid parameters are spaced by one and have absolute value at most $q$. For every convex representation of $Z$ on this progression, the mean of $\lambda^2$ equals
$$
     T_u=\frac{V-m_u U}{E_u}
        =\frac{s_u V-w_u U}{\Delta_u}\in[0,q^2],\qquad E_u=\Delta_u/s_u.
$$
This follows by expanding the two quadratics and eliminating the mean of $\lambda$. Marking $|\lambda|\le\sqrt{T_u}$ suffices and costs at most $1+2\sqrt{T_u}$.

We thin the incident directions three times. Each discarded direction satisfies $T_u<1/4$ and costs at most one mark. At each step with at least three index values, take one representative from each of the two retained values. With representative slopes $m_1,m_2$, the residual $V-m_u U$ is an affine combination of the representative residuals, with coefficients $(m_2-m_u)/(m_2-m_1)$ and its complement. The representative residuals are at most $q^2$ times the corresponding $E$, and $Ht/4\le E_u\le4Ht$. With fewer than three values, retain all.

* Keep the two largest $k$. The coefficients are bounded for fixed $h,\eta,S,W$. Thus all discarded $T_u$ are $O_{h,\eta,S,W}(\theta)$.
* Within each remaining $k$, keep the two smallest $j_1<j_2$. For $j>j_2$ the slope denominator is at least $a_{j_2}/2$ and the coefficients are $O(a_j/a_{j_2})$. Thus $T_u=O_h((A_1/A_h)a_{j_2}/a_j)=O_h(\eta^{J-h+1})$.
* Within each remaining $(k,j)$, keep the two largest $i$. The slope denominator is at least $4/5$ and the coefficients are $O_h(1)$. Thus the discarded $T_u$ are $O_h(\eta)$.

The second and third estimates specify how small to take $\eta$, the first how small to take $\theta$ after fixing $S,W$. None depends on the choice of $Z$.

In any of the at most eight remaining triples, $s_u V-w_u U=c+bt$ since (2) is affine in $t$. If $b=c=0$ the cost beyond the unit marks vanishes. Otherwise set aside the at most three $t$ for which $|c|/2\le |b|t\le 2|c|$. At the smallest remaining value $t_0$, if any,
$$
 |c|+|b|t_0\le 3|c+bt_0|\le6H t_0^2 q^2 .
$$
Thus $T_u\le12 q^2 t_0/t$ on the remaining values by (6). Including the exceptional values gives $\sum\sqrt{T_u}\le(3+\sqrt{12}/(1-2^{-1/2}))q<15q$ per triple. The total number of marks is less than $D+241q\le256q$.

**Counting.** Use the image hulls of all $q/2$-subsets on each progression. A hitting set $X$ must produce at least $q/2$ distinct marks on each progression, so $256q |X|\ge(DN/(4q))(q/2)$, giving $|X|\ge N/4096$. The inverse threshold is $R_h=2N/q=2M^{4h}$ with $\log R_h\sim16 h\log h$. For $R_h\le R<R_{h+1}$ take $\lfloor R/R_h\rfloor$ widely separated copies. Each prescribed query remains heavy, each piercing point serves at most one copy, and $q=\Theta(\log^3 R/(\log\log R)^2)$. Finally a small generic rational perturbation preserves every empty intersection among finitely many prescribed hulls. Scaling gives integer points. This proves the theorem. Giving weight $2/q$ to each point also gives an integral-to-fractional piercing gap of order at least $\log^3 R/(\log\log R)^2$.
