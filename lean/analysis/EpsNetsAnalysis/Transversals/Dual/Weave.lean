module

public import EpsNetsAnalysis.Transversals.Dual.Runs

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {S T A B U : Finset ℝ} {f g : ℝ → V} {x y z : ℝ}

def Fresh (f : ℝ → V) (A T : Finset ℝ) (y : ℝ) :=
  ∀ x ∈ T, x < y → ∃ z ∈ A, x ≤ z ∧ z < y ∧ f z ≠ f y

theorem cut_fresh (f : ℝ → V) (A : Finset ℝ) (s : T ⊆ A) :
    Diverse f A (T.filter (Fresh f A T)) :=
  ⟨(filter_subset _ _).trans s,fun x p y q l => (mem_filter.mp q).2 x (mem_filter.mp p).1 l⟩

theorem pair_runs (h : Set.InjOn (fun x => (f x,g x)) ↑S) :
    S.card ≤ runs f S + runs g S := by
  let T := S.filter (Fresh f S S)
  have d : T.card ≤ runs f S := (cut_fresh f S (Subset.refl _)).le
  have e : Diverse g S (S \ T) := by
    refine ⟨sdiff_subset,?_⟩
    intro x p y q l
    obtain ⟨t,m⟩ := mem_sdiff.mp q
    have v : ¬ Fresh f S S y := fun b => m (mem_filter.mpr ⟨t,b⟩)
    unfold Fresh at v
    push Not at v
    obtain ⟨a,b,u,w⟩ := v
    obtain ⟨z,r,k,c,o⟩ := prev_mem S b u
    refine ⟨z,r,o x (mem_sdiff.mp p).1 l,k,fun n => ?_⟩
    exact k.ne (h r t (Prod.ext (w z r c k) n))
  have r := e.le
  rw [card_sdiff_of_subset (show T ⊆ S from filter_subset _ _)] at r
  omega

def NoSplit (A B : Finset ℝ) (f : ℝ → V) :=
  ∀ x ∈ B, ∀ y ∈ A, ∀ z ∈ B, x < y → y < z → f x ≠ f z

theorem NoSplit.part (h : NoSplit A B f) (w : Diverse f (A ∪ B) T) :
    Diverse f B (T ∩ B) := by
  apply Diverse.eq_or inter_subset_right
  intro x p y q l e
  obtain ⟨s,t⟩ := mem_inter.mp p
  obtain ⟨u,v⟩ := mem_inter.mp q
  obtain ⟨z,r,j,k,n⟩ := w.middle s u l e
  exact ⟨z,(mem_union.mp r).resolve_left (fun b => h x t z b y v j k e),j,k,n⟩

theorem missing (w : Diverse f (A ∪ B) T) {y : ℝ} (q : y ∈ T ∩ A)
    (e : ¬ Fresh f A (T ∩ A) y) :
    ∃ z ∈ B, z < y ∧ ∀ u ∈ T ∩ A, u < y → u < z := by
  unfold Fresh at e
  push Not at e
  obtain ⟨x,a,l,h⟩ := e
  obtain ⟨v,r,u,g,m⟩ := prev_mem _ a l
  obtain ⟨z,p,b,c,d⟩ := w.middle (mem_inter.mp r).1 (mem_inter.mp q).1 u
    (h v (mem_inter.mp r).2 g u)
  have n : z ∉ A := fun s => d (h z s (g.trans b.le) c)
  exact ⟨z,(mem_union.mp p).resolve_left n,c,fun _ s i => (m _ s i).trans_lt b⟩

theorem NoSplit.weave (h : NoSplit A B f) :
    runs f (A ∪ B) ≤ runs f A + runs f B + (B.image f).card := by
  obtain ⟨T,w,c⟩ := optimal f (A ∪ B)
  let U := T ∩ A
  let G := U.filter (Fresh f A U)
  let D := U \ G
  have g : G.card ≤ runs f A := (cut_fresh f A inter_subset_right).le
  have y : (T ∩ B).card ≤ runs f B := (h.part w).le
  have t (i) (u : i ∈ D) := missing w (mem_sdiff.mp u).1
    (fun b => (mem_sdiff.mp u).2 (mem_filter.mpr ⟨(mem_sdiff.mp u).1,b⟩))
  choose! z p q m using t
  have r (i) (u : i ∈ D) (j) (v : j ∈ D) (l : i < j) : f (z i) ≠ f (z j) := by
    have a := (mem_sdiff.mp u).1
    exact h _ (p _ u) _ (mem_inter.mp a).2 _ (p _ v) (q _ u) (m _ v _ a l)
  have inj : Set.InjOn (f ∘ z) ↑D := by
    intro i u j v e
    exact le_antisymm (le_of_not_gt fun l => r j v i u l e.symm) (le_of_not_gt fun l => r i u j v l e)
  have d : D.card ≤ (B.image f).card := by
    rw [←card_image_of_injOn inj]
    apply card_le_card
    intro b s
    obtain ⟨i,u,rfl⟩ := mem_image.mp s
    exact mem_image_of_mem _ (p i u)
  have k : T ⊆ U ∪ (T ∩ B) := by
    intro i a
    rcases mem_union.mp (w.1 a) with j|j
    · exact mem_union_left _ (mem_inter.mpr ⟨a,j⟩)
    exact mem_union_right _ (mem_inter.mpr ⟨a,j⟩)
  have b := (card_le_card k).trans (card_union_le _ _)
  unfold D at d
  rw [card_sdiff_of_subset (show G ⊆ U from filter_subset _ _)] at d
  omega

end
end EpsNets3D.Transversals.Dual
