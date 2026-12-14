module

public import EpsNetsAnalysis.Transversals.Ladder.Nested
public import EpsNetsAnalysis.Transversals.Drops.Collapse

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}

variable {F U : ℕ → ℤ} {g Y : I → ℝ} {σ τ : Bool}


def block (X : Finset I) (Y : I → ℝ) (σ : Bool) (i : ℤ) (a : ℝ) :=
  X.filter fun x => label σ i (Y x)=label σ i a

theorem member {p : I} :
    p ∈ block X Y σ i a ↔ p ∈ X ∧ label σ i (Y p)=label σ i a := mem_filter

theorem along (X : Finset I) (Y : I → ℝ) (σ : Bool) (a : ℝ) (u : i ≤ j) :
    block X Y σ i a ⊆ block X Y σ j a := by
  intro x m
  obtain ⟨b,c⟩ := member.mp m
  exact member.mpr ⟨b,nested u c⟩

theorem coincide (X : Finset I) (Y : I → ℝ) (r : label σ i x=label σ i y) :
    block X Y σ i x=block X Y σ i y := by
  unfold block;rw [r]

theorem incident {p : I} (h : p ∈ X) (σ : Bool) (Y : I → ℝ) (i : ℤ) :
    p ∈ block X Y σ i (Y p) := member.mpr ⟨h,rfl⟩

def small (X : Finset I) (Y : I → ℝ) (σ : Bool) (F U : ℕ → ℤ) (K a : ℝ) (n : ℕ) :=
  exp K*(block X Y σ (U n) a).card < (block X Y σ (F n) a).card

def Shift (F U : ℕ → ℤ) (m : ℕ) := ∀ ⦃i j⦄,i+m ≤ j → F j ≤ U i

theorem losses {A : Finset ℕ} {K : ℝ} (e : 0 < K) (y : 0 ≤ v) (q : log X.card ≤ v)
    (u : Shift F U m) (p : ∀ i ∈ A,small X Y σ F U K a i) :
    (A.card:ℝ) ≤ Drops.allowance m v K := by
  apply Drops.shrink (A:=A) (t:=fun i : ℕ => (i:ℤ)) (C:=fun i => block X Y σ (F i) a)
    (B:=fun i => block X Y σ (U i) a) _ e y _ _ (fun i r => (p i r).le)
  · exact fun _ _ _ _ h => Int.ofNat_inj.mp h
  · intro i r
    have z : (0:ℝ) < (block X Y σ (F i) a).card := lt_of_le_of_lt
      (mul_nonneg (exp_pos _).le (Nat.cast_nonneg _)) (p i r)
    exact ⟨Nat.cast_pos.mp z,(log_le_log z (Nat.cast_le.mpr (card_filter_le ..))).trans q⟩
  intro i _ j _ h
  exact along _ _ _ _ (u (by exact_mod_cast h))

end
end EpsNets3D.Transversals.Ladder
