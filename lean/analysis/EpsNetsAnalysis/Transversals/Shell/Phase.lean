module

public import EpsNetsAnalysis.Transversals.Shell.Tiers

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


def threshold (X : Finset I) (Y : I → ℝ) (σ : Bool) (R : ℕ) (l : ℤ) (a : ℝ) :=
  floorSize R (tier R (block X Y σ l a).card)

def First (X : Finset I) (Y : I → ℝ) (σ : Bool) (R b : ℕ) (l : ℤ) (a : ℝ) (i : ℕ) :=
  room X Y σ (deep b l i) a (threshold X Y σ R l a)

def Last (X : Finset I) (Y : I → ℝ) (σ : Bool) (R b : ℕ) (l : ℤ) (a : ℝ) (i : ℕ) :=
  ¬room X Y σ (start b l i) a (threshold X Y σ R l a)

theorem start_le (b : ℕ) (l : ℤ) (i : ℕ) : start b l i ≤ l :=
  sub_le_self _ (stretch b i)

theorem initial_sub (h : p ∈ block X Y σ (start b l i) a) :
    p ∈ block X Y σ l a := along _ _ _ _ (start_le ..) h

theorem initial_room (h : p ∈ block X Y σ (start b l i) a) (R : ℕ) :
    room X Y σ l a (threshold X Y σ R l a) :=
  lower (card_pos.mpr ⟨p,initial_sub h⟩) R

theorem transition (h : ∀ p ∈ A,¬First X Y σ R b l a (f p) ∧
    ¬Last X Y σ R b l a (f p)) :
    ((A.image f).card:ℝ) ≤ 9 := by
  suffices (A.image f).card ≤ 9 by exact_mod_cast this
  apply Drops.short (t:=fun i : ℕ => (i:ℤ)) (fun _ _ _ _ e => Int.ofNat_inj.mp e)
  intro i p j q
  obtain ⟨x,u,rfl⟩ := mem_image.mp p
  obtain ⟨y,v,rfl⟩ := mem_image.mp q
  by_contra! e
  exact (h x u).1 ((not_not.mp (show ¬¬room _ _ _ _ _ _ from (h y v).2)).up
    (short b l (by exact_mod_cast e : f x+9 ≤ f y)))

end
end EpsNets3D.Transversals.Shell
