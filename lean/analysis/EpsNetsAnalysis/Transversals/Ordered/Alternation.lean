module

public import EpsNetsAnalysis.Transversals.Grid.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


/-- 允许相同投影坐标，前 s 项按投影依次落在两侧的独占部分。 -/
def Alt (f : I → κ) (U S T : Finset I) (s : ℕ) :=
  ∃ a : ℕ → I, (∀ i j, i ≤ j → j < s → f (a i) ≤ f (a j)) ∧
    ∀ i, i < s → a i ∈ U ∧ (a i ∈ S ↔ i%2=0) ∧ (a i ∈ T ↔ i%2=1)

def Before (f : I → κ) (L V : Finset I) := ∀ x ∈ L, ∀ y ∈ V,f x ≤ f y

omit [DecidableEq I] in
theorem Alt.inside (h : Alt f V S T s) (g : V ⊆ U) : Alt f U S T s := by
  obtain ⟨a,p,q⟩ := h
  exact ⟨a,p,fun i r => ⟨g (q i r).1,(q i r).2⟩⟩

omit [DecidableEq I] in
theorem Alt.shorter (h : Alt f V S T s) (l : n ≤ s) : Alt f V S T n := by
  obtain ⟨a,p,q⟩ := h
  exact ⟨a,fun i j w u => p i j w (u.trans_le l),fun i u => q i (u.trans_le l)⟩

omit [DecidableEq I] in
theorem Alt.prepend (h : Alt f V S T s) (g : V ⊆ U) {x : I} (m : x ∈ U)
    (e : x ∈ T) (w : x ∉ S) (b : ∀ y ∈ V,f x ≤ f y) : Alt f U T S (s+1) := by
  obtain ⟨a,p,q⟩ := h
  let z : ℕ → I := fun i => if i=0 then x else a (i-1)
  refine ⟨z,?_,?_⟩
  · intro i j v t
    by_cases r : j=0
    · rw [show i=j by omega]
    have d : j-1<s := by omega
    by_cases c : i=0
    · simpa only [z,c,r,↓reduceIte] using b _ (q _ d).1
    simpa only [z,c,r,↓reduceIte] using p (i-1) (j-1) (by omega) d
  intro i t
  by_cases r : i=0
  · simp [z,r,m,e,w]
  obtain ⟨u,v,l⟩ := q (i-1) (by omega)
  simp only [z,r,↓reduceIte]
  exact ⟨g u,l.trans (by omega),v.trans (by omega)⟩

omit [DecidableEq I] in
theorem Alt.append (h : Alt f V S T s) (g : V ⊆ U) {x : I} (m : x ∈ U)
    (e : x ∈ S ↔ s%2=0) (w : x ∈ T ↔ s%2=1)
    (b : ∀ y ∈ V,f y ≤ f x) : Alt f U S T (s+1) := by
  obtain ⟨a,p,q⟩ := h
  let z : ℕ → I := fun i => if i=s then x else a i
  refine ⟨z,?_,?_⟩
  · intro i j v t
    by_cases c : i=s
    · rw [show j=i by omega]
    by_cases r : j=s
    · simpa only [z,c,r,↓reduceIte] using b _ (q i (by omega)).1
    simpa only [z,c,r,↓reduceIte] using p i j v (by omega)
  intro i t
  by_cases r : i=s
  · subst i
    simpa only [z,↓reduceIte] using (show x ∈ U ∧ (x ∈ S ↔ s%2=0) ∧ (x ∈ T ↔ s%2=1)
      from ⟨m,e,w⟩)
  obtain ⟨u,v⟩ := q i (by omega)
  simp only [z,r,↓reduceIte]
  exact ⟨g u,v⟩

theorem outside (h : l ≤ (S ∩ L).card) (a : (S ∩ T).card < l) :
    ∃ x ∈ L,x ∈ S ∧ x ∉ T := by
  by_contra! g
  apply (not_le.mpr a)
  exact h.trans (card_le_card (fun x u => mem_inter.mpr
    ⟨(mem_inter.mp u).1,g x (mem_inter.mp u).2 (mem_inter.mp u).1⟩))

end
end EpsNets3D.Transversals.Ordered
