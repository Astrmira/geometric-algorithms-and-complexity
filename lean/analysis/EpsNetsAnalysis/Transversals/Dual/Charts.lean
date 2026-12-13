module

public import EpsNetsAnalysis.Transversals.Dual.Layer

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

/-- 柱标号对应一个二进方格。两条离散轴的值在所有较粗层都保持一致。 -/
structure Charts (V : Type) where
  height : V → ℤ
  u : ℤ → ℝ → ℤ
  v : ℤ → ℝ → ℤ

def Flat (C : Charts V) (a : ℤ) (U : Finset ℝ) :=
  ∀ x ∈ U, ∀ y ∈ U, C.u a x = C.u a y ∧ C.v a x = C.v a y

def Used (M : V → ℝ → Prop) (I : Finset V) (U : Finset ℝ) :=
  ∀ i ∈ I, ∃ x ∈ U, M i x

def Above (C : Charts V) (K I : Finset V) (U : Finset ℝ) :=
  ∀ i ∈ K, Flat C (C.height i) U ∧ ∀ j ∈ I, C.height j < C.height i

variable {C : Charts V}

structure Good (C : Charts V) (M : V → ℝ → Prop) (L : ℕ) : Prop where
  tie : ∀ i x y, M i x → M i y → ∀ a, C.height i ≤ a →
    C.u a x = C.u a y ∧ C.v a x = C.v a y
  low : ∀ a x y, x < y → C.u a x ≤ C.u a y
  down : ∀ (U : Finset ℝ) (i : V), Flat C (C.height i) U →
    ∀ x ∈ U, ∀ y ∈ U, x < y → ∀ a, C.v a x < C.v a y → M i y → M i x
  across : ∀ K J U, Above C K J U → ∀ a, (∀ i ∈ J, C.height i = a) → Flat C a U →
    Gap M K J U
  cap : ∀ J U, Used M J U → ∀ a, (∀ i ∈ J, C.height i = a) → Flat C a U → Local J L M

theorem Above.sub (h : Above C K I U) (a : J ⊆ I) (b : S ⊆ U) : Above C K J S := by
  intro i p
  obtain ⟨f,g⟩ := h i p
  exact ⟨fun x r y t => f x (b r) y (b t),fun j r => g j (a r)⟩

theorem Used.smaller (h : Used M I U) (a : J ⊆ I) : Used M J U :=
  fun _ p => h _ (a p)

def restrict (M : V → ℝ → Prop) (I : Finset V) (A : Finset ℝ) :=
  I.filter fun i => ∃ x ∈ A, M i x

theorem Used.restrict (M : V → ℝ → Prop) (I : Finset V) (A : Finset ℝ) :
    Used M (Dual.restrict M I A) A := fun _ p => (mem_filter.mp p).2

theorem Pending.cut (h : Pending M K I U) (a : S ⊆ U) :
    Pending M K (restrict M I S) S := by
  have t (x) (b : x ∈ S) : labels M (restrict M I S) x = labels M I x := by
    ext i
    simp only [mem_labels,restrict,mem_filter]
    exact ⟨fun e => ⟨e.1.1,e.2⟩, fun e => ⟨⟨e.1,x,b,e.2⟩,e.2⟩⟩
  have q (x) (b : x ∈ S) : labels M (K ∪ restrict M I S) x = labels M (K ∪ I) x := by
    rw [labels_union,labels_union,t _ b]
  refine ⟨Disjoint.mono_right (filter_subset _ _) h.apart,?_,?_,?_⟩
  · intro x b; rw [q _ b]; exact h.two x (a b)
  · intro x p y r e
    rw [q _ p,q _ r] at e
    exact h.unique (a p) (a r) e
  intro x b; rw [t _ b]; exact h.rem x (a b)

theorem Pending.cut_ne (h : Pending M K I U) (a : S ⊆ U) (e : S.Nonempty) :
    (restrict M I S).Nonempty := by
  obtain ⟨x,p⟩ := e
  obtain ⟨i,r⟩ := h.rem _ (a p)
  obtain ⟨s,g⟩ := mem_labels.mp r
  exact ⟨i,mem_filter.mpr ⟨s,x,p,g⟩⟩

def ConstantOn (M : V → ℝ → Prop) (I : Finset V) (a : ℝ → ℤ) :=
  ∀ i ∈ I, ∀ x y, M i x → M i y → a x = a y

variable [Nonempty V]

def Compatible (M : V → ℝ → Prop) (K : Finset V) (U : Finset ℝ) (a : ℝ → ℤ) :=
  ∀ x ∈ live M K U, ∀ y ∈ live M K U, x < y → a x < a y → pick M K x = pick M K y

theorem direction (h : Good C M L) (p : Pending M K I U) (b : Above C K I U)
    (t : ℤ) (e : ¬Flat C t U) (q : ∀ i ∈ I, C.height i ≤ t) :
    ∃ a, ConstantOn M I a ∧ Compatible M K U a ∧ ∃ x ∈ U, ∃ y ∈ U, a x < a y := by
  have aux (a : ℝ → ℤ) {x y} (w : x ∈ U) (s : y ∈ U) (v : a x ≠ a y) :
      ∃ x ∈ U, ∃ y ∈ U, a x < a y := by
    rcases lt_or_gt_of_ne v with r|r
    · exact ⟨x,w,y,s,r⟩
    exact ⟨y,s,x,w,r⟩
  unfold Flat at e
  push Not at e
  obtain ⟨x,w,y,s,v⟩ := e
  by_cases u : C.u t x = C.u t y
  · refine ⟨C.v t,fun i g x y r l => (h.tie i x y r l t (q _ g)).2,?_,aux _ w s (v u)⟩
    intro x j y k l r
    obtain ⟨f,g⟩ := pick_hit k
    exact (p.hit_eq j f (h.down U _ (b _ f).1 x (live_mem.mp j).1 y (live_mem.mp k).1 l t r g)).symm
  refine ⟨fun x => -C.u t x,fun i g x y r l => congrArg Neg.neg
    (h.tie i x y r l t (q _ g)).1,?_,aux _ w s (by simpa using u)⟩
  exact fun _ _ _ _ l f => False.elim ((neg_le_neg (h.low t _ _ l)).not_gt f)

end
end EpsNets3D.Transversals.Dual
