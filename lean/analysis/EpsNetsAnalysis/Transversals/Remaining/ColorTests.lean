module

public import EpsNetsAnalysis.Transversals.Remaining.LatticeVec

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

-- 禁止关系可按任一方向列出跨色非边，同一颜色的点无需互测。
structure Input (n k : ℕ) where
  color : Fin n → Fin k
  veto : Fin n → Fin n → Prop
  cross : ∀ x y, veto x y → color x ≠ color y

variable {n k : ℕ} {g : Input n k} {u x y : Fin n}

abbrev Check (n k : ℕ) := Fin k ⊕ (Fin n × Fin n)

def Input.clique (g : Input n k) := ∃ a : Fin k → Fin n,
  (∀ c, g.color (a c) = c) ∧ ∀ c e, ¬g.veto (a c) (a e)

def Input.pass (g : Input n k) (u : Fin n) : Check n k → Prop
  | .inl c => g.color u = c
  | .inr (x,y) => ¬ g.veto x y ∨
      (g.color u = g.color x ∨ g.color u = g.color y) ∧ u ≠ x ∧ u ≠ y

def Input.hits (g : Input n k) (S : Finset (Fin n)) :=
  ∀ t, ∃ u ∈ S, g.pass u t

theorem Input.from_clique (p : 0 < k) (h : g.clique) :
    ∃ S : Finset (Fin n), S.card ≤ k ∧ g.hits S := by
  obtain ⟨a,c,v⟩ := h
  refine ⟨univ.image a,card_image_le.trans (by simp),?_⟩
  rintro (i|⟨x,y⟩)
  · exact ⟨a i,mem_image_of_mem _ (mem_univ _),c i⟩
  by_cases b : g.veto x y
  · have e := g.cross _ _ b
    by_cases tx : a (g.color x) = x
    · refine ⟨a (g.color y),mem_image_of_mem _ (mem_univ _),Or.inr ⟨.inr (c _),?_,?_⟩⟩
      · exact fun q => e ((congrArg g.color q).symm.trans (c _))
      exact fun q => v (g.color x) (g.color y) (by rw [tx,q]; exact b)
    refine ⟨a (g.color x),mem_image_of_mem _ (mem_univ _),Or.inr ⟨.inl (c _),tx,?_⟩⟩
    exact fun q => e ((c _).symm.trans (congrArg g.color q))
  exact ⟨a ⟨0,p⟩,mem_image_of_mem _ (mem_univ _),Or.inl b⟩

theorem Input.to_clique {S : Finset (Fin n)} (q : S.card ≤ k) (h : g.hits S) : g.clique := by
  have z (c : Fin k) : ∃ u ∈ S, g.color u = c := h (.inl c)
  choose a m t using z
  have b : S.image g.color = univ :=
    eq_univ_of_forall fun c => mem_image.mpr ⟨a c,m c,t c⟩
  have r : (S.image g.color).card = S.card :=
    le_antisymm card_image_le (by rw [b,card_univ,Fintype.card_fin];exact q)
  have e := card_image_iff.mp r
  refine ⟨a,t,fun c d v => ?_⟩
  obtain ⟨u,mu,p⟩ := h (.inr (a c,a d))
  rcases p with f|⟨l,nc,nd⟩
  · exact f v
  exact l.elim (fun i => nc (e mu (m c) i)) (fun i => nd (e mu (m d) i))

end
end EpsNets3D.Transversals.Parametric
