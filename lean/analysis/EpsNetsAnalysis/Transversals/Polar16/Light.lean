module

public import EpsNetsAnalysis.Transversals.Polar16.Binary

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


open Tower

variable [Fintype A] [Fintype B] [Fintype J] [Fintype U] [Fintype W]

structure Ready (D : Layout A B U J W) (s d : ℕ) : Prop where
  spread : D.spread
  balanced : congestion D.part s
  outside : ∀ w i, |D.outside w i| ≤ (d:ℝ)^150
  center : ∀ b j i, |D.center b j i| ≤ (d:ℝ)^150

theorem Ready.sized {D : Layout A B U J W} (l : Ready D s d)
    (p : 4 ≤ H) (b : (d:ℝ)^150 ≤ H) (t : (Fintype.card J:ℝ) ≤ H)
    (v : (Fintype.card (Piece A):ℝ) ≤ H) (z : (Fintype.card (Coordinates A B U):ℝ) ≤ H) :
    D.Sized H := by
  refine ⟨p,t,v,z,fun w i => one_budget ((l.outside w i).trans b),
    fun y j i => one_budget ((l.center y j i).trans b)⟩

theorem light (A B : Type) [Fintype A] [Fintype B] (p : 0 < d)
    (a : (s:ℝ) ≤ (32/25:ℝ)^m) :
    ∃ D : Layout A B (Fin (2*m)) (Fin 1) (Fin s),Ready D s d := by
  obtain ⟨S,t,u⟩ := matching_code m
  obtain ⟨f,l⟩ := take (W:=Fin s) S (by rw [Fintype.card_fin];exact Nat.cast_le.mp (a.trans t))
  let D : Layout A B (Fin (2*m)) (Fin 1) (Fin s) :=
    ⟨fun _ _ => 0,fun w => binary (f w),fun _ _ => 0⟩
  refine ⟨D,?_,?_,?_,?_⟩
  · intro w v h
    have z : ∀ w,D.line w=pair (binary (f w)) 0 := fun _ => rfl
    rw [z,z,margin_pair,show margin (0 : B × Piece A → ℝ) 0 = 0 by simp [margin,dot],add_zero]
    exact u _ (l _) _ (l _) (f.injective.ne h)
  · intro i j
    exact Nat.cast_le.mpr ((card_le_univ _).trans_eq (Fintype.card_fin s))
  · intro w i
    have t : 1 ≤ (d:ℝ) := by exact_mod_cast p
    change |binary (f w) i| ≤ _
    unfold binary
    split <;> simpa using (one_le_pow₀ t (n:=150))
  intro y j i
  change |(0:ℝ)| ≤ _
  rw [abs_zero]
  positivity

end
end EpsNets3D.Transversals.Polar16
