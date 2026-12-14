module

public import EpsNetsAnalysis.Transversals.Treetop.Mark

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

namespace Choice

variable {H G : Gauge} {k : ℕ} {a b d z : Fin k} {p q x y r : ℝ}


def ratio (H : Gauge) (a b d : Fin k) := time H a b / base H d
def gap (H : Gauge) (p q : ℝ) (a b d : Fin k) :=
  dist2 a d - p*ratio H a b d + q*(ratio H a b d / H.r)^2

theorem nonneg (H : Gauge) (a b d : Fin k) : 0 ≤ ratio H a b d :=
  div_nonneg (mul_nonneg (base_pos H b).le (sq_nonneg _)) (base_pos H d).le

theorem before (t : Ready H k) (h : d < b) (a : Fin k) : ratio H a b d ≤ 1/100 := by
  rw [ratio,div_le_iff₀ (base_pos H d)]
  have p : H.r ≤ H.hi 8 := by simpa using H.hm (show 1 ≤ 8 by decide)
  have q : dist2 a b*100 ≤ H.hi 8 := by linarith only [upper' t a b,p]
  have c := mul_le_mul_of_nonneg_left q (base_pos H b).le
  unfold time
  linarith only [c,base_next H h]

theorem at_high (H : Gauge) (a b : Fin k) : ratio H a b b = dist2 a b := by
  exact mul_div_cancel_left₀ _ (base_pos H b).ne'

theorem after (h : a < b) (e : b < d) (H : Gauge) :
    4*H.r^2 ≤ ratio H a b d := by
  rw [ratio,le_div_iff₀ (base_pos H d),mul_comm]
  apply le_trans _ ((base_next H e).trans (ge_time H h))
  apply mul_le_mul_of_nonneg_left _ (base_pos _ _).le
  have f : 4*H.r^2 ≤ H.hi 3 := by
    change 4*H.r^2 ≤ H.hi (2+1)
    rw [H.hs,hi,mul_comm]
    exact mul_le_mul_of_nonneg_left H.large (sq_nonneg H.r)
  exact f.trans (H.hm (by decide))

theorem part (H : Gauge) (h : 0 ≤ r) (e : r ≤ H.r/100) (v : |q-1| ≤ H.lo 11) :
    |q*(r/H.r)^2| ≤ 1/1000 := by
  have g := sub_bound (a:=10) v
  have c : r/H.r ≤ 1/100 := (div_le_iff₀ H.pos).mpr (by linarith)
  rw [abs_mul,abs_of_nonneg (show 0 ≤ q by linarith [g.1]),abs_of_nonneg (sq_nonneg _)]
  linarith only [mul_le_mul g.2 (pow_le_pow_left₀ (div_nonneg h H.pos.le) c 2)
    (sq_nonneg _) (by norm_num)]

theorem gap_low (t : Ready H k) (h : d < b) (a : Fin k)
    (u : |p-1| ≤ H.lo 11) (v : |q-1| ≤ H.lo 11) :
    |gap H p q a b d - dist2 a d| ≤ 1/16 := by
  have r := nonneg H a b d
  have m := before t h a
  have g := sub_bound (a:=10) u
  have l := mul_le_mul g.2 m r (by norm_num)
  have z := abs_le.mp (part H r (show ratio H a b d ≤ H.r/100 by linarith [t.big]) v)
  have s := mul_nonneg (by linarith [g.1] : 0 ≤ p) r
  unfold gap
  exact abs_le.mpr ⟨by linarith only [l,z.1],by linarith only [s,z.2]⟩

theorem gap_high (t : Ready H k) (a b : Fin k)
    (u : |p-1| ≤ H.lo 11) (v : |q-1| ≤ H.lo 11) :
    |gap H p q a b b| ≤ 1/16 := by
  have r := show 0 ≤ dist2 a b from sq_nonneg _
  have z := part H r (upper' t a b) v
  have e : |p-1| * dist2 a b ≤ 1/100 := by
    apply le_trans (mul_le_mul (u.trans (H.lm (show 1 ≤ 11 by decide))) (upper' t a b)
      r (H.lp _).le)
    rw [← mul_div_assoc,H.spread 0,H.lz]
  rw [gap,at_high,show dist2 a b - p*dist2 a b = -((p-1)*dist2 a b) by ring]
  refine (abs_add_le _ _).trans ?_
  rw [abs_neg,abs_mul,abs_of_nonneg r]
  linarith only [e,z]

theorem gap_after (h : a < b) (e : b < d) (u : |p-1| ≤ H.lo 11) (v : |q-1| ≤ H.lo 11) :
    dist2 a d ≤ gap H p q a b d := by
  have m := nonneg H a b d
  have y := mul_le_mul_of_nonneg_right (sub_bound (a:=10) v).1
    (sq_nonneg (ratio H a b d/H.r))
  have x := mul_le_mul_of_nonneg_right (sub_bound (a:=10) u).2 m
  have z : 2 * ratio H a b d ≤ 1/2*(ratio H a b d/H.r)^2 := by
    rw [div_pow,← mul_div_assoc,le_div_iff₀ (pow_pos H.pos _)]
    linarith only [mul_le_mul_of_nonneg_left (after h e H) m]
  unfold gap
  linarith

end Choice

end
end EpsNets3D.Transversals.Treetop
