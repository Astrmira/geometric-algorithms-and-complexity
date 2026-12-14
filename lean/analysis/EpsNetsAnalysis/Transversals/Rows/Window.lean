module

public import EpsNetsAnalysis.Transversals.Rows.Levels

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable [Fintype X] {R : Point → I → Prop} {pnt : X → Point}

def window (q : X → Point) (R : Point → I → Prop) (i : I) (x : X) :=
  (∃ y,R (q y) i ∧ (q y).1 ≤ (q x).1) ∧ (∃ z,R (q z) i ∧ (q x).1 ≤ (q z).1)

omit [Fintype X] in
theorem window_order (q : X → Point) (R : Point → I → Prop) :
    Intervals (window q R) (fun x => (q x).1) := by
  intro i a b c t z v e
  obtain ⟨x,u,r⟩ := v.1
  obtain ⟨y,j,l⟩ := e.2
  exact ⟨⟨x,u,r.trans t⟩,⟨y,j,z.trans l⟩⟩

theorem vertical (q : X → Point) (v : ∀ i,AxisRect {p | R p i}) (i : I) :
    ∃ l u : ℝ,∀ x,R (q x) i ↔ window q R i x ∧ l ≤ (q x).2 ∧ (q x).2 ≤ u := by
  let U := univ.filter fun x => R (q x) i
  have h (x) : x ∈ U ↔ R (q x) i := by simp [U]
  rcases U.eq_empty_or_nonempty with t|t
  · refine ⟨1,0,fun x => ?_⟩
    have no : ¬R (q x) i := fun p => notMem_empty x (t ▸ (h x).mpr p)
    exact iff_of_false no (fun z => (not_le.mpr zero_lt_one) (z.2.1.trans z.2.2))
  obtain ⟨a,m,l⟩ := exists_min_image U (fun x => (q x).2) t
  obtain ⟨b,j,u⟩ := exists_max_image U (fun x => (q x).2) t
  refine ⟨(q a).2,(q b).2,fun x => ?_⟩
  constructor
  · intro r
    exact ⟨⟨⟨x,r,le_rfl⟩,⟨x,r,le_rfl⟩⟩,l _ ((h _).mpr r),u _ ((h _).mpr r)⟩
  rintro ⟨⟨⟨y,p,s⟩,⟨z,r,n⟩⟩,w,g⟩
  have sub : (↑(U.image q) : Set Point) ⊆ {p | R p i} := by
    intro k d
    obtain ⟨k,a,rfl⟩ := mem_image.mp d
    exact (h _).mp a
  exact v i _ sub (mem_box.mpr
    ⟨⟨_,mem_image_of_mem q ((h _).mpr r),n⟩,⟨_,mem_image_of_mem q ((h _).mpr p),s⟩,
      ⟨_,mem_image_of_mem q j,g⟩,⟨_,mem_image_of_mem q m,w⟩⟩)

theorem weighted (q : X → Point) (v : ∀ i,AxisRect {p | R p i}) (d : ∀ i ∈ S,0 ≤ w i)
    (e : 2*S.card < 2^(2^k)) (n : ℕ) :
    (∑ r ∈ Icc 1 n,(price S (fun i x => R (q x) i) w r:ℝ)) ≤ rate k*(∑ i ∈ S,w i) := by
  choose l u a using vertical q v
  let b := level S l u
  let y := fun x => b (q x).2
  have m (x) : y x < 2^(2^k) := (level_bound S l u _).trans_lt e
  have g (i) (h : i ∈ S) (x) : R (q x) i ↔ rect (window q R) y (b ∘ l) (b ∘ u) i x := by
    rw [a]
    simp only [rect,Function.comp_apply,y,b,level_lower h,level_upper h]
  apply le_trans _ ((window_order q R).integrated (b ∘ l) (b ∘ u) d m n)
  exact sum_le_sum fun r _ => Nat.cast_le.mpr (price_eq g).le


end
end EpsNets3D.Transversals.Rows
