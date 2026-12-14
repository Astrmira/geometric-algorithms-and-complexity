module

public import EpsNetsAnalysis.Transversals.Treetop.Mark
public import EpsNetsAnalysis.Transversals.Treetop.Answer

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

namespace Choice

variable {H G : Gauge} {k : ℕ} {a b d z : Fin k} {p q x y r : ℝ}


theorem ratio_iff (h : 0 < y) :
    Bend.Space H x y ↔ y+x ≤ |y-x| * H.r := by
  rw [Bend.Space,one_add_div h.ne',one_sub_div h.ne',abs_div,abs_of_pos h,div_mul_eq_mul_div,
    div_le_div_iff_of_pos_right h]

theorem far_left (e : 0 ≤ x) (h : 3*x ≤ y) (H : Gauge) : y+x ≤ |y-x| * H.r := by
  have p : 0 ≤ y-x := by linarith
  rw [abs_of_nonneg p]
  linarith only [h,e,mul_le_mul_of_nonneg_left H.large p]

theorem left_big (t : Ready H k) (_h : a < b) (e : d < b) (h₂ : z < d) :
    3*time H a b ≤ time H z d := by
  have p := base_pos H b
  have u : H.r ≤ H.hi 8 := by simpa using H.hm (show 1 ≤ 8 by decide)
  have q : 3*dist2 a b ≤ H.hi 8 := by linarith only [upper' t a b,u,H.pos]
  have l := (mul_le_mul_of_nonneg_left q p.le).trans (base_next H e)
  exact (show 3*time H a b ≤ base H d by unfold time; linarith only [l]).trans
    (ge_time H h₂)

theorem time_jump (h : a < b) (h' : d < b) (v : a ≠ d) :
    base H b ≤ |time H d b-time H a b| := by
  rw [time,time,← mul_sub,abs_mul,abs_of_pos (base_pos _ _)]
  apply le_mul_of_one_le_right (base_pos H b).le
  rw [dist2,dist2,sq_sub_sq,abs_mul,sub_sub_sub_cancel_left]
  have e := far (Ne.symm v)
  have g : 1 ≤ |num b-num d+(num b-num a)| :=
    (show 1 ≤ num b-num d+(num b-num a) by linarith only [rise h,rise h']).trans
      (le_abs_self _)
  exact one_le_mul_of_one_le_of_one_le g e

theorem space_pair (t : Ready H k) (h : a < b) (h' : d < z)
    (v : (a,b) ≠ (d,z)) : Bend.Space H (time H a b) (time H d z) := by
  rw [ratio_iff (zero_lt_one.trans_le (has_time H h'))]
  rcases lt_trichotomy b z with l|l|l
  · rw [add_comm,abs_sub_comm]
    exact far_left (zero_le_one.trans (has_time H h')) (left_big t h' l h) H
  · subst z
    have u : a ≠ d := by rintro rfl;exact v rfl
    have p := mul_le_mul_of_nonneg_right (time_jump (H:=H) h h' u) H.pos.le
    apply le_trans _ p
    rw [time,time,← mul_add]
    apply mul_le_mul_of_nonneg_left _ (base_pos _ _).le
    linarith only [upper' t a b,upper' t d b,H.pos]
  exact far_left (zero_le_one.trans (has_time H h)) (left_big t h l h') H

theorem space_unit (H : Gauge) (h : a < b) : Bend.Space H (time H a b) 1 := by
  rw [ratio_iff zero_lt_one,add_comm,abs_sub_comm]
  have p : H.r ≤ H.hi 8 := by simpa using H.hm (show 1 ≤ 8 by decide)
  exact far_left zero_le_one ((show 3*1 ≤ H.hi 8 by linarith [H.large]).trans
    ((base_large H b).trans (ge_time H h))) H

end Choice

end
end EpsNets3D.Transversals.Treetop
