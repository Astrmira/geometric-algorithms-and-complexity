module

public import EpsNetsAnalysis.Transversals.Treetop.Size

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


open Bend

def lowScale (m : ℕ) (h : 4 ≤ m) : Gauge :=
  ⟨(m:ℝ)^5,by
    exact_mod_cast (show 4 ≤ m^5 by have := Nat.pow_le_pow_left h 5;omega),4000⟩

def highScale (n : ℕ) (h : 4 ≤ n) : Gauge :=
  ⟨(n:ℝ)^200000,
    (show 4 ≤ (n:ℝ) by exact_mod_cast h).trans
      (le_self_pow₀ (by norm_cast;omega) (by decide)),1000⟩

namespace Size

variable (h : Size k m n)
include h

theorem huge : 100*(m:ℝ) ≤ (m:ℝ)^5 := by
  have e : 100 ≤ (m:ℝ)^4 := by
    have t := Nat.pow_le_pow_left h.many 4
    exact_mod_cast (show 100 ≤ m^4 by omega)
  rw [show (m:ℝ)^5 = (m:ℝ)^4*m by ring]
  exact mul_le_mul_of_nonneg_right e (by positivity)

theorem stage : Choice.Ready (lowScale m h.many) k := by
  have w : 4 ≤ (m:ℝ) := by exact_mod_cast h.many
  have s : (k:ℝ)^2 ≤ m := by exact_mod_cast h.branching
  exact ⟨(show (100:ℝ) ≤ 100*m by linarith).trans h.huge,
    (mul_le_mul_of_nonneg_left s (by norm_num)).trans h.huge⟩

theorem poly {e : ℕ} (w : e ≤ 40000 * Nat.log m n) :
    (lowScale m h.many).hi e ≤ (highScale n h.nbig).r := by
  have q : (m:ℝ)^Nat.log m n ≤ n := by
    exact_mod_cast Nat.pow_log_le_self m (show n ≠ 0 by have := h.nbig;omega)
  have a : 1 ≤ (m:ℝ) := by exact_mod_cast (show 1 ≤ m by have := h.many;omega)
  change ((m:ℝ)^5)^e ≤ (n:ℝ)^200000
  rw [← pow_mul]
  refine le_trans ?_ (pow_le_pow_left₀ (by positivity) q 200000)
  rw [← pow_mul]
  exact pow_le_pow_right₀ a (by omega)

theorem forest :
    Forest (lowScale m h.many) (highScale n h.nbig)
      (clock (k:=k) (c:=width m n) (lowScale m h.many)) m := by
  have x := h.logpos
  have y := h.high.trans h.height
  have z := h.axes
  refine ⟨⟨h.stage.big,le_refl _⟩,?_,clock_start _,
    fun e => (clock_bound h.stage e).trans (h.poly (by omega)),h.poly (by omega),?_⟩
  · exact (show (m:ℝ) ≤ 100*m by linarith [Nat.cast_nonneg (α:=ℝ) m]).trans h.huge
  apply h.poly
  change 2 * 4000 * Fintype.card (Axis k (width m n)) + 41 ≤ _
  omega

theorem room :
    (Fintype.card (Sites k m (reps k m n)):ℝ) ≤ (highScale n h.nbig).r := by
  rw [card_sites]
  have r : reps k m n * block k m ≤ n+n :=
    (Size.upper (m:=m) (n:=n) (k:=k)).trans (Nat.add_le_add_left h.block_le n)
  have s : (↑(reps k m n * block k m):ℝ) ≤ (n:ℝ)+n := by exact_mod_cast r
  have q : (4:ℝ) ≤ n := by exact_mod_cast h.nbig
  exact s.trans ((show (n:ℝ)+n ≤ (n:ℝ)^2 by nlinarith).trans
    (pow_le_pow_right₀ (by linarith) (by decide : 2 ≤ 200000)))

end Size

end Levels

end
end EpsNets3D.Transversals.Treetop
