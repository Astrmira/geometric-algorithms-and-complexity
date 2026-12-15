module

public import EpsNetsAnalysis.Transversals.Proof17.Pencil

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {V A : Type} [AddCommGroup V] [Module ℝ V] [FiniteDimensional ℝ V]
  {W : Submodule ℝ V} {L : List (V →ₗ[ℝ] ℝ)} {w : A → V →ₗ[ℝ] ℝ} {U : Finset A}

/-- 正侧只数严格点或把并列点也放进去，两种读数各一半。 -/
def half (w : A → V →ₗ[ℝ] ℝ) (B : Finset A) (g : ℕ → ℝ) (x : V) :=
  (g (B.filter fun i => 0 < w i x).card + g (B.filter fun i => 0 ≤ w i x).card) / 2

variable {i : A} {B : Finset A}

omit [FiniteDimensional ℝ V] in
theorem Pencil.step (P : Pencil W L w U) (s : insert i B ⊆ U) (e : i ∉ B)
    (g : ℕ → ℝ) (x : V) (a : x ∈ W) (n : x ≠ 0) :
    2 * half w (insert i B) g x =
    half w B (fun k => g (k+1) + g k) x +
    side (w i x) * half w B (fun k => g (k+1) - g k) x := by
  obtain ⟨m,u⟩ := insert_subset_iff.mp s
  have z (R : A → Prop) : i ∉ B.filter R := fun t => e (mem_filter.mp t).1
  unfold half
  rw [filter_insert,filter_insert]
  rcases lt_trichotomy 0 (w i x) with b|b|b
  · rw [ite_eq_left b,ite_eq_left b.le,card_insert_of_notMem (z _),
      card_insert_of_notMem (z _),side_pos b]
    ring
  · have eq : (B.filter fun j => 0 ≤ w j x) = (B.filter fun j => 0 < w j x) := by
      refine filter_congr fun j hj => ⟨fun t => ?_,le_of_lt⟩
      exact lt_of_le_of_ne t (fun r => n (P.unique _ m _ (u hj) (fun eq => e (eq.symm ▸ hj))
        x a b.symm r.symm))
    rw [ite_eq_right (not_lt_of_ge b.ge),ite_eq_left b.le,card_insert_of_notMem (z _),eq,
      ← b,side_zero]
    ring
  rw [ite_eq_right b.not_gt,ite_eq_right b.not_ge,side_neg b]
  ring

theorem Pencil.mean (P : Pencil W L w U) (B : Finset A) (s : B ⊆ U)
    (D : Finset A) (d : D ⊆ U) (dis : Disjoint B D) (g : ℕ → ℝ) :
    cells L (fun x => word W w D x * half w B g x) = 0 := by
  induction B using Finset.induction_on generalizing D g with
  | empty =>
    have z : (fun x => word W w D x * half w ∅ g x) = g 0 • word W w D := by
      funext x
      simp [half];ring
    rw [z,map_smul,P.cancel D d,smul_zero]
  | @insert i B ib ih =>
    obtain ⟨hi,u⟩ := insert_subset_iff.mp s
    obtain ⟨e,y⟩ := disjoint_insert_left.mp dis
    let f := fun k => g (k+1) + g k
    let h := fun k => g (k+1) - g k
    have eq : (2:ℝ) • (fun x => word W w D x * half w (insert i B) g x) =
        (fun x => word W w D x * half w B f x) +
        (fun x => word W w (insert i D) x * half w B h x) := by
      funext x
      by_cases a : x ∈ W ∧ x ≠ 0
      · simp only [Pi.smul_apply,smul_eq_mul,Pi.add_apply,f,h,word,prod_insert e]
        linear_combination (off W x * ∏ j ∈ D, side (w j x)) * P.step s ib g x a.1 a.2
      simp [word,off,flag,a]
    have v := congrArg (cells L) eq
    rw [map_smul,map_add,ih u D d y f,ih u (insert i D) (insert_subset_iff.mpr ⟨hi,d⟩)
      (disjoint_insert_right.mpr ⟨ib,y⟩) h,add_zero,smul_eq_mul] at v
    exact (mul_eq_zero.mp v).resolve_left (by norm_num)

theorem Pencil.half_zero (P : Pencil W L w U) (g : ℕ → ℝ) :
    cells L (fun x => off W x * half w U g x) = 0 := by
  simpa [word] using P.mean U Subset.rfl ∅ (empty_subset _) (disjoint_empty_right _) g

end
end EpsNets3D.Transversals.Records.Fan
