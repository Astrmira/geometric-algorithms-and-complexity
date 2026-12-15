module

public import EpsNetsAnalysis.Transversals.Result16.Extremes

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


variable {P : V → Space d} [Fintype V] [Nontrivial V] [LinearOrder V]

omit [Fintype V] [Nontrivial V] in
theorem pad (P : V → Space d) (p : Function.Injective P) (q : d ≤ k) :
    ∃ Q : V → Space k,Function.Injective Q ∧
      (∀ v,fromSite P v = fromSite Q v) ∧ ∀ u,graph P u=graph Q u := by
  obtain ⟨e⟩ : Nonempty (Fin d ↪ Fin k) := Function.Embedding.nonempty_of_card_le (by simpa)
  let Q (i : V) := Fusion16.place e (fun j => P i j)
  have h (i : V) : Fusion16.place (Function.Embedding.refl _) (fun j => P i j)=P i := by
    ext j
    exact Fusion16.at_place (Function.Embedding.refl _) _ _
  have s (i j : V) : dist (Q i) (Q j) = dist (P i) (P j) := by
    unfold Q
    rw [Fusion16.identical e (Function.Embedding.refl _),h,h]
  refine ⟨Q,?_,?_,?_⟩
  · intro v w l
    exact p (dist_eq_zero.mp (by rw [←s v w,l,dist_self]))
  · intro v
    funext i j
    apply propext
    rw [progresses,progresses,s,s]
  intro u
  funext i j
  apply propext
  rw [graph_iff,graph_iff,s]
  simp only [s]

theorem trivial_gaps (p : Function.Injective P) :
    (∀ v, 1 ≤ gap (fromSite P v) ∧ gap (fromSite P v) ≤ (Fintype.card V:ℝ)^2) ∧
    (∀ u,1 ≤ gap (graph P u) ∧ gap (graph P u) ≤ (Fintype.card V:ℝ)^2) := by
  have l {I J : Type} [Fintype I] [Nonempty J] {R : I → J → Prop}
      (p : Solvable R) (a : Fintype.card I ≤ Fintype.card V ^ 2) :
      1 ≤ gap R ∧ gap R ≤ (Fintype.card V:ℝ)^2 := by
    rw [gap]
    exact ⟨(one_le_div (zero_lt_one.trans_le p.one)).mpr p.lp_opt,
      (div_le_self (Nat.cast_nonneg _) p.one).trans (by exact_mod_cast p.cap.trans a)⟩
  have k : Fintype.card (V × V) ≤ Fintype.card V ^2 := by simp [sq]
  constructor
  · intro v
    let _ := dest_nonempty v
    exact l (R:=fromSite P v) (shifted p v).solvable
      ((Fintype.card_le_of_injective _ Subtype.val_injective).trans (Nat.le_self_pow (by decide) _))
  let _ := demand_nonempty V
  exact fun u => l (solvable_graph p u)
    ((Fintype.card_le_of_injective _ Subtype.val_injective).trans k)

theorem collinear (p : 0 < d) (q : 2 ≤ N) :
    Example d N (kappa d) 1 ((N:ℝ)^285) := by
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact q)
  let v : Fin N := ⟨0,by omega⟩
  let P (i : Fin N) : Space d := WithLp.toLp 2 fun _ => (i.val:ℝ)
  have a : Function.Injective P := by
    intro i j h
    exact Fin.ext (Nat.cast_injective (R:=ℝ) (congrArg
      (fun x : Space d => x ⟨0,p⟩) h : (i.val:ℝ)=j.val))
  have b := trivial_gaps a
  refine ⟨P,v,a,?_,unpriced P a v,(b.1 v).1,fun u => (b.2 u).1⟩
  intro i j
  change ∃ z : ℤ,(i.val:ℝ)=z ∧ |(i.val:ℝ)| ≤ _
  refine ⟨i.val,by simp,?_⟩
  rw [abs_of_nonneg (Nat.cast_nonneg _)]
  exact (Nat.cast_le.mpr i.isLt.le).trans
    (le_self_pow₀ (by exact_mod_cast (show 1 ≤ N by omega)) (by decide))

end
end EpsNets3D.Transversals.Navigation16
