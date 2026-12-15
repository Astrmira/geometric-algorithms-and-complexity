module

public import EpsNetsAnalysis.Transversals.Proof17.Through

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

def joint (b : Selector v) (r : ℕ) (p q : A) :=
  ∑ T : Parts A 3, if p ∈ T.val ∧ q ∈ T.val then onLayer b T r/2 else 0

def rent (b : Selector v) (r : ℕ) (p q : A) :=
  if p = q then 0 else joint b r p q - flag (Exposed v p q r)

omit [DecidableEq A] in
theorem layer_nn (T : Parts A 3) (b : Selector v) (r : ℕ) : 0 ≤ onLayer b T r :=
  add_nonneg (flag_nn _) (flag_nn _)

theorem rent_eq (b : Selector v) (r : ℕ) (p q : A) : rent b r p q = rent b r q p := by
  by_cases h : p = q
  · rw [h]
  simp only [rent,ite_eq_right h,ite_eq_right (Ne.symm h),joint,
    show Exposed v p q r ↔ Exposed v q p r from ⟨swap,swap⟩,
    and_comm (a:=p ∈ _) (b:=q ∈ _)]

theorem joint_bound (g : General v univ) (b : Selector v)
    (e : 2*r+4 ≤ Fintype.card A) (l : Exposed v p q r) : 1 ≤ joint b r p q := by
  obtain ⟨a,u,t,w⟩ := avoid g l
  have n := l.1.symm
  have m : 4 ≤ Fintype.card A := by omega
  have d := (diff_walls g m b r n).invariant (crossing_two g p q)
    u (Submodule.neg_mem _ u) t (neg_clear t)
  have y := diff_flip b r m n t
  rw [← d] at y
  let S := plusSet (gapAt v p) (tieSide p q) a
  have k : S.card ≤ r := w
  have j : slope (Fintype.card A) r S.card = -1 := by
    rw [slope,bend,bend,add_sub_add_comm,zig_step,show flag (S.card ≤ r) = 1 from ite_eq_left k]
    simp [zig,show r+1-(Fintype.card A-1-(S.card+1)) = 0 by omega,
      show r+1-(Fintype.card A-1-S.card) = 0 by omega]
  have x : diffTally b r p q S = 0 := by unfold S;linarith only [y]
  rw [diffTally,j] at x
  refine le_trans (le_of_eq (neg_add_eq_zero.mp x)) ?_
  refine sum_le_sum fun T _ => ?_
  split
  · rw [div_eq_mul_one_div]
    exact mul_le_mul_of_nonneg_left (show gain (T.val ∩ S).card ≤ 1/2 by
      unfold gain;linarith [(Nat.cast_nonneg (α:=ℝ) (T.val ∩ S).card)]) (layer_nn ..)
  exact le_rfl

theorem rent_nn (g : General v univ) (b : Selector v)
    (e : 2*r+4 ≤ Fintype.card A) (p q : A) : 0 ≤ rent b r p q := by
  unfold rent
  split
  · exact le_rfl
  apply sub_nonneg.mpr
  by_cases h : Exposed v p q r
  · rw [show flag (Exposed v p q r)=1 from ite_eq_left h]
    exact joint_bound g b e h
  rw [show flag (Exposed v p q r)=0 from ite_eq_right h]
  exact sum_nonneg fun T _ => by split <;> first | exact le_rfl | exact div_nonneg (layer_nn ..) (by norm_num)

end
end EpsNets3D.Transversals.Records.PairDepth
