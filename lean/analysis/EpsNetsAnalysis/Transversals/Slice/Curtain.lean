module

public import EpsNetsAnalysis.Transversals.Slice.Block
public import EpsNetsAnalysis.Transversals.Slice.Segment

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A B : Curve} {U S T V : Finset I} {f g : I → ℝ} {p : ℕ → I}

structure Curtain (U S : Finset I) (f g : I → ℝ) (A : Curve) (l u : ℝ) : Prop where
  top : ∀ i ∈ U, g i ≤ u
  valid : ∀ y ∈ Set.Icc l u, 0 < A.rad y
  rise : MonotoneOn A.rad (Set.Icc l u)
  test : ∀ i ∈ U, i ∈ S ↔ g i ∈ Set.Icc l u ∧ A.a ≤ f i ∧ A.hit (f i) (g i)

omit [Fintype I] [DecidableEq I] in
theorem Curtain.arc (a : Curtain U S f g A l u) (h : V ⊆ U) (m : ∀ i ∈ V, A.a ≤ f i) :
    Arc V S f g A l u := by
  refine ⟨fun _ p => (a.valid _ p).le,fun i v => ?_⟩
  rw [a.test i (h v),and_iff_right (m _ v)]
  apply and_congr_right
  intro t
  have z := a.valid _ t
  exact Curve.edge_iff (by linarith [m i v,sqrt_pos.mpr z]) z.le

omit [Fintype I] [DecidableEq I] in
theorem Curtain.force (a : Curtain U S f g A l u) {i j : I} (v : i ∈ U) (w : j ∈ U)
    (z : A.a ≤ f i) (e : f i ≤ f j) (m : i ∉ S) (t : j ∈ S) : g i < g j := by
  by_contra! h
  obtain ⟨r,_,q⟩ := (a.test j w).mp t
  have h' : g i ∈ Set.Icc l u := ⟨r.1.trans h,a.top i v⟩
  apply m
  refine (a.test i v).mpr ⟨h',z,?_⟩
  exact lt_of_le_of_lt (pow_le_pow_left₀ (sub_nonneg.mpr z) (show f i-A.a ≤ f j-A.a by linarith) 2)
    (lt_of_lt_of_le q (a.rise r h' h))

omit [Fintype I] [DecidableEq I] in
theorem Curtain.block (v : Curtain U S f g A l u) (w : Curtain U T f g B x u) :
    ¬ Ordered.Alt f U S T 32 := by
  rintro ⟨p,o,h⟩
  let V := U.filter fun i => A.a ≤ f i ∧ B.a ≤ f i
  have a := v.arc (filter_subset _ _ : V ⊆ U) (fun _ i => (mem_filter.mp i).2.1)
  have b := w.arc (filter_subset _ _ : V ⊆ U) (fun _ i => (mem_filter.mp i).2.2)
  have q (i) (i0 : i < 30) : p (i+2) ∈ V := by
    have j : i+2 < 32 := by omega
    have l := ((v.test _ (h 0 (by decide)).1).mp ((h 0 (by decide)).2.1.mpr rfl)).2.1
    have r := ((w.test _ (h 1 (by decide)).1).mp ((h 1 (by decide)).2.2.mpr rfl)).2.1
    exact mem_filter.mpr ⟨(h _ j).1,l.trans (o _ _ (by omega) j),r.trans (o _ _ (by omega) j)⟩
  have step (i) (t : i+1 < 30) : g (p (i+2)) < g (p (i+1+2)) := by
    obtain ⟨m,l,r⟩ := mem_filter.mp (q i (by omega))
    have j : i+1+2 < 32 := by omega
    have e := o (i+2) _ (by omega) j
    by_cases k : i%2=0
    · exact w.force m (h _ j).1 r e ((h _ (by omega : i+2<32)).2.2.not.mpr (by omega))
        ((h _ j).2.2.mpr (by omega))
    exact v.force m (h _ j).1 l e ((h _ (by omega : i+2<32)).2.1.not.mpr (by omega))
      ((h _ j).2.1.mpr (by omega))
  apply Zig.block (p:=fun i => p (i+2)) _ a b
  refine ⟨?_,q,?_,?_⟩
  · intro i j e z
    induction j with
    | zero => rw [show i=0 by omega]
    | succ j ih =>
      rcases e.eq_or_lt with rfl|e
      · exact le_rfl
      exact (ih (by omega) (by omega)).trans (step j z).le
  · intro i t; exact (h _ (show i+2<32 by omega)).2.1.trans (by omega)
  intro i t; exact (h _ (show i+2<32 by omega)).2.2.trans (by omega)


end
end EpsNets3D.Transversals.Slice
