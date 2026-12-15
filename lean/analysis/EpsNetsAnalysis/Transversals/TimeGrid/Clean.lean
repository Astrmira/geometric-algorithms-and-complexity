module

public import EpsNetsAnalysis.Transversals.TimeGrid.Sparse
public import EpsNetsAnalysis.Transversals.TimeGrid.Exception
public import EpsNetsAnalysis.Transversals.TimeGrid.Gap

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


def outliers (X : Finset I) (R : I → ℕ → ℕ → ℝ) (m n B : ℕ) (M K δ z : ℝ) :=
  X.filter fun x => ∃ i ∈ range m,exceptional n B (i*(n*B)) M K δ z (R x)

theorem Marks.local_kept (g : Marks R f A D K W z) (c : Step n B M K W δ)
    (r : x ∈ A) (l : ¬lost M W z f R x) (t : a ≤ f x) (b : f x ≤ a+n*B)
    (e : ¬exceptional n B a M K δ z (R x)) : Retained n B a M K W δ z f R x := by
  have u := g.kept r (c.base.trans c.slack) l
  have j : Stable n B a M K δ (R x) := by
    by_contra m
    exact e (.inr ⟨m,c.match_all (g.law x r) t b u⟩)
  refine ⟨t,b,l,j,?_⟩
  exact of_not_not fun v => e (.inl (c.match_flat (g.law x r) t b u j v))

theorem Marks.blocked [DecidableEq I] (g : Marks R f A D K W z)
    (c : Step n B M K W δ) (r : Sparse f A w h)
    (u : 0 ≤ w) (b : 0 ≤ h) (k : M*h ≤ ((n*B:ℕ):ℝ)) (q : m*(n*B)=D)
    (v : ∀ x ∈ A,¬lost M W z f R x ∧
      ∀ i ∈ range m,¬exceptional n B (i*(n*B)) M K δ z (R x)) :
    M*A.card ≤ 258*w*D := by
  let L := n*B
  have p : 0 < L := Nat.mul_pos c.fan c.len
  let T := fun i => A.filter fun x => f x/L=i
  have e : A.card = ∑ i ∈ range m,(T i).card :=
    card_eq_sum_card_fiberwise (f:=fun x => f x/L) fun x y =>
      mem_range.mpr ((Nat.div_lt_iff_lt_mul p).mpr ((g.times x y).trans_eq q.symm))
  rw [e,Nat.cast_sum,mul_sum]
  have cost (i) (a : i ∈ range m) : M*(T i).card ≤ 258*w*((n*B:ℕ):ℝ) := by
    have s : T i ⊆ A := filter_subset ..
    apply (g.restrict s).two_windows (a:=i*L) c (r.restrict s) u b k
    intro x y
    have t : f x/L=i := (mem_filter.mp y).2
    have low : i*L ≤ f x := (Nat.le_div_iff_mul_le p).mp t.ge
    have high : f x < (i+1)*L := (Nat.div_lt_iff_lt_mul p).mp (by omega)
    rw [add_mul,one_mul] at high
    exact g.local_kept c (s y) (v x (s y)).1 low high.le ((v x (s y)).2 i a)
  apply (sum_le_sum cost).trans_eq
  rw [sum_const,nsmul_eq_mul,card_range,←q]
  push_cast
  ring

theorem Marks.clean [DecidableEq I] (g : Marks R f A D K W z)
    (c : Step n B M K W δ) (r : Sparse f A w h) (s : A ⊆ X)
    (u : 0 ≤ w) (b : 0 ≤ h) (k : M*h ≤ W) (l : W ≤ D) (t : W ≤ ((n*B:ℕ):ℝ))
    (q : m*(n*B)=D) (p : z ≤ D) :
    M*(A \ outliers X R m n B M K δ z).card ≤ 261*w*D := by
  let G := A \ outliers X R m n B M K δ z
  let S := G.filter fun x => ¬lost M W z f R x
  have y : G ⊆ A := sdiff_subset
  have v : S ⊆ G := filter_subset ..
  have a : 0 ≤ M := by linarith [c.cap]
  have d := (g.restrict y).lost_bound (r.restrict y) a u k l p (c.base.trans c.slack) c.slack
  have z₀ : M*S.card ≤ 258*w*D := by
    apply (g.restrict (v.trans y)).blocked c (r.restrict (v.trans y)) u b (k.trans t) q
    intro x e
    exact ⟨(mem_filter.mp e).2,fun i j h =>
      (mem_sdiff.mp (v e)).2 (mem_filter.mpr ⟨s (y (v e)),i,j,h⟩)⟩
  have sum : ((G.filter (lost M W z f R)).card:ℝ)+S.card=G.card := by
    exact_mod_cast (show (G.filter (lost M W z f R)).card+S.card=G.card from
      card_filter_add_card_filter_not ..)
  change M*G.card ≤ _
  rw [←sum,mul_add]
  linarith only [z₀,d]

end
end EpsNets3D.Transversals.TimeGrid
