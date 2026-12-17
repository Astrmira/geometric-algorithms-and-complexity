# 480　用两个熵和控制横纵尺度的配对

2026-12-18 · [English proof](#english) · [只用端点两份计数的办法](364_disjoint_intervals_with_two_endpoint_measures.md#main) · [方向按倍数分开的关联](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#main)

<a id="main"></a>

## 1　同一批标号的两棵树

给 $n\ge2$ 个标号和两棵有限分割树。每棵树的根是全体，非叶节点由儿子分割。允许单儿子，叶子不必是单点。对两个非叶节点的交 $D$，令 $m=|D|$，只计非空交，按节点对保留重数。均匀选 $D$ 中一个标号，两棵树中下一步所入的儿子记为 $X,Y$。定义
$$
 p=1-\max_x\Pr(X=x),\qquad q=1-\max_y\Pr(Y=y).
$$
下文 $\log$ 为自然对数，$L=\log n$。设每个节点的儿子数至多固定的 $B\ge2$。

**定理 1。** 有
$$
  \sum_D mpq=O_B(n L^2),\qquad
  \sum_{D:\ p,q\le e^{-s}}mpq=O_B(nL+n L^2/s^2)\quad(s\ge 2).
                                                               \tag{1}
$$
特别地，取 $s=c\sqrt L$，第二项和降为 $O_{B,c}(nL)$。两棵树可高度不平衡，式中没有高度和坐标精度。

<a id="tel"></a>

## 2　两个混合差分

对 $\phi_1(z)=z\log z,\ \phi_2(z)=z\log^2 z$，在零处都取零。用 $m_x,m_y,m_{xy}$ 表示相应子块的大小。记
$$
 \Delta_j=\phi_j(m)-\sum_x\phi_j(m_x)-\sum_y\phi_j(m_y)
                         +\sum_{x,y}\phi_j(m_{xy}).
$$
可将两树都补到单标号叶子，增加二分节点即可。对全部内节点对按两树依次相消，只剩根对及涉及叶子的边界项，后者均为零。以下说明增添的每项非负。于是原两树上
$$
         \sum_D\Delta_j\le n L^j,\qquad j=1,2.                    \tag{2}
$$

先有 $\Delta_1=m I(X;Y)\ge0$，$I$ 表示互信息。第二个差分满足
$$
 \boxed{\Delta_2\ \ge\
  2m\sum_y P_y\log(1/P_y)\,H(X\mid Y=y)},\qquad P_y=m_y/m .      \tag{3}
$$
只计正概率项，熵均用自然对数。事实上将 $\phi_2$ 在 $[0,1]$ 上改为零，所得函数 $\psi$ 凸。对 $z>1$，其二阶导数为 $2(1+\log z)/z$，在一处右导数为零。于是
$$
     G_m(v)=\log^2 m-\frac1m\sum_x\psi(mv_x)
$$
在概率单纯形上为凹函数。对 $v=P_X$ 或 $P_{X\mid y}$，每个正的 $mv_x$ 都至少为一。故 $G_m(v)=2\log m\,H(v)-\sum v_x\log^2 v_x$。将边缘分布写成条件分布的混合，
$$
 \Delta_2/m=G_m(P_X)-\sum_y P_y G_{m_y}(P_{X\mid y})
   \ \ge\ \sum_y P_y\big(G_m-G_{m_y}\big)(P_{X\mid y}).
$$
右边即 (3) 除以 $m$。特别地不要求 $X,Y$ 独立。

<a id="rare"></a>

## 3　小概率的两个方向

若 $pq=0$，无需计费。两边各选一个概率最大的儿子，称为主儿子。再各选一个概率最大的非主儿子，概率为 $a\ge p/(B-1), b\ge q/(B-1)$，都至多 $1/2$。记后两者交集的概率为 $r$。若 $r/(ab)$ 不在 $[1/2,3/2]$，把联合分布和边缘分布之积合并成该事件及其补集。由对数和不等式，
$$
 I(X;Y)\ge r\log(r/(ab))+(1-r)\log((1-r)/(1-ab))
         \ge ab\,(z\log z-z+1),\qquad z=r/(ab).
$$
括号有绝对正下界，故这些块的 $mpq$ 合计 $O_B(nL)$。

否则条件于所选的非主 $Y$ 儿子，所选非主 $X$ 儿子的概率 $u=r/b$ 在 $[a/2,3a/2]\subset(0,3/4]$。式 (3) 单取此项已给出
$$
 \Delta_2\ge 2mb\log(1/b)\,u\log(1/u)
     \ \ge\ mab\log(1/b)\log(2/(3a)).
$$
两个对数都有绝对正下界。当 $p,q\le e^{-s}$ 时又分别至少为 $s,s/2$。求和并用 (2) 即证两式。$\square$

若下一步一次跳过固定 $d$ 层，可将两棵树的深度分别按模 $d$ 分组。每组补上原根，末端不足 $d$ 层时只补单儿子，费用多一个 $d^2$ 因子。

<a id="english"></a>

## English proof

Let two finite partition trees on the same $n\ge2$ labels have arity at most a constant $B\ge2$. For every pair of internal nodes count their nonempty intersection $D$, with multiplicity. On its $m$ labels let $X,Y$ be the next children of a uniform label and let $p,q$ be the two probabilities of missing a most likely child. With $L=\log n$ in natural units we have
$$
 \sum_D mpq=O_B(nL^2),\qquad
 \sum_{D:\ p,q\le e^{-s}}mpq=O_B(nL+nL^2/s^2)\quad(s\ge2).
$$

For $\phi_j(t)=t\log^j t$ with $\phi_j(0)=0$, set
$$
 \Delta_j=\phi_j(m)-\sum_x\phi_j(m_x)-\sum_y\phi_j(m_y)
                             +\sum_{x,y}\phi_j(m_{xy}),
$$
where subscripts denote child counts. Both differences are nonnegative. The first equals $mI(X;Y)$. The second satisfies
$$
 \Delta_2\ge 2m\sum_{y:P_y>0} P_y\log(1/P_y)\,H(X\mid Y=y),
 \qquad P_y=m_y/m.
$$
Indeed extend $\phi_2$ from $[1,\infty)$ by zero below one. This gives a convex function $\psi$ since the right derivative at one is zero and the second derivative above one is $2(1+\log t)/t$. Thus $G_m(v)=\log^2 m-\sum_x\psi(mv_x)/m$ is concave in a probability vector $v$. At the marginal and all conditional distributions of $X$ every positive $mv_x$ is at least one. There $G_m(v)=2\log m\,H(v)-\sum_x v_x\log^2 v_x$. Concavity gives
$$
 \Delta_2/m=G_m(P_X)-\sum_yP_yG_{m_y}(P_{X\mid y})
   \ge\sum_yP_y(G_m-G_{m_y})(P_{X\mid y}),
$$
as claimed. Complete both trees to singleton leaves. The two differences telescope in both coordinates and all leaf terms vanish. Therefore $\sum_D\Delta_j\le nL^j$ for $j=1,2$ in the original trees.

If $pq>0$, choose a second most likely child in each coordinate, of probabilities $a\ge p/(B-1)$ and $b\ge q/(B-1)$, both at most $1/2$. Let $r$ be their joint probability. By the log-sum inequality applied to this event and its complement, $I(X;Y)\ge ab(z\log z-z+1)$ for $z=r/(ab)$. Outside $[1/2,3/2]$ this pays for a constant multiple of $ab$. Inside that interval the conditional probability $u=r/b$ lies in $[a/2,3a/2]\subset(0,3/4]$. Keeping just the chosen $Y$ child gives
$$
 \Delta_2\ge 2mb\log(1/b)\,u\log(1/u)
             \ge mab\log(1/b)\log(2/(3a)).
$$
Both logarithms are bounded below by positive constants, and by $s,s/2$ respectively when $p,q\le e^{-s}$. Summing proves both estimates. Fixed jumps of $d$ levels are allowed by splitting each tree into depth classes modulo $d$, paying a factor $d^2$ and using the arity for the larger jumps. $\square$
