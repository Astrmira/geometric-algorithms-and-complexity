module

public import EpsNetsAnalysis.Transversals.Circle.Regular
public import EpsNetsAnalysis.Transversals.Circle.Bound

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {n m : ℕ} [NeZero n]

theorem polygon_lp (a : 0 < m) (l : 6*m < n) (h : n ≤ 6*(m+1)) :
    lp (ringCover (regular n)) = (n:ℝ)/(2*m+1) := by
  let R := ringCover (regular n)
  let w : Fin n → ℝ := fun _ => 1/(2*m+1)
  have e (i) : load (rev R) w i = 1 := by
    rw [load]
    change (∑ _ ∈ univ.filter (ringCover (regular n) i), (1:ℝ)/(2*m+1)) = 1
    rw [sum_const,size_block a l h, nsmul_eq_mul]
    push_cast
    field_simp
  have b : R = rev R := by
    funext i j
    exact propext ⟨Near.flip,Near.flip⟩
  have g (i) : 0 ≤ w i := by unfold w;positivity
  have f : Feasible R w := ⟨g,fun _ => (div_le_one (by positivity)).mpr (by
    linarith [Nat.cast_nonneg (α:=ℝ) m]),fun j => by rw [b,e]⟩
  have p : Packing R w := ⟨g,fun i => (e i).le⟩
  apply (f.equal p rfl (all _)).trans
  simp [w,div_eq_mul_inv]

theorem polygon_size {t : ℕ} (a : 0 < m) (l : 6*m < n) (h : n ≤ 6*(m+1))
    (b : t*(2*m+1) < n) (u : n ≤ (t+1)*(2*m+1)) :
    opt (ringCover (regular n)) = t+1 := by
  obtain ⟨S,g,s⟩ := (all (regular n)).attains
  have k := cardinal_lower (R:=ringCover (regular n)) (fun i => (size_block a l h i).le) g
  rw [Fintype.card_fin,s] at k
  have low : t < opt (ringCover (regular n)) := by
    by_contra! e
    exact b.not_ge (k.trans (Nat.mul_le_mul_right _ e))
  obtain ⟨x,v,r⟩ := (all (regular n)).optimal
  have q := rounding (reg_chart n) v
  rw [r,polygon_lp a l h] at q
  have hh : (n:ℝ)/(2*m+1) ≤ (t:ℝ)+1 := (div_le_iff₀ (by positivity)).mpr (by exact_mod_cast u)
  have w : (opt (ringCover (regular n)):ℝ) < (t:ℝ)+1+1 := by linarith
  have z : opt (ringCover (regular n)) < t+1+1 := by exact_mod_cast w
  omega

end
end EpsNets3D.Transversals.Circle
