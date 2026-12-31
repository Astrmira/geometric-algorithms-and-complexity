# 2406　逐点另选代数根，扣去仿射式后的宽度只有少数尺度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md) · [有限核验](../experiments/handbook_20261223/height_quantiles_and_affine_widths_of_algebraic_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一张统一的尺度表

设 $m$ 充分大，至多 $m^5$ 条有限行，每行给出 $x\in[-1,1]$ 上若干个复读数 $z$，同行的不同项横距至少 $1/m$。存在一份非零复多项式
$$
                    P(X,Z),\qquad \deg P\le D,\qquad P(x,z)=0
$$
对每项成立。系数任意。允许同一横坐标在不同行上选不同根，也允许同一行中的每个位置任意换根。设 $1\le D\le\sqrt m$。

**结论。** 可给全表列至多 $2D$ 个正数 $\lambda_j$。每行删至多 $3D^2$ 项。若余项至少 $D+1$ 个，则其最窄仿射带半宽
$$
                  V=\min_{a,b\in\mathbb C}\max_{\rm 余项}|z-ax-b|
$$
或者为零，或者有一个 $j$ 使
$$
                      m^{-CD}\lambda_j\le V\le m^{CD}\lambda_j .     \tag{1}
$$
$C$ 绝对。特别是所有非零宽度只需 $O(D^2\ln m)$ 个二进档。以下构造没有对判别式大小或不同根之间的距离作下界假设。

若 $P$ 不依赖 $Z$，每行本来至多 $D$ 项。以下令 $e=\deg_Z P\ge1$。设 $\mathcal L$ 为所有行内任意两项连出的复仿射式，不足两项的行跳过。若 $\mathcal L$ 为空则结论已成立。

<a id="s2"></a>

## 2　给每个根选一条最近的候选线

对 $\ell\in\mathcal L$ 写
$$
          P(X,\ell(X)+T)=\sum_{k=0}^e f_{\ell,k}(X)T^k ,
                 \qquad \deg f_{\ell,k}\le D .
$$
存在一个公共实数 $u\in[-1,1]$，记 $M=m^{100D}$，使

* $P(u,Z)$ 次数仍为 $e$，且 $\max_{[-1,1]}|f_{\ell,k}|\le M|f_{\ell,k}(u)|$ 对每个 $\ell,k$ 成立。
* 每两条候选线的差在 $[-1,1]$ 上最大模至多其在 $u$ 处模的 $M$ 倍。

取 $m^{30}$ 量级的等距网格。任一非零的上述一元式至多有 $D$ 个格点违反所需下界，否则用 $D+1$ 个此类点插值，基多项式绝对值和至多 $(D+1)(2m^{30})^D<M$。仅取至多 $\lfloor m^{30}\rfloor$ 个格点即可保证所用间距。每行项数至多 $2m+1$，故 $|\mathcal L|\le m^8$，连同所有两两差可一并避开。首项系数是其中一个 $f_{\ell,e}$。

记 $P(u,Z)$ 的全部根为 $\zeta_1,\ldots,\zeta_e$，计重数。对每个根选
$$
              c_j\in\mathcal L,\qquad
              |\zeta_j-c_j(u)|=\min_{\ell\in\mathcal L}|\zeta_j-\ell(u)|.
$$
这一步仅用候选线。$u$ 不必在任何一条行中。

<a id="s3"></a>

## 3　宽度一定靠近某个中心所测的最大距离

对原行任取至少 $D+1$ 个项，以下也适用于下一篇删项后的那一组。令 $\ell$ 经过这组横坐标最小和最大的两项。若 $V>0$，这组各项都满足 $|z-\ell(x)|\le2V$，因为在区间内线性内插端点误差不放大。

必有一个 $j$ 满足 $|\zeta_j-\ell(u)|\le M^4 V$。否则 $f_{\ell,0}(u)\ne0$，按 $P(u,\ell(u)+T)$ 的根分解得
$$
         |f_{\ell,k}(u)|\le |f_{\ell,0}(u)|\binom ek(M^4 V)^{-k}.
$$
在这组项上用 $P(x,z)=0$，于是 $|f_{\ell,0}(x)|$ 至多为
$$
          M |f_{\ell,0}(u)|\big((1+2/M^4)^e-1\big).
$$
再取任意 $D+1$ 项按横距插值到 $u$，放大至多 $M$ 倍，矛盾。

由 $c_j$ 的选择和第 2 节的差值控制，$\|c_j-\ell\|_\infty\le 2M^5 V$。故
$$
                 V\le R=\max_{\rm 这组}|z-c_j(x)|\le M^6 V .         \tag{2}
$$
此处 $j$ 在删项以后才选，下一篇会在选 $j$ 以前同时准备好删项。
