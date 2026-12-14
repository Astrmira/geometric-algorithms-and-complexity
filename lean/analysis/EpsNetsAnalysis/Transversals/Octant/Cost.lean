module

public import EpsNetsAnalysis.Transversals.Octant.Interval
public import EpsNetsAnalysis.Transversals.Raffle.Hits

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


open Raffle Shallow Real
variable [Fintype I] [DecidableEq J] {w u : ℝ} {P : I → Test n}
  {C : Type} [DecidableEq C] {Z : Finset C} {D : C → Finset J} {V : C → Finset I}

theorem strips (sub : ∀ c ∈ Z,V c ⊆ X) (cov : ∀ i ∈ A,∃ c ∈ Z,i ∈ D c)
    (data : ∀ c ∈ Z,∃ (f : I → α) (g : I → β) (h : I → γ) (F : J → Finset I),
      ∀ i ∈ D c,Strip f g h (V c) (F i) ∧ F i ⊆ G i ∧
        (8:ℝ)*(w*(2+u)) ≤ (F i).card)
    (b : X.card ≤ 2^p) (q : 0 ≤ u) (e : 0 < w)
    (cost : (p+1:ℝ)*(∑ c ∈ Z,((V c).card:ℝ)) ≤ exp u * X.card)
    (dim : 4 ≤ n) (hi : ∀ i ∈ A,Strict P (G i)) :
    Raffle.Linear G A w (repairRate n 4 * X.card) := by
  apply enough dim (by decide : 0 < 4) hi e
  · intro i m
    obtain ⟨c,a,j⟩ := cov i m
    obtain ⟨f,g,h,F,y⟩ := data c a
    obtain ⟨v,t,k⟩ := y i j
    have z := k.trans (Nat.cast_le.mpr (card_le_card (subset_inter t (v.1.trans (sub c a)))))
    nlinarith
  intro a
  let S := fun c => (D c).image G
  let fee := fun c => (p+1:ℝ)*exp (-u)*(V c).card/w
  have t (c) (m : c ∈ Z) : Covers X (S c) 4 w (fee c) := by
    obtain ⟨f,g,h,F,y⟩ := data c m
    exact striped (G:=G) (F:=F) ((card_le_card (sub c m)).trans b) (fun i r => (y i r).1)
      (fun i r => (y i r).2.1) a q (sub c m) (fun i r => (y i r).2.2)
  refine (combine Z S fee t).smaller ?_ ?_
  · intro W m
    obtain ⟨i,c,rfl⟩ := mem_image.mp m
    obtain ⟨v,y,z⟩ := cov _ c
    exact mem_biUnion.mpr ⟨v,y,mem_image_of_mem _ z⟩
  unfold fee
  simp only [div_eq_mul_inv,←sum_mul,←mul_sum]
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  rw [exp_neg,mul_right_comm,←div_eq_mul_inv,div_le_iff₀ (by positivity),mul_comm _ (exp u)]
  exact cost

end
end EpsNets3D.Transversals.Octant
