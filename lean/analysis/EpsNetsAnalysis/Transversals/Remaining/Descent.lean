module

public import EpsNetsAnalysis.Transversals.Remaining.Potential

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Real
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J]
variable {R : ℝ} (C : J → Block I)

def total (S : Finset I) := ∑ j, (C j).pot S
def rate (R : ℝ) := (eta/rounds)/R

theorem total_nonneg (S : Finset I) : 0 ≤ total C S :=
  sum_nonneg (fun j _ => (C j).nonneg S)

theorem initial : total C ∅ ≤ Fintype.card J * (rounds:ℝ) := by
  apply (sum_le_sum (s:=univ) (fun j _ => (C j).top ∅)).trans
  rw [sum_const,card_univ,nsmul_eq_mul]

def Heavy (R : ℝ) := ∀ j, (Fintype.card I:ℝ)/R ≤ (C j).base.card

theorem progress (large : Heavy C R) (S : Finset I) :
    Fintype.card I * (rate R * total C S) ≤
      ∑ i : I, (total C S - total C (insert i S)) := by
  have hr : 0 < (rounds:ℝ) := by exact_mod_cast enough
  have g (j : J) (_ : j ∈ univ) : (Fintype.card I:ℝ)*(rate R*(C j).pot S) ≤
      ∑ i : I, ((C j).pot S - (C j).pot (insert i S)) := by
    rw [show (Fintype.card I:ℝ)*(rate R*(C j).pot S) =
         Fintype.card I/R*((eta/rounds)*(C j).pot S) by unfold rate; ring]
    exact (mul_le_mul_of_nonneg_right (large j) (mul_nonneg
      (div_nonneg success.le hr.le) ((C j).nonneg _))).trans ((C j).summed S)
  have h := sum_le_sum g
  rw [sum_comm (s:=univ (α:=J)) (t:=univ (α:=I))] at h
  simpa only [← mul_sum,sum_sub_distrib,total] using h

theorem advance (n : 0 < Fintype.card I) (large : Heavy C R) (S : Finset I) :
    ∃ i : I, total C (insert i S) ≤ exp (-rate R) * total C S := by
  let _ : Nonempty I := Fintype.card_pos_iff.mp n
  let d := fun i => total C S - total C (insert i S)
  obtain ⟨i,_,best⟩ := exists_max_image univ d univ_nonempty
  have gain : rate R*total C S ≤ d i := by
    have hn : (0:ℝ) < Fintype.card I := by exact_mod_cast n
    apply le_of_mul_le_mul_left _ hn
    apply (progress C large S).trans
    have h := sum_le_sum best
    rwa [sum_const,card_univ,nsmul_eq_mul] at h
  refine ⟨i,?_⟩
  unfold d at gain
  linarith only [gain,mul_le_mul_of_nonneg_right (Real.add_one_le_exp (-rate R)) (total_nonneg C S)]

theorem iterate (n : 0 < Fintype.card I) (large : Heavy C R) (k : ℕ) :
    ∃ S : Finset I, S.card ≤ k ∧
      total C S ≤ exp (-(k:ℝ)*rate R) * (Fintype.card J * (rounds:ℝ)) := by
  induction k with
  | zero =>
    exact ⟨∅,le_rfl,by simpa using initial C⟩
  | succ k ih =>
    obtain ⟨S,l,u⟩ := ih
    obtain ⟨i,t⟩ := advance C n large S
    refine ⟨insert i S,(card_insert_le i S).trans (Nat.succ_le_succ l),?_⟩
    rw [Nat.cast_succ,show -((k:ℝ)+1)*rate R = -rate R + -(k:ℝ)*rate R by ring,
      Real.exp_add,mul_assoc]
    exact t.trans (mul_le_mul_of_nonneg_left u (exp_pos _).le)

theorem patch_all (S : Finset I) :
    ∃ U : Finset I, (U.card:ℝ) ≤ S.card + rounds*total C S ∧
    ∀ j, ∀ T ∈ (C j).family, ∃ i ∈ U, i ∈ T := by
  choose f size hit using fun j => (C j).repair S
  refine ⟨S ∪ univ.biUnion f,?_,?_⟩
  · apply (Nat.cast_le.mpr (card_union_le S _)).trans
    rw [Nat.cast_add]
    apply add_le_add (le_refl _)
    apply (Nat.cast_le.mpr card_biUnion_le).trans
    rw [Nat.cast_sum,total,mul_sum]
    exact sum_le_sum (fun j _ => size j)
  · intro j T m
    obtain ⟨i,a,b⟩ := hit j T m
    exact ⟨i,mem_union.mpr ((mem_union.mp a).imp_right fun x =>
      mem_biUnion.mpr ⟨j,mem_univ _,x⟩),b⟩

end
end EpsNets3D.Transversals.Ratios
