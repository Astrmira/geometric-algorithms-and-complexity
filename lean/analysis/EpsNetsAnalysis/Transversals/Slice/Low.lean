module

public import EpsNetsAnalysis.Transversals.Slice.Kind

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ} {S : Finset I}

omit [DecidableEq I] in
theorem Segment.low (p : Segment A f g S l u) (v : n < 36*b) {k : ℤ}
    (g0 : a = wall (step b n) k) (la : l ≤ a) (au : a ≤ u) (d : a-8*step b n ≤ l)
    (many : S.card ≤ 2*(S.filter fun i => g i ≤ a).card) :
    Piece b f g S 258 := by
  let U := S.filter fun i => g i ≤ a
  obtain ⟨i,j,q⟩ := p.left
  have u0 : U.Nonempty := ⟨i,mem_filter.mpr ⟨j,by rwa [q]⟩⟩
  obtain ⟨e,big,_⟩ := choose_side u0 (fun i => f i < A.a)
  let T := U.filter fun i => flip e A.a ≤ flip e (f i)
  have sub : (U.filter fun i => ((f i < A.a) ↔ e=true)) ⊆ T := by
    intro i m
    obtain ⟨r,w⟩ := mem_filter.mp m
    refine mem_filter.mpr ⟨r,?_⟩
    cases e <;> simp [flip] at w ⊢ <;> linarith
  have t : T ⊆ S := (filter_subset _ _).trans (filter_subset _ _)
  have c : S.card ≤ 258*T.card := by
    have h := big.trans (Nat.mul_le_mul_left _ (card_le_card sub))
    change S.card ≤ 2*U.card at many
    omega
  subst a
  refine ⟨T,.low n k e,t,c,⟨v,?_,A.swapX e,l,?_,?_,?_,?_⟩⟩
  · intro i m
    have h := ((p.inside _).mp (t m)).2
    exact mem_filter.mpr ⟨mem_univ _,d.trans h.1,(mem_filter.mp (mem_filter.mp m).1).2⟩
  · exact fun _ m => (mem_filter.mp m).2.2
  · exact fun _ z => p.positive ⟨z.1,z.2.trans au⟩
  · exact fun _ z _ y h => p.rise ⟨z.1,z.2.trans au⟩ ⟨y.1,y.2.trans au⟩ h
  intro i _
  simp only [T,U,mem_filter,p.inside,Function.comp_apply,Curve.hit_swapX]
  constructor
  · rintro ⟨⟨⟨h,w⟩,r⟩,m⟩
    exact ⟨⟨w.1,r⟩,m,h⟩
  rintro ⟨r,m,h⟩
  exact ⟨⟨⟨h,r.1,r.2.trans au⟩,r.2⟩,m⟩


end
end EpsNets3D.Transversals.Slice
