# 点集的直径与最小间距怎样限制球强网

研究笔记 68，2026-12-12。使用[笔记 67 的单尺度熵上界](67_entropy_ball_nets.md)及[四维半空间表](41_simultaneous_strong_nets.md)。三维下界多用了一次[球的短坐标构造](48_short_integer_ball_grid.md)。

## 1. 结果

对 $n\ge2$ 个互异点 $P\subset\mathbb R^d$，定义
$$
         \sigma(P)=\frac{\operatorname{diam}(P)}
                     {n^{1/d}\min_{p\ne q}\|p-q\|}.
$$
由体积比较，$\sigma(P)$ 至少是一个仅依赖维数的正常数。对实数 $r\ge1$，记 $F_d(n,r,S)$ 为所有满足 $\sigma(P)\le S$ 的 $n$ 点样本中，门槛 $1/r$ 下最小球强网大小的上确界。以下常数只依赖维数。

**定理.** 对固定 $d\ge4$，存在 $S_d\ge1$，使得对所有 $S\ge S_d$、$r\ge1$ 和 $n\ge2$，
$$
        F_d(n,r,S)=\Theta_d\left(
          \min\left\{n,\ r\big(1+\min\{\ln r,\ln S\}\big)\right\}\right).
                                                                     \tag{1}
$$
三维中有
$$
 \begin{aligned}
 c_3\min\{n,\ r(1+\min\{\ln r,\sqrt{\ln S}\})\}
       &\le F_3(n,r,S)\\
       &\le C_3\min\{n,\ r(1+\min\{\ln r,\ln S\})\}.                 \tag{2}
 \end{aligned}
$$
下界可用整点，所有下界的见证测试均严格分开球内外。特别地，在四维及以上，若 $n\gtrsim r\ln r$，要实现 $r\ln r$ 阶的强网，归一化间距比 $\sigma(P)$ 必须至少按 $r$ 的某个正幂增长，且某个固定正幂已经足够。三维中本笔记在 $\sqrt{\ln S}$ 与 $\ln S$ 之间留下了差距。

上界均为[笔记 67 式 (9)](67_entropy_ball_nets.md)的直接推论。

## 2. 一个局部样本需要多少空间

令局部参数为 $K=2^t,\ t\ge2$。要有恰好 $m=(t+3)K/4$ 个点，一族有限测试球，各至少含 $m/K$ 个点，命中它们需要至少 $m/2$ 点。再加以下几何要求。

* 样本点之间的距离至少为四，任何点与任何测试球面的距离至少为二。
* 点和整个测试球都装在半径 $B_t$ 的球中。所需 $B_t$ 可取
$$
        B_t\le
          \begin{cases}
             2^{C t}   & d\ge4,\\
             2^{C t^2} & d=3 .
          \end{cases}                                               \tag{3}
$$

**四维。** 用[笔记 41 §§2–3](41_simultaneous_strong_nets.md)中的二进表和 $p_R,a_{s,u}$，与该笔记一样写 $D=4^t$。数据先缩为 $\delta p_R$，$\delta=1/(1024D^5)$。对格 $(s,u)$ 用球心和平方半径
$$
             c=\frac{a_{s,u}}{2\delta},\qquad
             \rho^2=\|c\|^2-9X_s^2>0 .
$$
平方半径减平方距离等于 $F_R-\delta^2\|p_R\|^2$。该笔记已给出 $\|p_R\|\le32D^4$，且在关联、非关联时分别有 $F_R>1$、$F_R<-1$。所以余量绝对值大于 $1/2$。所有点及球心的坐标分子和二进分母均为 $2^{O(t)}$，半径也至多为 $2^{O(t)}$。点不同且有共同二次幂分母。用平方余量除以半径加球心到点的距离，再适当统一放大到整点，即得到第一行。高维将点和球心补零即可。

