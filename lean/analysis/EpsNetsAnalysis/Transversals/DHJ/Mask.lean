module

public import EpsNetsAnalysis.Transversals.DHJ.Extremum
public import EpsNetsAnalysis.Transversals.DHJ.Dense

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


def Merged (a : A) (S : (I → Option A) → Prop) :=
  ∀ x y,fill a x=fill a y → (S x ↔ S y)

theorem fill_join (a : A) (x : I → Option A) (y : J → Option A) :
    fill a (join x y)=join (fill a x) (fill a y) := by
  funext i;cases i <;> rfl

theorem Merged.not (p : Merged a S) : Merged a (fun x => ¬S x) :=
  fun x y e => not_congr (p x y e)

theorem Merged.sub (p : Merged a S) (E : Chart (Option A) J I) :
    Merged a (S ∘ E.read) := by
  intro x y h
  apply p
  funext i
  simp only [fill,Chart.read,Chart.run]
  rcases E.atPos i with b|j
  · rfl
  exact congrFun h j

theorem Merged.right {S : (X ⊕ Y → Option A) → Prop} (p : Merged a S) (x : X → Option A) :
    Merged a (fun y => S (join x y)) := by
  intro y z e
  exact p _ _ (by rw [fill_join,fill_join,e])

theorem fill_eq (a : A) (x : I → Option A) :
    fill a (some ∘ fill a x)=fill a x := rfl

theorem Merged.expand {S : (X ⊕ Y → Option A) → Prop} (p : Merged a S)
    (E : Chart A I X) (y : Y → Option A) (h : ∀ x,S (join (some ∘ E.read x) y)) :
    ∀ x,S (join (E.lift x) y) := by
  intro x
  apply (p _ _ _).mp (h (fill a x))
  rw [fill_join,fill_join,E.fill_lift,fill_every]

def gate (S : X → Prop) (f : X → ℝ) (x : X) := if S x then f x else 0

theorem gate_bound {S : X → Prop} {f : X → ℝ} (u : ∀ x,f x ≤ 1) (x : X) :
    gate S f x ≤ flag (S x) := by
  unfold gate flag;split <;> first | exact u x | exact le_rfl

def Cut (a : A) (γ : ℝ) (F : Pool (Option A)) : Pool (Option A) :=
  fun I g => ∃ (f : (I → Option A) → ℝ) (S : (I → Option A) → Prop),
    F I f ∧ Merged a S ∧ g=gate S (fun x => f x-γ)

theorem Closed.cut (h : Closed F) : Closed (Cut a γ F) := by
  rintro I J _ ⟨f,S,d,p,rfl⟩ E
  exact ⟨f ∘ E.read,S ∘ E.read,h d E,p.sub E,rfl⟩

theorem Capped.cut (h : Capped F) (v : 0 ≤ γ) : Capped (Cut a γ F) := by
  rintro I _ ⟨f,S,d,_,rfl⟩ x
  exact (gate_bound (S:=S) (f:=fun y => f y-γ) (fun y =>
    (sub_le_self _ v).trans (h d y)) x).trans (flag_le _)

end
end EpsNets3D.Transversals.DHJ
