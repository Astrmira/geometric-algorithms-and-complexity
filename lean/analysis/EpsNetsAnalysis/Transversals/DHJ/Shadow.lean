module

public import EpsNetsAnalysis.Transversals.DHJ.Room
public import EpsNetsAnalysis.Transversals.DHJ.Combine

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


def band (S : (I → Option A) → Prop) (a : A) (x : I → Option A) :=
  S (some ∘ fill a x)

theorem insensitive (S : (I → Option A) → Prop) (a : A) : Merged a (band S a) :=
  fun _ _ e => by unfold band;rw [e]

def shadow (S : (I → Option A) → Prop) (x : I → Option A) := ∀ a,band S a x

theorem no_shadow (h : Free S) (x : I → Option A) (r : shadow S x) (e : Active x) :
    ¬S x := by
  intro g
  let l := Option.map some ∘ x
  have p : Active l := by
    obtain ⟨i,a⟩ := e
    exact ⟨i,by simp [l,a]⟩
  apply h l p
  rintro (_|a)
  · have t : fill none l=x := by
      funext i;simp only [fill,l,Function.comp_apply];cases x i <;> rfl
    rwa [t]
  have t : fill (some a) l=some ∘ fill a x := by
    funext i;simp only [fill,l,Function.comp_apply];cases x i <;> rfl
  rw [t]
  exact r a

theorem point_loss (h : Free S) (δ : ℝ) (x : I → Option A) :
    flag (S x)+δ*flag (shadow S x)-δ ≤
      gate (fun y => ¬shadow S y) (fun y => flag (S y)-δ) x+flag (¬Active x) := by
  by_cases t : shadow S x
  · by_cases e : Active x
    · simp [gate,t,e,no_shadow h x t e]
    simpa [gate,t,e] using flag_le (S x)
  simp only [no t,mul_zero,add_zero,gate,ite_eq_left t]
  exact le_add_of_nonneg_right (flag_nn _)

variable [Fintype A] [Nonempty A]

theorem narrow (h : Lines A) (d : 0 < δ) (s : Sharp (Vacant (Option A) 0) δ)
    (p : 0 < ε) :
    ∃ (I : Type) (_ : Fintype I),den (fun x : I → Option A => ¬Active x) < ε ∧
      ∀ S : (I → Option A) → Prop,Free S → den S+δ*den (shadow S) ≤ δ+2*ε := by
  have t := (shift s).escape h (shut _ _) (under _ d.le) univ
  obtain ⟨X,i,u⟩ := t ε p
  obtain ⟨Y,j,g⟩ := dilute A p X
  let _ : DecidableEq (X ⊕ Y) := fun _ _ => Classical.propDecidable _
  have g₀ : den (fun x : X ⊕ Y → Option A => ¬Active x) < ε := (av_unique _).trans_lt g
  have v : Ceiling (Escape univ (Vacant (Option A) δ)) (X ⊕ Y) ε :=
    u.left (Closed.escape (shut _ _) _)
  refine ⟨X ⊕ Y,inferInstance,g₀,fun S f => ?_⟩
  have a : av (gate (fun y => ¬shadow S y) (fun y => flag (S y)-δ)) ≤ ε := by
    apply v
    exact ⟨_,band S,⟨S,f,rfl⟩,insensitive S,by simp [shadow]⟩
  have y := av_le (point_loss f δ)
  simp only [den,av,Law.avg_sub,Law.avg_add,Law.avg_mul,Law.avg_const] at a g₀ y ⊢
  linarith only [a,y,g₀.le]

end
end EpsNets3D.Transversals.DHJ
