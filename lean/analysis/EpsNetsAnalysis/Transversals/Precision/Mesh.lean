module

public import EpsNetsAnalysis.Transversals.Precision.Model

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


def mesh (m : ℕ) : ℝ := 1/2^(8*m+16)

theorem pos_mesh (m : ℕ) : 0 < mesh m := by unfold mesh;positivity

theorem mesh_bound (m : ℕ) : mesh m < 1/2^m := by
  exact one_div_lt_one_div_of_lt (by positivity)
    (pow_lt_pow_right₀ (by norm_num) (by omega))

theorem tiny_mesh (m : ℕ) : mesh m < 1 :=
  (mesh_bound m).trans_le (div_le_one_of_le₀ (one_le_pow₀ (by norm_num)) (by positivity))

theorem gap (a : ∃ z : ℤ,x*2^m=z) (b : 0 < x) : 1/2^m ≤ x := by
  obtain ⟨z,u⟩ := a
  have l : 0 < (z:ℝ) := u ▸ mul_pos b (by positivity)
  rw [div_le_iff₀ (by positivity),u]
  have v : 0 < z := by exact_mod_cast l
  exact_mod_cast (show 1 ≤ z by omega)

theorem separated (a : ∃ z : ℤ,x*2^m=z) (b : ∃ z : ℤ,y*2^m=z)
    (f : 0 ≤ s) (l : s ≤ mesh m) (g : 0 ≤ t) (v : t ≤ mesh m)
    (e : x+s=y+t) : s=t := by
  obtain ⟨i,r⟩ := a
  obtain ⟨j,h⟩ := b
  rcases lt_trichotomy x y with u|u|u
  · have q : (∃ z : ℤ,(y-x)*2^m=z) := ⟨j-i,by rw [sub_mul,h,r,Int.cast_sub]⟩
    linarith only [gap q (sub_pos.mpr u),mesh_bound m,e,g,l]
  · exact add_left_cancel (u ▸ e)
  have q : (∃ z : ℤ,(x-y)*2^m=z) := ⟨i-j,by rw [sub_mul,h,r,Int.cast_sub]⟩
  linarith only [gap q (sub_pos.mpr u),mesh_bound m,e,f,v]

theorem mesh_room (m : ℕ) : mesh m*(8*2^m) < 1/2^(5*m+3) := by
  unfold mesh
  rw [div_mul_eq_mul_div,one_mul,div_lt_div_iff₀ (by positivity) (by positivity),one_mul]
  rw [show (8:ℝ)=2^3 by norm_num,←pow_add,←pow_add]
  exact pow_lt_pow_right₀ (by norm_num) (by omega)

theorem jitter_test (p : Bits m x) (q : Bits m y) (a : 0 ≤ s) (b : s ≤ mesh m) :
    |(x+s-y)^2-(x-y)^2| < 1/2^(5*m+3) := by
  have u := abs_le.mp p.2
  have v := abs_le.mp q.2
  have r := b.trans (tiny_mesh m).le
  rw [show (x+s-y)^2-(x-y)^2=s*(2*x-2*y+s) by ring,abs_mul,abs_of_nonneg a]
  refine lt_of_le_of_lt (mul_le_mul b ?_ (abs_nonneg _) (pos_mesh _).le) (mesh_room m)
  have j : (1:ℝ) ≤ 2^m := one_le_pow₀ (by norm_num)
  exact abs_le.mpr ⟨by linarith,by linarith⟩

theorem preserve (p : Bits m x) (q : Bits m y) (f : Bits m t)
    (a : 0 ≤ s) (b : s ≤ mesh m) (h : (x-y)^2 ≠ t) :
    (x+s-y)^2 < t ↔ (x-y)^2 < t := by
  have l := abs_lt.mp (jitter_test p q a b)
  rcases lt_or_gt_of_ne h with r|r
  · have g : Bits (5*m+3) (t-(x-y)^2) :=
      (f.sub ((p.sub q).pow 2)).mono (by omega)
    exact iff_of_true (by linarith only [l.2,gap g.1 (sub_pos.mpr r)]) r
  have g : Bits (5*m+3) ((x-y)^2-t) :=
    (((p.sub q).pow 2).sub f).mono (by omega)
  exact iff_of_false (by linarith only [l.1,gap g.1 (sub_pos.mpr r)]) r.not_gt

end
end EpsNets3D.Transversals.Precision
