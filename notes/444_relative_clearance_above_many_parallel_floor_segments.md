# 444　水平底边逐段更换时，保留固定比例净空的紧界

2026-12-18 · [English proof](#english) · [共同基线](247_relative_clearance_along_input_edges.md#plane) · [端口递归](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sources)

<a id="main"></a>

## 1　每段上都可以另选近似

取 $n$ 条线段作部分仿射函数，$u$ 是下包络。另给 $b\le n$ 个两两分开的闭区间 $I_g$ 和各自的底边 $B_g$。每个 $B_g$ 是常数。在 $I_g$ 上在场名单非空且不变，$u>B_g$。固定 $0<c<1$，要求在每个区间上给出逐段仿射函数 $v$，满足
$$
                     B_g+c(u-B_g)\le v\le u.                     \tag{1}
$$
计所有区间合用的仿射片数，每片的定义域为区间。允许使用任意实系数和额外断点。

**定理 1。** 对每个固定 $c$，最坏最小片数为
$$
                      \Theta(n\alpha(n)).
$$
下界中所有上方线段都可取正斜率，左端点在同一条水平线上。所有底边严格在这条线之上。即使只要求在有限个指定横坐标满足 (1)，仍有同阶下界。若所有 $B_g$ 相同，由 247 对共同基线以上的正部分作近似，只需 $O_c(n)$ 片，包括按窗口分段的费用。

上界直接取 $u$，用[三阶序列上界](https://arxiv.org/abs/0807.0484)并加 $O(b)$ 个窗口端点。下面给出下界。

<a id="three"></a>

## 2　同一片不能接住三个取样点

先用可以倾斜的底边。设一串横标 $x_i$ 落在一个窗口中，$h_i=u(x_i)-B(x_i)>0$。若对其中任意 $x_i<x_j<x_k$ 都有
$$
 \frac{x_k-x_j}{x_k-x_i}h_i+
 \frac{x_j-x_i}{x_k-x_i}h_k<c h_j,                              \tag{2}
$$
则任一仿射函数最多在两个取样点满足 (1)。只要把两端上界代入中点处的仿射插值即可。

取 $Q>4/c$。若
$$
      x_i=t+K w_i^2,\qquad h_i=H w_i,\qquad
      t,K,H>0,\quad w_{i+1}>Q w_i>0,                            \tag{3}
$$
则 (2) 左边除以 $H$ 等于
$$
                    \frac{w_i w_k+w_j^2}{w_i+w_k}
                   \le w_i+w_j^2/w_k<2w_j/Q.
$$
这个严格余量允许有限次后续微扰。

<a id="table"></a>

## 3　把平方根尺度放进每个冻结行

采用 [321 §2](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md) 的表 $T(d,m)$。一个端口是 $m$ 个字母共同出发的位置。每个字母只在一枚端口出发，此后出现于 $d-1$ 个冻结行。行内按倒序取样。每个冻结行放在一个独占的非退化闭窗口内，取样点在开部。字母至少存活至自己的最后一个窗口结束，在下一个事件之前退场。若没有窗口，就在端口后退场。

更具体地，$d=1$ 时用两枚端口，无冻结行。$m=1$ 时用两枚单字母端口，每枚后接该字母的 $d-1$ 个单字母行。其余情形取内表 $A=T(d,m-1)$，记它有 $f$ 枚端口。取外表 $O=T(d-1,f)$，将每枚端口 $g=(v_{g1},\ldots,v_{gf})$ 换成一份 $A$，把 $v_{gi}$ 添到副本第 $i$ 枚端口的末尾。整个副本之后加一行 $(v_{g1},\ldots,v_{gf})$，旧外表冻结行照留。

**归纳要求。** 先用 $x>0$，线段从横轴出发。给任意 $0<\lambda_1<\cdots<\lambda_m$、误差 $\eta>0$ 和间隔 $G>1$。每枚端口的第 $j$ 条斜率在 $\lambda_j$ 的 $\eta$ 邻域内且为正。每枚端口时刻同别的端口及任何窗口中时刻的大数比小数都超过 $G$。每行有正斜率基线 $B(x)=L_g x$，整窗上 $u>B$，各指定字母在各自取样点严格获胜，且 (2) 成立。基例把时刻依次拉开，单字母窗口取低于该线段的正斜率基线即可。

**两份表。** 置 $L=\lambda_m$。以足够小的误差实现内表，使其斜率全小于某个 $L'<L$。取内表间隔
$$
           G_A>\max\{4G,4Q\},\qquad L(1-2/G_A)>L'.
$$
用共同正比例缩放横纵坐标到时刻不超过一。设端口时刻为 $X_1,\ldots,X_f$。取充分小的 $\varepsilon<1/4$，使端口改在 $(1\pm\varepsilon)X_i$ 内仍保持所有严格比较、全窗正净空和 (2)。保留的间隔可要求超过 $G_A/2$。

以 $X_i$ 为目标斜率递归实现外表。取充分小的 $\delta>0$，再取外表误差充分小，使各组实际斜率 $a_{gi}$ 满足
$$
  0<a_{gi}<2,\quad a_{g,i+1}>Q a_{gi},\quad \delta a_{gi}<\eta,
  \qquad
  \left|\frac{a_{gi}}{1+\delta a_{gi}/L}-X_i\right|
                    <\varepsilon X_i/2.
$$
另要求 $\delta/L<1/(8G)$，外表间隔 $G_O>100 G L/(\delta X_1)$。这些要求可在知道外表实际时刻前给出。

**扰动。** 外端口时刻为 $t_g$。将外字母的支撑换为
$$
      F_{gi}(x)=Lx+\delta\left(a_{gi}(x-t_g)
                                    +\frac{\xi t_g}{a_{gi}}\right),
                              \qquad \xi>0 .                      \tag{4}
$$
先固定外表，再取同一个充分小的 $\xi$。令 $r_g=\delta t_g/L$。新零点为
$$
     s_{gi}=r_g\,\frac{a_{gi}-\xi/a_{gi}}{1+\delta a_{gi}/L}.
$$
把内表第 $i$ 枚端口移到 $s_{gi}/r_g$，再把副本横纵都乘 $r_g$。端口于是完全吻合。新冻结行取底边 $Lx$，取样时刻为
$$
                       q_{gi}=t_g(1+\xi/a_{gi}^2).
$$
顺序恰是倒序。可取小闭窗口包住这些点且包含于 $(t_g,2t_g)$。副本时刻不超过 $2r_g$，新窗口与端口相隔超过 $G$。整个替换包位于 $[r_g X_1/2,2t_g]$，故与旧外窗口及其他替换包的次序和所需间隔均保留。

**三处核对。**

- 在旧外窗口，对底边也作 $B\mapsto Lx+\delta B$。$\xi=0$ 时净空统一乘 $\delta$。取充分小的正 $\xi$ 保留所有严格关系。窗口中没有内副本字母。
- 在内窗口，已开始的本组外字母有 $s_{gi}\le 2x/G_A$，故高度至少 $L(1-2/G_A)x>L'x$。更早组的在场外字母高于 $Lx$。故内窗口原有性质全保留。
- 在新窗口，本组外字母都高于 $Lx$。早组在场字母在 $x=t_g$ 与 $Lx$ 有严格正距，后组还未开始。把窗口随 $\xi$ 缩向 $t_g$，便无早组干扰。在 $q_{gi}$，任一同组 $j\ne i$ 的额外高度为
$$
       F_{gj}(q_{gi})-F_{gi}(q_{gi})=
       \delta\xi t_g\,\frac{(a_{gj}-a_{gi})^2}{a_{gi}^2 a_{gj}}>0 .
$$
此处净空恰为 $2\delta\xi t_g/a_{gi}$。用 $w_i=1/a_{gi}$ 按取样顺序读即得 (3)。

这里先选时刻和窗口，再在相邻事件之间选右端点。同端口零点的最后分开也只需有限个严格不等式。归纳完成。

<a id="horizontal"></a>

## 4　把底边同时变成水平线

按 [321 §5](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count)，端口数 $s=s_d(m)$，字母数 $n_d=ms$，冻结行数最多 $d^2 s$。取 $m=4d^2$，有至多 $n_d/4$ 个窗口和 $(d-1)n_d$ 个取样点。取 $n_d\le n$ 的最大 $d$，则 $\alpha(n)\le d+3$ 对充分大 $n$ 成立。将 $\lfloor n/n_d\rfloor$ 份副本用绕原点的正比例伸缩分开到互不交叠的横区间，多余线段放在其他地方。

在正半轴作
$$
                     X=-1/x,\qquad Z=z/x .
$$
这把 $a(x-s)$ 变成 $a+asX$，把所有底边变成水平线。直线、每根竖线上的上下次序与比例都保留，故 (1) 在任意仿射片上的可行性双向保持。(2) 是严格的三点弦比较，同样保留。令窗口端点和全部取样点避开排列事件。对每个取样点还可取一个小开邻域，使从任意三个不同邻域各取一点时仍有 (2)。有限项严格性保证这一点。

每片至多负责两点即得下界。还可令所有底边高度互异，只需在各自窗口作充分小的竖向平移。$\square$

底边本身在各窗口内都是直的，且可以彼此平行。变化来自不同窗口所用的高度。下一篇区分原边所在整张面与真正被原边穿过的通道。

<a id="english"></a>

## English proof

### 1. The quantity being approximated

Let $u$ be the lower envelope of $n$ affine functions on closed intervals. On each of $b\le n$ pairwise separated closed windows $I_g$ the active set is nonempty and constant. Give each window a constant floor $B_g<u$. Fix $0<c<1$. We count interval pieces of a piecewise affine function satisfying
$$
                       B_g+c(u-B_g)\le v\le u.                   \tag{1}
$$

**Theorem 1.** The worst minimum number of pieces is $\Theta(n\alpha(n))$. The lower example has positive slopes, all left endpoints on one horizontal line strictly below the floors, and needs only finitely many tests of (1). With one common floor, [247](247_relative_clearance_along_input_edges.md#plane) gives $O_c(n)$ by restricting to positive parts above the floor and splitting at the window endpoints.

For the upper bound take $u$ itself and apply the [order-three sequence bound](https://arxiv.org/abs/0807.0484), adding $O(b)$ splits. For the lower bound temporarily allow affine floors. Write $h_i=u(x_i)-B(x_i)$ at the test positions of one window. We will have, for every triple $x_i<x_j<x_k$,
$$
     \frac{(x_k-x_j)h_i+(x_j-x_i)h_k}{x_k-x_i}<c h_j .          \tag{2}
$$
Interpolation shows that no affine function meets (1) at all three positions. Choose $Q>4/c$. A sufficient pattern is
$$
         x_i=t+K w_i^2,\qquad h_i=H w_i,\qquad
               t,K,H>0,\qquad w_{i+1}>Q w_i>0.                 \tag{3}
$$
Indeed the interpolated value divided by $H$ is $(w_i w_k+w_j^2)/(w_i+w_k)<2w_j/Q$.

### 2. The recursive table

We recall [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction). The events of $T(d,m)$ are ports of $m$ letters each and frozen rows, which we read backwards. Each letter starts at one port and occurs in $d-1$ subsequent frozen rows. The rows have separate closed windows with tests in their interiors. A letter expires in the gap following its last window, or just after its port if unused. For $d=1$ use two ports with no rows. For $m=1$ use two one-letter ports each followed by $d-1$ copies of that letter. Otherwise let $A=T(d,m-1)$ have $f$ ports. In $O=T(d-1,f)$ replace each port $g=(v_{g1},\ldots,v_{gf})$ by a copy of $A$, appending $v_{gi}$ to port $i$ of the copy. Add the frozen row $(v_{g1},\ldots,v_{gf})$ immediately after this copy. Retain all old frozen rows.

We claim the following for any $0<\lambda_1<\cdots<\lambda_m$, tolerance $\eta>0$ and $G>1$. Use positive times. The letters of each port start together on the horizontal axis with positive slopes within $\eta$ of the respective targets. Each port time and any other port time or any point of any window differ by a factor greater than $G$. On each window the floor is $L_g x$ with $L_g>0$, the clearance is strictly positive throughout, the prescribed letters win strictly at the tests, and (2) holds. The base cases follow by spacing the times and putting a sufficiently low positive-slope floor below each singleton.

Set $L=\lambda_m$ and choose $\lambda_{m-1}<L'<L$. Realize $A$ with slopes below $L'$ and separation $G_A>\max(4G,4Q)$ so large that $L(1-2/G_A)>L'$. Rescale both coordinates by the same positive factor to put all times at most one. Let the ports be at $X_1,\ldots,X_f$. Fix $\varepsilon<1/4$ so that moving these times by relative errors below $\varepsilon$ preserves all strict inequalities and separation by $G_A/2$. Positivity on closed windows has a uniform margin.

Use targets $X_i$ for the outer table. Choose $\delta>0$ sufficiently small, then the outer tolerance small enough that the slopes $a_{gi}$ satisfy
$$
 0<a_{gi}<2,\qquad a_{g,i+1}>Q a_{gi},\qquad \delta a_{gi}<\eta,
 \qquad \left|\frac{a_{gi}}{1+\delta a_{gi}/L}-X_i\right|
                                               <\varepsilon X_i/2.
$$
Require $\delta/L<1/(8G)$ and outer separation $G_O>100GL/(\delta X_1)$. All these choices precede the outer realization.

### 3. A reciprocal perturbation

For an outer port at $t_g$ replace its lines by
$$
 F_{gi}(x)=Lx+\delta\left(a_{gi}(x-t_g)+\xi t_g/a_{gi}\right) ,
                      \qquad \xi>0.                              \tag{4}
$$
Choose one sufficiently small $\xi$ after realizing $O$. Write $r_g=\delta t_g/L$. The new roots are
$$
               s_{gi}=r_g\frac{a_{gi}-\xi/a_{gi}}{1+\delta a_{gi}/L}.
$$
Move inner port $i$ to $s_{gi}/r_g$, then scale both coordinates of the copy by $r_g$. The new frozen row has floor $Lx$ and tests $q_{gi}=t_g(1+\xi/a_{gi}^2)$ in reverse order. A small closed window in $(t_g,2t_g)$ contains them. All copy times are at most $2r_g$, so separation from this window exceeds $G$. The replacement lies in $[r_g X_1/2,2t_g]$, preserving the order and required separation across replacements and old outer windows.

On an old outer window replace $B$ by $Lx+\delta B$. At $\xi=0$ this multiplies all clearances by $\delta$. A small positive $\xi$ preserves every strict comparison. No inner letter is present there. At an inner test or anywhere in its window every already started outer letter of this group has $s_{gi}\le 2x/G_A$, hence height at least $L(1-2/G_A)x>L'x$. Earlier active groups are above $Lx$. This preserves the inner windows.

On the new window the whole group is above $Lx$. Earlier active groups have strictly positive excess over $Lx$ at $t_g$ even at $\xi=0$, and later groups have not started. Shrink the window towards $t_g$ with $\xi$. At the designated position,
$$
 F_{gj}(q_{gi})-F_{gi}(q_{gi})
       =\delta\xi t_g\frac{(a_{gj}-a_{gi})^2}{a_{gi}^2 a_{gj}}>0
                         \quad(j\ne i).
$$
The clearance there is $2\delta\xi t_g/a_{gi}$. Thus $w=1/a_{gi}$ in test order gives (3). Choose expiration times in the event gaps. This proves the induction. The coincident starts within a port may now be separated slightly along the axis.

### 4. Parallel floors

By [321 §5](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count), with $s=s_d(m)$ ports there are $n_d=ms$ letters and at most $d^2s$ rows. Take $m=4d^2$. We have at most $n_d/4$ windows and $(d-1)n_d$ tests. For the largest $d$ with $n_d\le n$ we have $\alpha(n)\le d+3$ for sufficiently large $n$. Use $\lfloor n/n_d\rfloor$ disjoint copies, separated by positive dilations about the origin, and pad with unused segments.

The map $X=-1/x,\ Z=z/x$ on $x>0$ takes $a(x-s)$ to $a+asX$ and each floor to a horizontal segment. It preserves straightness and vertical order and ratios, so both (1) on affine pieces and the strict chord comparison (2) are preserved. The tests can avoid arrangement events. They even have small open neighborhoods such that any choice from three different neighborhoods in a window still satisfies (2). Each affine piece accounts for at most two tests. Small independent vertical perturbations of the floors can make their heights distinct. $\square$
