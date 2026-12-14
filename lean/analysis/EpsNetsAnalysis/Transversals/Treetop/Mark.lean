module

public import EpsNetsAnalysis.Transversals.Treetop.Magnitude
public import EpsNetsAnalysis.Transversals.Treetop.Jet

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

namespace Choice

variable {H G : Gauge} {k : ℕ} {a b d z : Fin k} {p q x y r : ℝ}


def num (a : Fin k) : ℝ := a.val
def base (H : Gauge) (a : Fin k) := H.hi (8*(k-a.val))
def dist2 (a b : Fin k) := (num b-num a)^2
def time (H : Gauge) (a b : Fin k) := base H b * dist2 a b
def symbol (H : Gauge) (a : Fin k) : Mark := ⟨num a,(base H a)⁻¹,(H.r*base H a)⁻¹^2⟩

structure Ready (H : Gauge) (k : ℕ) : Prop where
  big : 100 ≤ H.r
  room : 100*(k:ℝ)^2 ≤ H.r

theorem rise (h : a < b) : 1 ≤ num b-num a := by
  rw [le_sub_iff_add_le',num,num]
  exact_mod_cast (show a.val+1 ≤ b.val from h)

theorem far (h : a ≠ b) : 1 ≤ |num b-num a| := by
  rcases lt_or_gt_of_ne h with e|e
  · exact (rise e).trans (le_abs_self _)
  rw [abs_sub_comm]
  exact (rise e).trans (le_abs_self _)

theorem lower (h : a ≠ b) : 1 ≤ dist2 a b := by
  have r := pow_le_pow_left₀ (by norm_num) (far h) 2
  rwa [one_pow,sq_abs] at r

theorem upper (a b : Fin k) : dist2 a b ≤ (k:ℝ)^2 := by
  have u : num a ≤ k := by unfold num;exact_mod_cast a.isLt.le
  have v : num b ≤ k := by unfold num;exact_mod_cast b.isLt.le
  have e : |num b-num a| ≤ k := abs_le.mpr
    ⟨by linarith [show 0 ≤ num b by unfold num;positivity],
     by linarith [show 0 ≤ num a by unfold num;positivity]⟩
  simpa [dist2] using pow_le_pow_left₀ (abs_nonneg _) e 2

theorem upper' (e : Ready H k) (a b : Fin k) : dist2 a b ≤ H.r / 100 := by
  linarith only [e.room,upper a b]

theorem base_one (H : Gauge) (a : Fin k) : 1 ≤ base H a := H.h1 _

theorem base_large (H : Gauge) (a : Fin k) : H.hi 8 ≤ base H a :=
  H.hm (by have := a.isLt;omega)

theorem base_pos (H : Gauge) (a : Fin k) : 0 < base H a := H.hp _

theorem base_next (H : Gauge) (h : a < b) : base H b * H.hi 8 ≤ base H a := by
  rw [base,← H.ha]
  exact H.hm (by have : a.val < b.val := h;have := b.isLt;omega)

theorem ge_time (H : Gauge) (h : a < b) : base H b ≤ time H a b :=
  le_mul_of_one_le_right (base_pos H b).le (lower h.ne)

theorem has_time (H : Gauge) (h : a < b) : 1 ≤ time H a b :=
  (base_one H b).trans (ge_time H h)

theorem horizon (e : Ready H k) (a b : Fin k) : time H a b ≤ H.hi (8*k+1) := by
  rw [time,H.hs]
  exact mul_le_mul (H.hm (by omega : 8*(k-b.val) ≤ 8*k))
    (by linarith [upper' e a b,H.pos]) (sq_nonneg _) (H.hp _).le

theorem small_symbol (h : Ready H k) (w : H.r ≤ G.r) (a : Fin k) :
    (symbol H a).Small G := by
  have m : num a ≤ (k:ℝ) := by unfold num;exact_mod_cast a.isLt.le
  have n : 1 ≤ (k:ℝ) := by exact_mod_cast (show 1 ≤ k by have := a.isLt;omega)
  refine ⟨up_pos (by simp [symbol,num]) (by
    change num a ≤ G.r
    nlinarith [h.room]),?_,?_⟩
  · exact (Low.inv (low_pos (base_one H a))).more (by decide)
  have f := one_le_mul_of_one_le_of_one_le H.one (base_one H a)
  exact ((Low.inv (G:=G) (low_pos f)).sq).more (by decide)

end Choice

end
end EpsNets3D.Transversals.Treetop
