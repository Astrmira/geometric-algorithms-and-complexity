module

public import EpsNetsAnalysis.Transversals.Octant.Group
public import EpsNetsAnalysis.Transversals.Octant.Strip

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


open Raffle Real
variable [Fintype I] [DecidableEq J] {w u : ℝ}

theorem striped (b : T.card ≤ 2^p) (q : ∀ i ∈ A,Strip f g h T (F i))
    (m : ∀ i ∈ A,F i ⊆ G i) (e : 1 ≤ w) (c : 0 ≤ u) (t : T ⊆ X)
    (y : ∀ i ∈ A,(8:ℝ)*(w*(2+u)) ≤ (F i).card) :
    Covers X (A.image G) 4 w ((p+1:ℝ)*exp (-u)*T.card/w) := by
  induction p generalizing A T with
  | zero =>
    rw [pow_zero] at b
    simp only [Nat.cast_zero,zero_add,one_mul]
    exact Octant.group (fun i r => (q i r).single b) m e c t
      (fun i v => by nlinarith [y i v])
  | succ p ih =>
    rw [pow_succ'] at b
    obtain ⟨L,R,j,d,r,s,o⟩ := bisect f T b
    have a : L ⊆ T := subset_union_left.trans j.subset
    have z : R ⊆ T := subset_union_right.trans j.subset
    let B := A.filter fun i => F i ⊆ L
    let C := A.filter fun i => F i ⊆ R
    let D := A.filter fun i => F i ∩ R ≠ ∅ ∧ (F i).card ≤ 2*(F i ∩ L).card
    let E := A.filter fun i => F i ∩ L ≠ ∅ ∧ (F i).card ≤ 2*(F i ∩ R).card
    have b₁ := ih (A:=B) r (fun i u =>
        (q i (mem_filter.mp u).1).inside a (mem_filter.mp u).2)
      (fun i u => m i (mem_filter.mp u).1) (a.trans t)
      (fun i u => y i (mem_filter.mp u).1)
    have b₂ := ih (A:=C) s (fun i u =>
        (q i (mem_filter.mp u).1).inside z (mem_filter.mp u).2)
      (fun i u => m i (mem_filter.mp u).1) (z.trans t)
      (fun i u => y i (mem_filter.mp u).1)
    have b₃ := Octant.group (F:=fun i => F i ∩ L) (A:=D)
      (fun i u => (q i (mem_filter.mp u).1).left a (mem_filter.mp u).2.1 o)
      (G:=G) (fun i u => inter_subset_left.trans (m i (mem_filter.mp u).1))
      e c (a.trans t) (fun i v => by
        have g : ((F i).card:ℝ) ≤ 2*(F i ∩ L).card := by exact_mod_cast (mem_filter.mp v).2.2
        linarith [y i (mem_filter.mp v).1])
    have b₄ := Octant.group (F:=fun i => F i ∩ R) (A:=E)
      (fun i u => (q i (mem_filter.mp u).1).right z (mem_filter.mp u).2.1 o)
      (G:=G) (fun i u => inter_subset_left.trans (m i (mem_filter.mp u).1))
      e c (z.trans t) (fun i v => by
        have g : ((F i).card:ℝ) ≤ 2*(F i ∩ R).card := by exact_mod_cast (mem_filter.mp v).2.2
        linarith [y i (mem_filter.mp v).1])
    refine ((b₁.join b₂).join (b₃.join b₄)).smaller ?_ (le_of_eq ?_)
    · intro S p
      obtain ⟨i,g,rfl⟩ := mem_image.mp p
      have eq := inter_eq_left.mpr ((q i g).1.trans j.symm.subset)
      rw [inter_union_distrib_left] at eq
      by_cases l : F i ∩ L = ∅
      · rw [l,empty_union] at eq
        exact mem_union_left _ (mem_union_right _ (mem_image_of_mem _
          (show i ∈ C from mem_filter.mpr ⟨g,inter_eq_left.mp eq⟩)))
      by_cases n : F i ∩ R = ∅
      · rw [n,union_empty] at eq
        exact mem_union_left _ (mem_union_left _ (mem_image_of_mem _
          (show i ∈ B from mem_filter.mpr ⟨g,inter_eq_left.mp eq⟩)))
      have v := card_union_le (F i ∩ L) (F i ∩ R)
      rw [eq] at v
      apply mem_union_right
      by_cases k : (F i).card ≤ 2*(F i ∩ L).card
      · exact mem_union_left _ (mem_image_of_mem _ (show i ∈ D from mem_filter.mpr ⟨g,n,k⟩))
      exact mem_union_right _ (mem_image_of_mem _ (show i ∈ E from mem_filter.mpr ⟨g,l,by omega⟩))
    rw [←j,card_union_of_disjoint d]
    push_cast
    ring

end
end EpsNets3D.Transversals.Octant
