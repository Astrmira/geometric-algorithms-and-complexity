module

public import EpsNetsAnalysis.Transversals.Tiers.Mass

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

theorem weights (h : v+u=x+1) (o : 0 < x) (g : 0 ≤ u) (k : 0 < v) (f : u ≤ v)
    (l : x*(1-y) ≤ (v-1)*a) (b : x*(1-z) ≤ v*a) (d : y+z ≤ t) (m : 0 ≤ z) :
    (x+1)/v ≤ a+t := by
  rw [div_le_iff₀ k]
  apply le_of_mul_le_mul_left _ o
  linarith only [mul_le_mul_of_nonneg_left l k.le,mul_le_mul_of_nonneg_left b g,
    mul_le_mul_of_nonneg_left d (mul_nonneg o.le k.le),
    mul_nonneg (mul_nonneg o.le (sub_nonneg.mpr f)) m,congrArg (x*·) h,
    congrArg ((v*a)*·) h]

theorem lp_lower (f : Feasible (Table I r) w) (o : 1 ≤ r) (c : r < Fintype.card I)
    (d : k+r=Fintype.card I+1) (l : r ≤ k) :
    ((Fintype.card I:ℝ)+1)/k ≤ ∑ i,w i := by
  have h : (k:ℝ)+r=Fintype.card I+1 := by exact_mod_cast d
  have t : 0 < (Fintype.card I:ℝ) := by exact_mod_cast (show 0 < Fintype.card I by omega)
  have l1 : 1 ≤ k := o.trans l
  have a := load_top f o le_rfl (k:=k-1) (by omega)
  rw [Nat.cast_sub l1,Nat.cast_one] at a
  rw [total]
  have v : (r:ℝ) ≤ k := by exact_mod_cast l
  have p : 0 < (k:ℝ) := by positivity
  rcases o.eq_or_lt with e|e
  · obtain ⟨i⟩ := Fintype.card_pos_iff.mp (show 0 < Fintype.card I by omega)
    have z := f.hit (.inl i)
    rw [core_load] at z
    have u : k=Fintype.card I := by omega
    apply weights h t (Nat.cast_nonneg _) p v a (z:=0) _ _ le_rfl
    · simpa [u] using mul_le_mul_of_nonneg_left z t.le
    rw [add_zero]
    exact sum_le_univ_sum_of_nonneg fun i => f.lo _
  exact weights h t (Nat.cast_nonneg _) p v a
    (load_top f (q:=r-1) (by omega) (by omega) (by omega))
    (combined f.lo (by omega)) (posT f.lo)

end
end EpsNets3D.Transversals.Tier