**三维。** [笔记 48](48_short_integer_ball_grid.md)的全部点、球心和平方半径是 $O(t^2)$ 位整数，平方余量绝对值至少为一。同理统一放大即得第二行。两个构造都只留横纵块号均为偶数的标签点。选作测试的是至少含 $m/K$ 个标签的格子球，由相同的[路径分割](40_quadratic_euclidean_self_cover.md)得到 $m/2$ 下界。

## 3. 复制、补足总点数与最小间距

先取
$$
                      K\le r/8,\qquad t\le n/r,\qquad t\ge2.
$$
在边长 $4B_t$ 的格盒内各放一份局部样本，球和点都以盒心为基准居中。用 $q=\lfloor r/(4K)\rfloor$ 份，将这些格盒按每轴至多 $\lceil q^{1/d}\rceil$ 个排列。盒心可取整点。各盒测试球之间互不相交。原始点总数为
$$
        M=qm\le r(t+3)/16\le n,
                 \qquad q\ge r/(8K).
$$
把 $n$ 个点尽量均匀地分给这 $M$ 个原始点。每个原始点用半径一的小球内的一团点替换，点数是 $\lfloor n/M\rfloor$ 或 $\lceil n/M\rceil$。用同一个细网格放置，间距至少为 $c_d(M/n)^{1/d}$。具体可取 $J=\lceil\lceil n/M\rceil^{1/d}\rceil$，用 $\{0,\ldots,J-1\}^d/(2dJ)$ 中的所需点平移过去。所有点统一放大 $2dJ$ 倍成为整点，间距比不变。

原有的球内外关系不变。每个测试球现在至少含
$$
           \frac mK\left\lfloor\frac nM\right\rfloor
                         \ge\frac{n}{2qK}\ge\frac{2n}{r}
$$
个点。把选中的点投回原位置，得到每份样本各自的网。于是选点数至少为
$$
                  qm/2\ge r(t+3)/64 .                              \tag{4}
$$
整个样本在统一放大前直径为 $O_d(B_t q^{1/d})$，最小距离至少为 $c_d(M/n)^{1/d}$。因此
$$
                       \sigma(P)\le C'_d B_t/m^{1/d}
                                      \le C'_d B_t.                \tag{5}
$$
这里的复制不会使归一化间距比额外依赖于 $n$ 或份数 $q$。

## 4. 选取参数

常数级的 $\sigma$ 上限就能得到 $\Omega_d(\min(n,r))$ 的基本下界。取 $q_0=\max(1,\lfloor\min(n,r)/4\rfloor)$，把 $n$ 点均分到 $q_0$ 个单位球内，球心放在间隔为四的整数格上。每个球至少有 $n/r$ 个点。用第 3 节的小格放点可保证 $\sigma(P)\le C''_d$。每个球都必须命中。

取 $S_d$ 足够大以容纳基本构造。令 $e=1$（$d\ge4$）或 $e=2$（$d=3$）。在 (3) 中增大 $C$ 以吸收 (5) 的系数，得到 $\sigma(P)\le 2^{C t^e}$。若
$$
      t=\left\lfloor\min\left\{\log_2(r/8),\ n/r,\
                        \big((\log_2 S)/C\big)^{1/e}\right\}\right\rfloor
$$
至少为二，就用 (4)。若小于二，欲证下界至多为基本下界的常数倍。两者合并证明 (1) 和 (2)。

## 5. 一个直接的整数坐标推论

当 $d\ge4$，设 $A\ge C_d n^{1/d}$，将样本限制在 $\{0,\ldots,\lfloor A\rfloor\}^d$ 内。最坏命中数为
$$
     \Theta_d\left(\min\left\{ n,\
                    r\left(1+\ln\min\{r,A/n^{1/d}\}\right)\right\}\right).
$$
上界用最小距离至少一及直径至多 $\sqrt d A$。下界用第 3 节的整点方案，其各轴实际跨度至多 $O_d(B_t q^{1/d}(n/M)^{1/d})\le O_d(B_t n^{1/d})$。把第 4 节中的 $S$ 换成 $A/n^{1/d}$，调大常数 $C$ 后各轴均放得下，最后整体作整数平移即可。三维也有相应的 (2) 型上下界。
