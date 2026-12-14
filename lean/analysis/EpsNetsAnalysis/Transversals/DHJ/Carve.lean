module

public import EpsNetsAnalysis.Transversals.DHJ.Mask

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable {F : Pool (Option A)} {a : A} {γ : ℝ}
  {S : (I → Option A) → Prop} {f : (I → Option A) → ℝ}


variable {D : (X ⊕ Y → Option A) → Prop} {E : Chart A I X}
  {g : (X ⊕ Y → Option A) → ℝ}

def region (E : Chart A I X) (D : (X ⊕ Y → Option A) → Prop) (y : Y → Option A) :=
  ∀ x,D (join (E.lift x) y)

def carve (E : Chart A I X) (D : (X ⊕ Y → Option A) → Prop) (x : X → Option A)
    (y : Y → Option A) :=
  D (join x y) ∧ ¬(x ∈ Set.range E.lift ∧ region E D y)

theorem Merged.carve (p : Merged a D) (E : Chart A I X) (x : X → Option A) :
    Merged a (DHJ.carve E D x) := by
  intro y z h
  refine and_congr (p.right x y z h) (not_congr (and_congr Iff.rfl ?_))
  exact forall_congr' (fun v => p.right (E.lift v) y z h)

def picked (g : (X ⊕ Y → Option A) → ℝ) (γ : ℝ)
    (x : X → Option A) (y : Y → Option A) := g (join x y)-γ

theorem improvement (E : Chart A I X) (D : (X ⊕ Y → Option A) → Prop)
    (g : (X ⊕ Y → Option A) → ℝ) (γ : ℝ)
    (x : X → Option A) (y : Y → Option A) :
    gate (carve E D x) (picked g γ x) y-
      gate D (fun z => g z-γ) (join x y) =
      if region E D y then (if x ∈ Set.range E.lift then γ-g (join x y) else 0) else 0 := by
  by_cases h : region E D y
  · by_cases t : x ∈ Set.range E.lift
    · have w : D (join x y) := by obtain ⟨z,rfl⟩ := t;exact h z
      simp [gate,carve,t,h,w]
    simp [gate,carve,picked,t,h]
  simp [gate,carve,picked,h]

theorem sum_range [Fintype X] [Fintype Y] (E : X → Y) (i : Function.Injective E)
    (f : Y → ℝ) :
    (∑ y,if y ∈ Set.range E then f y else 0)=∑ x,f (E x) := by
  have t : univ.filter (fun y => y ∈ Set.range E)=univ.image E := by ext;simp [Set.mem_range]
  rw [←sum_filter,t,sum_image (i.injOn)]

end
end EpsNets3D.Transversals.DHJ
