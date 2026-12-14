module

public import EpsNetsAnalysis.Transversals.Ordered.Alternation
public import EpsNetsAnalysis.Transversals.Ordered.Split

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


structure Group (f : I → κ) (F : J → Finset I) (A : Finset J) (U : Finset I)
    (s l : ℕ) : Prop where
  large : ∀ i ∈ A,4^s*l ≤ (F i ∩ U).card
  apart : ∀ i ∈ A,∀ j ∈ A,i ≠ j → (F i ∩ F j).card < l
  short : ∀ i ∈ A,∀ j ∈ A,i ≠ j → ¬Alt f U (F i) (F j) s

structure Window (f : I → κ) (U L V R : Finset I) : Prop where
  cover : L ∪ V ∪ R = U
  low : Before f L V
  high : Before f V R

def Shows (F : J → Finset I) (A : Finset J) (V : Finset I) (s l : ℕ) :=
  ∀ i ∈ A,4^s*l ≤ 4*(F i ∩ V).card

theorem Group.restrict {B : Finset J} (g : Group f F A U s l) (b : B ⊆ A) :
    Group f F B U s l :=
  ⟨fun i u => g.large i (b u),fun i u j v => g.apart i (b u) j (b v),
    fun i u j v => g.short i (b u) j (b v)⟩

theorem Group.shows (g : Group f F A U s l) : Shows F A U s l :=
  fun i h => (g.large i h).trans (by omega)

theorem Shows.pos (g : Shows F A V (s+1) l) (i : J) (u : i ∈ A) :
    4^s*l ≤ (F i ∩ V).card := by
  have h := g i u
  rw [pow_succ',mul_assoc] at h
  omega

theorem Window.inner (g : Window f U L V R) : V ⊆ U :=
  (subset_union_right.trans subset_union_left).trans g.cover.subset

theorem Window.left (g : Window f U L V R) : L ⊆ U :=
  (subset_union_left.trans subset_union_left).trans g.cover.subset

theorem Window.right (g : Window f U L V R) : R ⊆ U :=
  subset_union_right.trans g.cover.subset

theorem Group.left (g : Group f F A U (s+1) l) (w : Window f U L V R)
    (a : Shows F A V (s+1) l) (h : ∀ i ∈ A,l ≤ (F i ∩ L).card) :
    Group f F A V s l := by
  refine ⟨a.pos,g.apart,?_⟩
  intro i u j v e z
  obtain ⟨x,r,m,n⟩ := outside (h j v) (g.apart j v i u e.symm)
  exact g.short j v i u e.symm (z.prepend w.inner (w.left r) m n (w.low x r))

theorem Group.right (g : Group f F A U (s+1) l) (w : Window f U L V R)
    (a : Shows F A V (s+1) l) (h : ∀ i ∈ A,l ≤ (F i ∩ R).card) :
    Group f F A V s l := by
  refine ⟨a.pos,g.apart,?_⟩
  intro i u j v e z
  by_cases k : s%2=0
  · obtain ⟨x,r,m,n⟩ := outside (h i u) (g.apart i u j v e)
    exact g.short i u j v e (z.append w.inner (w.right r) (iff_of_true m k)
      (iff_of_false n (by omega)) (fun y t => w.high y t x r))
  obtain ⟨x,r,m,n⟩ := outside (h j v) (g.apart j v i u e.symm)
  exact g.short i u j v e (z.append w.inner (w.right r) (iff_of_false n k)
    (iff_of_true m (by omega)) (fun y t => w.high y t x r))

end
end EpsNets3D.Transversals.Ordered
