module

public import EpsNetsAnalysis.Transversals.Dual.Runs

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {S T A B U : Finset ℝ} {f g : ℝ → V} {x y z : ℝ}

/-- 两个子区域按横坐标分开，或高区域的点支配它左下的点。 -/
def Ordered (A B : Finset ℝ) (f : ℝ → V) :=
  ∀ x ∈ A, ∀ y ∈ B, x < y → f x = f y

theorem after (h : Diverse f S T) (w : T.Nonempty) (a : x ∈ T.erase (T.max' w)) :
    ∃ z ∈ S, x < z ∧ f z ≠ f x := by
  obtain ⟨n,p⟩ := mem_erase.mp a
  have m := max'_mem T w
  have l := lt_of_le_of_ne (le_max' T x p) n
  by_cases e : f x = f (T.max' w)
  · obtain ⟨z,r,q,_,k⟩ := h.middle p m l e
    exact ⟨z,r,q,by rwa [e]⟩
  exact ⟨_,h.1 m,l,Ne.symm e⟩

theorem Ordered.split (h : Ordered A B f) (ab : Disjoint A B) :
    runs f A + runs f B ≤ runs f (A ∪ B)+1 := by
  obtain ⟨T,p,c⟩ := optimal f A
  obtain ⟨U,q,d⟩ := optimal f B
  rcases eq_empty_or_nonempty U with e|e
  · subst U
    simp only [card_empty] at d
    have g := runs_mono f (show A ⊆ A ∪ B from subset_union_left)
    omega
  let W := U.erase (U.max' e)
  have s : W ⊆ B := (erase_subset _ _).trans q.1
  have v : Diverse f (A ∪ B) (T ∪ W) := by
    apply Diverse.eq_or (union_subset_union p.1 s)
    intro x a y b l t
    rcases mem_union.mp a with a|a <;> rcases mem_union.mp b with b|b
    · obtain ⟨z,r,g⟩ := p.middle a b l t
      exact ⟨z,mem_union_left _ r,g⟩
    · obtain ⟨z,r,u,g⟩ := after q e b
      exact False.elim (g ((h x (p.1 a) z r (l.trans u)).symm.trans t))
    · obtain ⟨z,r,u,g⟩ := after q e a
      have lz : z < y := by
        rcases lt_trichotomy z y with m|m|m
        · exact m
        · exact False.elim (disjoint_left.mp ab (p.1 b) (m ▸ r))
        exact False.elim (g ((h y (p.1 b) z r m).symm.trans t.symm))
      exact ⟨z,mem_union_right _ r,u,lz,by rwa [←t]⟩
    obtain ⟨z,r,g⟩ := q.middle (mem_of_mem_erase a) (mem_of_mem_erase b) l t
    exact ⟨z,mem_union_right _ r,g⟩
  have y := v.le
  have k : Disjoint T W := Disjoint.mono p.1 s ab
  rw [card_union_of_disjoint k,show W=U.erase (U.max' e) from rfl,card_erase_of_mem (max'_mem U e)] at y
  omega

end
end EpsNets3D.Transversals.Dual
