module

public import EpsNetsAnalysis.Transversals.Tiers.Eliminate
public import EpsNetsAnalysis.Transversals.Tiers.Lower
public import EpsNetsAnalysis.Transversals.Tiers.Upper

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

theorem fractional (o : 1 ≤ r) (c : r < Fintype.card I)
    (d : k+r=Fintype.card I+1) (l : r ≤ k) :
    lp (Table I r) = ((Fintype.card I:ℝ)+1)/k := by
  obtain ⟨w,f,g⟩ := (solvable I r).optimal
  exact le_antisymm (lp_upper o c d) ((lp_lower f o c d l).trans_eq g)

/-- 全部层、全部变量。保留每个有相同覆盖模式的变量。 -/
theorem sharp_moments (o : 2 ≤ r) (d : k+r=Fintype.card I+1)
    (l : r+2 ≤ k ∨ (r=2 ∧ k=3)) :
    sa (Table I r) = k*((Fintype.card I:ℝ)+1)/crossing k ∧
    sdp (Table I r) = k*((Fintype.card I:ℝ)+1)/crossing k := by
  have a : (3:ℝ) ≤ k := by exact_mod_cast (show 3 ≤ k by omega)
  have b : (k:ℝ)+1 ≤ Fintype.card I := by exact_mod_cast (show k+1 ≤ Fintype.card I by omega)
  have t : (Fintype.card I:ℝ)+3 ≤ 2*k ∨ ((Fintype.card I:ℝ)=4 ∧ (k:ℝ)=3) := by
    exact_mod_cast (show Fintype.card I+3 ≤ 2*k ∨ (Fintype.card I=4 ∧ k=3) by omega)
  obtain ⟨w,Y,f,g,m⟩ := sdp_upper (show 1 ≤ r by omega) (by omega) d (crossover a b t).1
  apply identical f g m
  intro v Z e
  have h := combine e (q:=r) (by omega) le_rfl (n:=k-1) (by omega) (by omega)
  rw [Nat.cast_sub (by omega : 1 ≤ k),Nat.cast_one] at h
  rw [total]
  exact pair_cost a b t h (combine e (q:=r-1) (by omega) (by omega) (by omega) (by omega))
    (posT e.lo) (combined e.lo (by omega))

theorem four_cost (c : 4 ≤ Fintype.card I) :
    opt (Table I 2) = 3 ∧ lp (Table I 2) = ((Fintype.card I:ℝ)+1)/(Fintype.card I-1) ∧
    sa (Table I 2) = ((Fintype.card I:ℝ)-1)*(Fintype.card I+1)/crossing (Fintype.card I-1) ∧
    sdp (Table I 2) = ((Fintype.card I:ℝ)-1)*(Fintype.card I+1)/crossing (Fintype.card I-1) := by
  have e := fractional (r:=2) (I:=I) (by decide) (by omega) (k:=Fintype.card I-1) (by omega) (by omega)
  have h := sharp_moments (r:=2) (I:=I) (by decide) (k:=Fintype.card I-1) (by omega) (by omega)
  rw [Nat.cast_sub (by omega : 1 ≤ Fintype.card I),Nat.cast_one] at e h
  exact ⟨integral (by omega),e,h⟩

end
end EpsNets3D.Transversals.Tier
