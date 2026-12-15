module

public import EpsNetsAnalysis.Transversals.Shell.Gate

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {R Q P₀ : ℕ}

variable {Z : Finset (ℕ × ℤ × ℤ)} {c : ℕ × ℤ × ℤ}

def site (X : Finset I) (Y : I → ℝ) (σ : Bool) (c : ℕ × ℤ × ℤ) :=
  X.filter fun p => label σ c.2.1 (Y p)=c.2.2

def tag (Y : I → ℝ) (σ : Bool) (X : Finset I) (R : ℕ) (l : ℤ) (a : ℝ) (ι : ℤ) :=
  (tier R (block X Y σ l a).card,ι,label σ ι a)

def Active (X : Finset I) (Y : I → ℝ) (σ : Bool) (R Q : ℕ) (c : ℕ × ℤ × ℤ) :=
  c.1 < Q ∧ ∀ p ∈ site X Y σ c,Gate X Y σ (Y p) (floorSize R c.1) c.2.1

theorem Gate.active (v : Gate X Y σ a (threshold X Y σ R l a) ι)
    (e : 0 < R) (q : P₀ < Q*R) (m : X.card ≤ 2^P₀) :
    Active X Y σ R Q (tag Y σ X R l a ι) :=
  ⟨tier_bound e ((card_filter_le ..).trans m) q,fun _ h => v.move h⟩

theorem share (e : ∀ c ∈ Z,Active X Y σ R Q c) :
    ∑ c ∈ Z,((site X Y σ c).card:ℝ) ≤ Q*X.card := by
  apply Occurrences.count (U:=site X Y σ) (fun _ _ => filter_subset ..)
  intro p _
  have h : Set.InjOn Prod.fst (Occurrences.through Z (site X Y σ) p : Set (ℕ × ℤ × ℤ)) := by
    intro a u b v t
    obtain ⟨k,r⟩ := Occurrences.incident.mp u
    obtain ⟨j,s⟩ := Occurrences.incident.mp v
    have w := (e a k).2 p r
    rw [t] at w
    have m := w.unique ((e b j).2 p s)
    have d := (mem_filter.mp r).2
    rw [m] at d
    exact Prod.ext t (Prod.ext m (d.symm.trans (mem_filter.mp s).2))
  have y : (Occurrences.through Z (site X Y σ) p).image Prod.fst ⊆ range Q := by
    intro _ t
    obtain ⟨z,h,rfl⟩ := mem_image.mp t
    exact mem_range.mpr (e z (Occurrences.incident.mp h).1).1
  apply Nat.cast_le.mpr
  rw [←card_image_of_injOn h]
  exact (card_le_card y).trans_eq (card_range _)

end
end EpsNets3D.Transversals.Shell
