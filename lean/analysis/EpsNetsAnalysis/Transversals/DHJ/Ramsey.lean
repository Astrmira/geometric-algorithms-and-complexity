module

public import EpsNetsAnalysis.Transversals.DHJ.Letters
public import EpsNetsAnalysis.Transversals.DHJ.Relay

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}


/-- 先固定已有通配符的前段，再统一前段全为字母时的后段着色。 -/
theorem Ramsey.step [Fintype A] [Nonempty A] [Fintype M]
    (s : Ramsey A M I) : Ramsey A M (Unit ⊕ I) := by
  obtain ⟨T,k,t⟩ := s
  obtain ⟨P,_,p⟩ := Chart.hj A ((T → Option A) → Bool) M
  obtain ⟨H,_,g⟩ := stabilize (A:=A) P univ T
  refine ⟨P ⊕ H,inferInstance,fun b h => ?_⟩
  obtain ⟨E,l⟩ := g b
  let c := b ∘ E.lift
  have m : Frequent M c := h.restrict E
  obtain ⟨V,u⟩ := p (fun x y => c (join (some ∘ x) y))
  let a := Classical.arbitrary A
  let x₀ : M → A := fun _ => a
  let y₀ : T → A := fun _ => a
  obtain ⟨w,r,d⟩ := m ((Chart.left y₀).comp V)
  rw [Chart.lift_comp] at d
  change c ((Chart.left y₀).run some (V.lift w))=true at d
  rw [Chart.left_run] at d
  obtain ⟨F,f⟩ := t _ (m.restrict (Chart.right (V.read x₀)))
  refine ⟨E.comp ((V.comp (strand w r)).pair F),?_⟩
  intro x z
  let x₁ := x ∘ Sum.inl
  let x₂ := x ∘ Sum.inr
  have q : join x₁ x₂=x := decompose _
  rw [Chart.lift_comp]
  change c (((V.comp (strand w r)).pair F).run some x)=true
  rw [←q,Chart.pair_run]
  change c (join ((V.comp (strand w r)).lift x₁) (F.lift x₂))=true
  rw [Chart.lift_comp,strand_lift]
  cases e : x₁ () with
  | none =>
    rw [word_none]
    exact (l _ (mem_univ _) (V.active r) _ _).trans d
  | some a' =>
    have v : Active x₂ := by
      obtain ⟨i,i₀⟩ := z
      rcases i with _|i
      · exact False.elim (by change x (.inl ())=some a' at e;rw [i₀] at e;contradiction)
      exact ⟨i,i₀⟩
    rw [word_some,Chart.lift_some]
    have g₀ := f x₂ v
    change c ((Chart.right (V.read x₀)).run some (F.lift x₂))=true at g₀
    rw [Chart.right_run] at g₀
    exact (congrFun (u (fill a' w) x₀) (F.lift x₂)).trans g₀

theorem ramsey (A M I : Type) [Fintype A] [Nonempty A] [Fintype M] [Fintype I] :
    Ramsey A M I := by
  refine assemble (Ramsey A M) (fun _ _ => Ramsey.same) ?_
    (fun _ _ => Ramsey.step) I
  exact ⟨Empty,inferInstance,fun _ _ => ⟨Chart.refl _ _,fun x a =>
    by obtain ⟨i,_⟩ := a;exact isEmptyElim i⟩⟩

end
end EpsNets3D.Transversals.DHJ
