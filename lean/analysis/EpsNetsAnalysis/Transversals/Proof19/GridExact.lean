module

public import EpsNetsAnalysis.Transversals.Proof19.GridNegative

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

def scheme (R : I → J → Prop) : Core I J → Core I J → Prop
  | .inl _, .inl _ => True
  | .inl i, .inr j => R i j
  | .inr i, y => y = .inr i

structure Clean (R : I → J → Prop) (v : Core I J → Vec D) : Prop where
  distinct : Function.Injective v
  positive : ∀ i, 0 < dot (v i) (v i)
  win : ∀ i j, scheme R i j → dot (v i) (v i) < 2*dot (v i) (v j)
  lose : ∀ i j, ¬scheme R i j → 2*dot (v i) (v j) < dot (v i) (v i)

theorem clean (a : Room I D T) (g : Frame R D T) (c : Signs.Sparse w) (l : 0 < L) :
    Clean R (sites g w) := by
  have r (i : J) : 0 < dot (target g w i) (target g w i) := by
    have := a.one
    apply lt_of_lt_of_le _ (buy_norm g w i)
    unfold weight;positivity
  have u (i : I) (j : J) : target g w j ≠ seller g L i := by
    intro e
    have q := target_seller a g w l i j
    rw [←e] at q
    linarith [r j]
  constructor
  · rintro (i|i) (j|j) e
    · apply congrArg Sum.inl
      apply Curve.label_inj
      exact congrFun e (.inr (.inl (.inl ())))
    · exact (u _ _ e.symm).elim
    · exact (u _ _ e).elim
    by_cases b : i = j
    · rw [b]
    have q := target_pair a g c l b
    change target g w i = target g w j at e
    rw [←e] at q
    linarith [r i]
  · rintro (i|i)
    · exact (sell_norm a g i L).1
    exact r i
  · rintro (i|i) (j|j) h
    · exact sellers_see a g i j L
    · exact (seller_target a g w i j).1 h
    · change (Sum.inl j : Core I J) = .inr i at h
      cases h
    have e : j = i := Sum.inr.inj h
    subst j
    change dot (target g w i) (target g w i) < 2*dot (target g w i) (target g w i)
    linarith [r i]
  rintro (i|i) (j|j) h
  · exact (h trivial).elim
  · exact (seller_target a g w i j).2 h
  · exact target_seller a g w l j i
  exact target_pair a g c l (by rintro rfl;exact h rfl)

end
end EpsNets3D.Transversals.Hard.Grid
