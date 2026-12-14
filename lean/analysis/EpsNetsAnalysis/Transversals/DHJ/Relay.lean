module

public import EpsNetsAnalysis.Transversals.DHJ.Block

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}


/-- 把着色子空间中的固定通配符指向前段某坐标，保证最终没有额外的固定通配符。 -/
def relay (i : P) (E : Chart (Option A) T J) : Chart A (P ⊕ T) (P ⊕ J) where
  atPos := join (Sum.inr ∘ Sum.inl)
    (fun j => match E.atPos j with
      | .inl none => .inr (.inl i)
      | .inl (some a) => .inl a
      | .inr t => .inr (.inr t))
  covers
    | .inl p => ⟨.inl p,rfl⟩
    | .inr t => by
      obtain ⟨j,e⟩ := E.covers t
      exact ⟨.inr j,by simp [join,e]⟩

theorem relay_preserves (i : P) (E : Chart (Option A) T J)
    (x : P → Option A) (y : T → Option A) :
    ∃ z,(relay i E).lift (join x y)=join x z := by
  refine ⟨(relay i E).lift (join x y) ∘ Sum.inr,?_⟩
  funext p
  cases p <;> rfl

theorem relay_lift {i : P} (E : Chart (Option A) T J) {x : P → Option A} (h : x i=none)
    (y : T → Option A) :
    (relay i E).lift (join x y)=join x (E.read y) := by
  funext p
  rcases p with p|j
  · rfl
  simp only [Chart.lift,Chart.read,Chart.run,relay,join,Sum.elim_inr]
  rcases E.atPos j with a|t
  · cases a <;> simp [h]
  rfl

def Stable (A P T : Type) (s : Finset (P → Option A)) :=
  ∃ (H : Type) (_ : Fintype H),∀ c : ((P ⊕ H) → Option A) → Bool,
    ∃ E : Chart A (P ⊕ T) (P ⊕ H),∀ x ∈ s,Active x → ∀ y z,
      c (E.lift (join x y))=c (E.lift (join x z))

theorem stabilize [Fintype A] (P : Type) (s : Finset (P → Option A)) :
    ∀ (T : Type) [Fintype T],Stable A P T s := by
  induction s using Finset.induction_on with
  | empty =>
    intro T _
    exact ⟨T,inferInstance,fun _ => ⟨Chart.refl _ _,by simp⟩⟩
  | @insert x s _ ih =>
    intro T _
    by_cases a : Active x
    · obtain ⟨i,h⟩ := a
      obtain ⟨J,_,g⟩ := Chart.hj (Option A) Bool T
      obtain ⟨H,t,l⟩ := ih J
      refine ⟨H,t,fun c => ?_⟩
      obtain ⟨F,m⟩ := l c
      obtain ⟨E,u⟩ := g (fun v => c (F.lift (join x v)))
      refine ⟨F.comp (relay i E),?_⟩
      intro w v b y z
      rw [Chart.lift_comp,Chart.lift_comp]
      rcases mem_insert.mp v with rfl|v
      · rw [relay_lift E h,relay_lift E h]
        exact u y z
      obtain ⟨y',r⟩ := relay_preserves i E w y
      obtain ⟨z',q⟩ := relay_preserves i E w z
      rw [r,q]
      exact m w v b y' z'
    obtain ⟨H,t,g⟩ := ih T
    refine ⟨H,t,fun c => ?_⟩
    obtain ⟨F,u⟩ := g c
    exact ⟨F,fun w v h => u w ((mem_insert.mp v).resolve_left
      (fun e => a (e ▸ h))) h⟩

end
end EpsNets3D.Transversals.DHJ
