module

public import EpsNetsAnalysis.Transversals.Remaining.Matchings

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

open MixedChecks

def Permits (a b c : Prop) (s : Mask) :=
  (s.1 = true → a) ∧ (s.2.1 = true → b) ∧ (s.2.2 = true → c)

-- 同一变量可以两侧同时可见，掩码仍可选成非恒定。
theorem six {a b c u v w : Prop} (l : a ∨ b ∨ c) (r : u ∨ v ∨ w)
    (x : a ∨ u) (y : b ∨ v) (z : c ∨ w) :
    ∃ s : Mask, mixed s ∧ Permits a b c s ∧ Permits u v w (MixedChecks.flip s) := by
  have h : a ∧ b ∧ w ∨ a ∧ v ∧ c ∨ u ∧ b ∧ c ∨ a ∧ v ∧ w ∨ u ∧ b ∧ w ∨ u ∧ v ∧ c := by
    tauto
  rcases h with t|t|t|t|t|t
  · exact ⟨(true,true,false),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩
  · exact ⟨(true,false,true),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩
  · exact ⟨(false,true,true),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩
  · exact ⟨(true,false,false),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩
  · exact ⟨(false,true,false),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩
  · exact ⟨(false,false,true),by simp [mixed,Permits,MixedChecks.flip,t.1,t.2.1,t.2.2]⟩

variable {I : Type} {ℓ : ℕ} {F : Maps I ℓ} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I ℓ))} {r : ℕ}

def sees (A : Finset (Node (Clauses I ℓ))) (e : Edge I ℓ) (j : Fin 3) :=
  Sees (graph σ) A (inputs F e j)

def accepts (A : Finset (Node (Clauses I ℓ))) (e : Edge I ℓ) :=
  Permits (sees σ A e 0) (sees σ A e 1) (sees σ A e 2)

theorem alternatives {e : Edge I ℓ} (h : notices σ A e) :
    sees σ A e 0 ∨ sees σ A e 1 ∨ sees σ A e 2 := by
  obtain ⟨j,u⟩ := h
  fin_cases j
  · exact Or.inl u
  · exact Or.inr (Or.inl u)
  · exact Or.inr (Or.inr u)

theorem select_mask (m : MaxInd (graph σ) (A ∪ B)) {e : Edge I ℓ}
    (h : notices σ A e ∧ notices σ B e) :
    ∃ s : Mask, mixed s ∧ accepts σ A e s ∧ accepts σ B e (MixedChecks.flip s) :=
  six (alternatives σ h.1) (alternatives σ h.2)
    (input_cover σ m e 0) (input_cover σ m e 1) (input_cover σ m e 2)

def reading (w : Fin r → Edge I ℓ) (s : Fin r → Mask) (D : Choice A) (i : Fin r) :=
  let f := fun j => readAt (graph σ) A (inputs F (w i) j) D.val
  xor (xor ((s i).1 && f 0) ((s i).2.1 && f 1)) ((s i).2.2 && f 2)

theorem gated {J : Finset (Node (Clauses I ℓ))} {x : Master I → Bool}
    (h : Codes (graph σ) J (complete F x)) (b : Bool) (v : Label I ℓ)
    (g : b = true → Sees (graph σ) A v) :
    (b && readAt (graph σ) A v (pick A J).val) = (b && complete F x v) := by
  cases b
  · rfl
  · simp only [Bool.true_and]
    exact correct_read _ h (g rfl)

theorem decoded (w : Fin r → Edge I ℓ) (s : Fin r → Mask)
    (g : ∀ i, accepts σ A (w i) (s i)) {J : Finset (Node (Clauses I ℓ))}
    {x : Master I → Bool} (h : Codes (graph σ) J (complete F x)) :
    reading σ w s (pick A J) = signature s (endpoints F w) x := by
  funext i
  unfold reading
  dsimp only
  rw [gated σ h _ _ (g i).1,gated σ h _ _ (g i).2.1,gated σ h _ _ (g i).2.2]
  rfl

end
end EpsNets3D.Transversals.CheckRows
