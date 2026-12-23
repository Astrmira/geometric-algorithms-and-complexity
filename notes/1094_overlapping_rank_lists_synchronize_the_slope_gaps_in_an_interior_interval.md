# 1094　共用角序中的两处分位，控制一段内的所有斜率差

2026-12-23 UTC · 手册第 2 问 · [合格点](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#windows) · [同一起点](1093_a_two_sided_reduction_with_a_common_start_and_separated_slopes.md#transfer) · [English proof](#english)

<a id="setup"></a>

## 1　每对只记录一侧的档号

使用 1089 的粗带、细条、基边 $pq$、合格点和两个角窗。把档的倍率改为 $17/16$。写 $J\le D<(17/16)J$，其中 $J$ 为 $17/16$ 的整数次幂。档数仍为 $O_\delta(T)$。记同一共同类型的首末点为 $A,Z$，$a=x_A,\ z=x_Z$。在严格居中的细条内考虑同一细条中的合格对 $i=(u,v)$，要求 $x_u<x_v$、两项均属该类型、$v\in W_u^+,\ u\in W_v^-$。置 $x_i=x_u$，$\gamma_i=m(u,v)$，$L_i(t)=y_u+\gamma_i(t-x_i)$。

下面两份表对固定的 $(i,\text{方向},J)$ 完全由样本和分条决定。

* 正向看 $u$ 右侧带内点从 $u$ 的斜率序，在 $v$ 之前按从近到远取至多 $\lfloor17J/16\rfloor$ 项。只留严格在后面细条的 $w$。记录 $d_i^+(w)=\gamma_i-m(u,w)$。
* 反向看 $v$ 左侧带内点从 $v$ 的斜率序，在 $u$ 之后按从近到远取至多 $\lfloor17J/16\rfloor$ 项。只留严格在前面细条的 $w$。记录 $d_i^-(w)=m(w,u)-\gamma_i$。

两次均按斜率从小到大解释前后。在第二张表，$m(w,v)>\gamma_i$ 蕴含 $m(w,u)>\gamma_i$。两表的值都为正。各自将**记录值**非降排序，若表长为 $N$，取第 $\lceil N/2\rceil$、$\lceil3N/4\rceil$ 项，分别称为 $m_i^\pm,h_i^\pm$。正向使用 $D_u^+$ 的档，反向使用 $D_v^-$ 的档。

**引理 1。** 正向表含公共集合 $W_Z^+$，反向表含公共集合 $W_A^-$。各自公共集合大小至少为相应的 $J$，表长至多 $17J/16$。每个公共集合中的 $w$ 在相应方向给出从 $u$ 到 $z$ 或 $a$ 的全段，位于凸包 $K$ 内。

事实上 1093 已给出斜率方向和秩差。对正向 $w$，射线在 $z$ 处夹在 $uq,uZ$ 之间。反向则在 $a$ 处夹在 $up,uA$ 之间。窗口包含给出秩范围，首末项与中间点同档。$\square$

令 $e_i$ 为两张表中中位数较大的一侧，平手取正，记
$$
        M_i=m_i^{e_i},\qquad H_i=h_i^{e_i},\qquad
        \text{凭据为 }(u,v,e_i,J_{e_i}).
$$
以下跨不同凸包共用的只有这一侧的档号。若凭据相同，$M_i,H_i$ 和 $L_i$ 都相同，未记录一侧的中位数在每个相应凸包内都至多 $M_i$。

<a id="bounds"></a>

## 2　上下两种竖直余量

记 $b(t)$ 为直线 $pq$，$g_i=y_u-b(x_i)$，$r_i=x_i-a,\ t_i=z-x_i$。若 $r_i,t_i\ge w>0$，则
$$
  H_i\le 2g_i/w,\qquad
  |\gamma_i-b'|\le g_i/w,\qquad
  [\,b(x),L_i(x)-M_i|x-x_i|\,]\subseteq K_x
                   \quad(a\le x\le z),                              \tag{1}
$$
其中 $K_x$ 为竖直截段，倒置的区间按空集计。

**证明。** 两组公共见证的斜率以及 $\gamma_i$ 都在 $[m(u,q),m(p,u)]$ 内，其长度为 $g_i(1/(x_i-x_p)+1/(x_q-x_i))\le 2g_i/w$。每张表超过四分之三来自公共集合，故上分位有此界。每侧至少一项公共见证的记录值不大于该侧中位数，沿其线段与基边用凸性即得 (1)。$\square$

<a id="compare"></a>

## 3　同一小段里，一对的中位数不超过另一对的上分位的常数倍

**定理 2。** 取一批上述合格对，所有 $x_i$ 落在一个长至多 $w$ 的区间，且 $r_i,t_i\ge w$。假设起点涉及至少两个细条。则同属一个方向 $e_i=e_j$ 的任意两对满足
$$
                              M_i\le 40 H_j .                        \tag{2}
$$
两对可以来自同一个细条，记录值可以有任意大的跨度。

**证明。** 写 $c(t)$ 为 $AZ$ 的直线，斜率为 $s_0$，$p_i=y_u-c(x_i)>0$，$E_i=p_i(1/r_i+1/t_i)$。因两种角窗测试，
$$
   s_0-p_i/t_i=m(u,Z)\le\gamma_i\le m(A,u)=s_0+p_i/r_i .
$$
右侧公共见证的斜率至多 $m(u,Z)$，左侧至少 $m(A,u)$。故
$$
                  |\gamma_i-s_0|\le E_i,\qquad E_i\le2M_i.          \tag{3}
$$
若 $x_i<x_j$ 且起点在不同细条，则较早起点在 $A$ 与较晚起点的弦上方，较晚起点在较早起点与 $Z$ 的弦上方。于是 $p_i\ge p_j r_i/r_j$ 且 $p_j\ge p_i t_j/t_i$。各横距比在 $[1/2,2]$ 内。若同条，经过任一别条起点作两次比较。故总有 $p_i\le4p_j$、$E_i\le8E_j$。

先取 $e_i=e_j=+$。在正向公共集合中存在同一个 $w'$ 使
$$
                   M_i\le d_i^+(w'),\qquad d_j^+(w')\le H_j .
$$
因为两种失败分别不超过各表长度的 $1/2$ 和 $1/4$，合计至多 $51J/64<J$。设 $h'=c(x_{w'})-y_{w'}\ge0$，非负性由 $w'$ 在 $uZ$ 的右延长线下方得到。则
$$
          d_i^+(w')=\gamma_i-s_0+{p_i+h'\over x_{w'}-x_i}.
$$
分式至多为对应 $j$ 分式的八倍。因此
$$
       M_i\le E_i+8(H_j+E_j)
                    \le 8H_j+16E_j\le40H_j .
$$
反向用 $h'=c(x_{w'})-y_{w'}\ge0$ 和
$d_i^-(w')=s_0-\gamma_i+(p_i+h')/(x_i-x_{w'})$，同证。$\square$

<a id="english"></a>

## English proof

For each good pair in the interior strips of a joint type take the two rank lists of Section 1. Each uses one window size class with ratio $17/16$. The forward list at $u$ starts just below the rank of $v$. The backward list at $v$ starts just above the rank of $u$, but measures slope from $u$. The common forward window at $Z$ and backward window at $A$ are included by 1093. Each fills at least $16/17$ of the corresponding list. Use the larger median, keeping just its side and class. Its upper quartile is fixed by this same information. Witnesses below the two medians and the common base give (1).

Let the starting abscissae be in an interval of length at most $w$, at distance at least $w$ from both extremes. Relative to the chord $AZ$ write $p_i$ for height and $E_i$ for the difference of the two chord slopes through the start. The pair tests give (3). Between distinct strips the ratios of heights are bounded by two by concavity. Within one strip compare through a different strip. Hence $p_i\le4p_j$ and $E_i\le8E_j$. On the same side the union of the two exceptional parts of the lists has size at most $51J/64$. One common witness is therefore at least the median for $i$ and at most the upper quartile for $j$. Its deficit relative to the extended chord is nonnegative. In the formula for the slope gap the fractional term grows by at most eight, giving (2) in either direction.
