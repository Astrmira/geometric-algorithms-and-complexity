module

public import EpsNetsAnalysis.Transversals.Slice.Kind
public import EpsNetsAnalysis.Transversals.Slice.Short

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
theorem Segment.tiny (p : Segment A f g S l u) (h : 1 ≤ b)
    (w : √(A.rad u) < thin b)
    (all : Short b A.a ∨ ∀ i,Short b (f i)) :
    Piece b f g S 258 := by
  by_cases c : Short b A.a
  · let B := {A with a:=0}
    refine ⟨S,.tiny A.a,Subset.refl _,Nat.le_mul_of_pos_left _ (by decide),
      ⟨c,?_,B,l,u,?_,?_⟩⟩
    · exact fun i m => mem_filter.mpr ⟨mem_univ _,(p.narrow m).trans w⟩
    · exact fun _ z => (p.positive z).le
    intro i _
    rw [p.inside,and_comm]
    apply and_congr_right
    intro r
    change A.hit (f i) (g i) ↔ |f i-A.a| < 0+√(A.rad (g i))
    rw [zero_add]
    exact Curve.iff_dist (p.positive r).le
  have q := all.resolve_left c
  obtain ⟨i,m,r⟩ := p.left
  have y (j) (v : j ∈ S) : f j=f i := by
    apply short_unique h (q j) (q i) (z:=A.a)
    · rw [abs_sub_comm];exact (p.narrow v).trans w
    rw [abs_sub_comm];exact (p.narrow m).trans w
  let B : Curve := ⟨0,1,0,0,0⟩
  refine ⟨S,.tiny (f i),Subset.refl _,Nat.le_mul_of_pos_left _ (by decide),
    ⟨q i,?_,B,l,u,?_,?_⟩⟩
  · intro j v
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    rw [y _ v,sub_self,abs_zero]
    exact thin_pos b
  · intro _ _; simp [B,Curve.rad]
  intro j v
  have e : f j=f i := short_unique h (q j) (q i) (z:=f j)
    (by rw [sub_self,abs_zero];exact thin_pos b) (mem_filter.mp v).2
  have edge : |f j-f i| < B.edge (g j) := by simp [e,B,Curve.edge,Curve.rad]
  rw [and_iff_left edge,p.inside]
  refine ⟨And.right,fun z => ⟨?_,z⟩⟩
  have a := ((p.inside i).mp m).1
  unfold Curve.hit at a ⊢
  rw [e]
  rw [r] at a
  exact a.trans_le (p.rise (Set.left_mem_Icc.mpr p.ord) z z.1)


end
end EpsNets3D.Transversals.Slice
