module

public import EpsNetsAnalysis.Transversals.Slice.Curve
public import EpsNetsAnalysis.Transversals.Slice.Divide

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {S G : Finset I} {f g : I → ℝ}

structure Segment (A : Curve) (f g : I → ℝ) (S : Finset I) (l u : ℝ) : Prop where
  ord : l ≤ u
  rise : MonotoneOn A.rad (Set.Icc l u)
  left : ∃ i ∈ S,g i=l
  right : ∃ i ∈ S,g i=u
  inside : ∀ i,i ∈ S ↔ A.hit (f i) (g i) ∧ g i ∈ Set.Icc l u

omit [Fintype I] [DecidableEq I] in
theorem Segment.positive (p : Segment A f g S l u) (h : y ∈ Set.Icc l u) : 0 < A.rad y := by
  obtain ⟨i,a,rfl⟩ := p.left
  exact (Curve.hit_pos ((p.inside i).mp a).1).trans_le
    (p.rise (Set.left_mem_Icc.mpr p.ord) h h.1)

omit [Fintype I] [DecidableEq I] in
theorem Segment.narrow (p : Segment A f g S l u) {i} (h : i ∈ S) : |f i-A.a| < √(A.rad u) := by
  obtain ⟨v,e⟩ := (p.inside i).mp h
  exact (Curve.dist v).trans_le
    (sqrt_le_sqrt (p.rise e (Set.right_mem_Icc.mpr p.ord) e.2))

theorem orient (A : Curve) (v : index (derivative A.poly) l=index (derivative A.poly) u) :
    ∃ e : Bool, ∃ a b : ℝ,(a=flip e l ∧ b=flip e u ∨ a=flip e u ∧ b=flip e l) ∧
      (∀ y,flip e y ∈ Set.Icc a b ↔ y ∈ Set.Icc l u) ∧
      MonotoneOn (A.swapY e).rad (Set.Icc a b) := by
  rcases same_trend v with q|q
  · refine ⟨false,l,u,Or.inl ⟨rfl,rfl⟩,fun _ => Iff.rfl,?_⟩
    intro x w y r h
    change A.rad x ≤ A.rad y
    simpa only [Curve.eval_poly] using q w r h
  refine ⟨true,-u,-l,Or.inr ⟨rfl,rfl⟩,?_,?_⟩
  · intro y; simp [flip,and_comm]
  intro x w y r h
  have l := q (show -y ∈ Set.Icc l u from ⟨by linarith [r.2],by linarith [r.1]⟩)
    (show -x ∈ Set.Icc l u from ⟨by linarith [w.2],by linarith [w.1]⟩) (neg_le_neg h)
  simp only [Curve.eval_poly] at l
  have a (t : ℝ) : (A.swapY true).rad t = A.rad (-t) := by
    simpa [flip] using A.rad_swap true (-t)
  rw [a,a]; exact l

omit [Fintype I] [DecidableEq I] in
theorem segment (a : G.Nonempty) (v : ∀ i,i ∈ G ↔ A.hit (f i) (g i)) :
    ∃ (e : Bool) (l u : ℝ) (S : Finset I),Segment (A.swapY e) f (flip e ∘ g) S l u ∧
      S ⊆ G ∧ G.card ≤ 7*S.card := by
  let j := fun i => index (derivative A.poly) (g i)
  have t (i) (_ : i ∈ G) : j i ∈ range 7 := by
    have z := index_le (derivative A.poly) (g i)
    have b := A.degree
    have w := natDegree_derivative_le A.poly
    unfold j
    rw [mem_range]; omega
  obtain ⟨k,_,s,n⟩ := largest a j t
  obtain ⟨i,m,lo⟩ := exists_min_image _ g n
  obtain ⟨r,p,hi⟩ := exists_max_image _ g n
  have q := (mem_filter.mp m).2.trans (mem_filter.mp p).2.symm
  obtain ⟨e,l,u,z,b,inc⟩ := orient A q
  let S := G.filter (fun x => g x ∈ Set.Icc (g i) (g r))
  have sub : (G.filter fun x => j x=k) ⊆ S := by
    intro x w
    exact mem_filter.mpr ⟨(mem_filter.mp w).1,lo x w,hi x w⟩
  have h := b (g i) |>.mpr (Set.left_mem_Icc.mpr (lo _ p))
  have L : ∃ x ∈ S,(flip e ∘ g) x=flip e (g i) := ⟨i,sub m,rfl⟩
  have R : ∃ x ∈ S,(flip e ∘ g) x=flip e (g r) := ⟨r,sub p,rfl⟩
  refine ⟨e,l,u,S,⟨h.1.trans h.2,inc,?_,?_,?_⟩,filter_subset _ _,?_⟩
  · rcases z with w|w
    · rwa [w.1]
    rwa [w.1]
  · rcases z with w|w
    · rwa [w.2]
    rwa [w.2]
  · intro x
    simp only [S,mem_filter,v,Function.comp_apply,b,Curve.hit_swapY]
  rw [card_range] at s
  exact s.trans (Nat.mul_le_mul_left _ (card_le_card sub))


end
end EpsNets3D.Transversals.Slice
